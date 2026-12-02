import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  writeBatch,
  setDoc,
  updateDoc,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { db, functions } from '../firebase/config';
import { normalizeUsername, computeCourseExpiryDate, DEFAULT_COURSE_DURATION_DAYS } from '../utils/validation';

export async function checkUsernameAvailable(username) {
  const normalized = normalizeUsername(username);
  if (!normalized) return false;
  const snap = await getDoc(doc(db, 'usernames', normalized));
  return !snap.exists();
}

export async function registerUserProfile({
  uid,
  fullName,
  dateOfBirth,
  mobileNumber,
  email,
  username,
  accountType,
  authProvider,
  childName,
  childDateOfBirth,
  parentalConsent
}) {
  const normalizedUsername = username ? normalizeUsername(username) : '';

  if (normalizedUsername) {
    const available = await checkUsernameAvailable(normalizedUsername);
    if (!available) {
      throw new Error('This username is already taken. Please choose another one.');
    }
  }

  const batch = writeBatch(db);
  const userRef = doc(db, 'users', uid);

  batch.set(userRef, {
    uid,
    fullName: fullName.trim(),
    dateOfBirth,
    mobileNumber: mobileNumber.trim(),
    email: email.trim().toLowerCase(),
    username: normalizedUsername || null,
    accountType,
    authProvider,
    accountStatus: 'Pending',
    parentalConsent: Boolean(parentalConsent),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });

  if (normalizedUsername) {
    const usernameRef = doc(db, 'usernames', normalizedUsername);
    batch.set(usernameRef, {
      uid,
      createdAt: serverTimestamp()
    });
  }

  if (accountType === 'Parent') {
    const childProfileId = `child_${uid}`;
    const childRef = doc(db, 'studentProfiles', childProfileId);
    batch.set(childRef, {
      studentId: childProfileId,
      userId: uid,
      parentUid: uid,
      studentName: childName.trim(),
      dateOfBirth: childDateOfBirth,
      courseId: null,
      courseName: null,
      accessStatus: 'Pending',
      startDate: null,
      expiryDate: null,
      parentalConsent: Boolean(parentalConsent),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  } else {
    const studentRef = doc(db, 'studentProfiles', uid);
    batch.set(studentRef, {
      studentId: uid,
      userId: uid,
      parentUid: null,
      studentName: fullName.trim(),
      dateOfBirth,
      courseId: null,
      courseName: null,
      accessStatus: 'Pending',
      startDate: null,
      expiryDate: null,
      parentalConsent: Boolean(parentalConsent),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  }

  await batch.commit();
}

export async function getUserContext(uid) {
  const [userSnap, adminSnap] = await Promise.all([
    getDoc(doc(db, 'users', uid)),
    getDoc(doc(db, 'admins', uid))
  ]);

  const userDoc = userSnap.exists() ? userSnap.data() : null;
  const adminDoc = adminSnap.exists() ? adminSnap.data() : null;

  let studentProfiles = [];
  if (userDoc) {
    const byUserQ = query(collection(db, 'studentProfiles'), where('userId', '==', uid));
    const byParentQ = query(collection(db, 'studentProfiles'), where('parentUid', '==', uid));
    const [byUserSnap, byParentSnap] = await Promise.all([getDocs(byUserQ), getDocs(byParentQ)]);
    const map = new Map();
    byUserSnap.forEach((d) => map.set(d.id, d.data()));
    byParentSnap.forEach((d) => map.set(d.id, d.data()));
    studentProfiles = Array.from(map.values());
  }

  let courses = [];
  try {
    const coursesSnap = await getDocs(collection(db, 'courses'));
    courses = coursesSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch {
    courses = [];
  }

  return {
    userDoc,
    isAdmin: Boolean(adminDoc),
    adminDoc,
    studentProfiles,
    courses
  };
}

export async function recordStageCompletion(uid, formulaId, stage, tier) {
  if (!uid || !formulaId || ![1, 2, 3].includes(Number(stage))) return;
  const docId = `${uid}_${formulaId}_${stage}`;
  await setDoc(
    doc(db, 'stageCompletions', docId),
    {
      uid,
      formulaId,
      stage: Number(stage),
      tier,
      completedAt: serverTimestamp(),
      source: 'formula_lab_validator'
    },
    { merge: true }
  );
}

export async function getUserStageCompletions(uid) {
  if (!uid) return [];
  const q = query(collection(db, 'stageCompletions'), where('uid', '==', uid));
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data());
}

export async function getUserCertificates(uid) {
  if (!uid) return [];
  const q = query(collection(db, 'certificates'), where('userId', '==', uid));
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data());
}

export async function getCertificateById(certificateId) {
  if (!certificateId) return null;
  const snap = await getDoc(doc(db, 'certificates', certificateId));
  return snap.exists() ? snap.data() : null;
}

export async function requestCertificateIssuance(curriculumLevel, publicBaseUrl) {
  const fn = httpsCallable(functions, 'issueCertificate');
  const result = await fn({ curriculumLevel, publicBaseUrl });
  return result.data;
}

// ======================== ADMIN OPERATIONS ========================

export async function adminGetDashboardData() {
  const [usersSnap, profilesSnap, coursesSnap, certsSnap] = await Promise.all([
    getDocs(collection(db, 'users')),
    getDocs(collection(db, 'studentProfiles')),
    getDocs(collection(db, 'courses')),
    getDocs(collection(db, 'certificates'))
  ]);

  return {
    users: usersSnap.docs.map((d) => d.data()),
    studentProfiles: profilesSnap.docs.map((d) => d.data()),
    courses: coursesSnap.docs.map((d) => d.data()),
    certificates: certsSnap.docs.map((d) => d.data())
  };
}

export async function adminEnsureDefaultCourse() {
  const defaultCourseRef = doc(db, 'courses', 'excel-formula-mastery-90');
  const snap = await getDoc(defaultCourseRef);
  if (!snap.exists()) {
    await setDoc(defaultCourseRef, {
      courseId: 'excel-formula-mastery-90',
      courseName: 'Excel Formula Mastery Lab (90 Formulas)',
      description: 'Complete Basic, Intermediate, and Advanced Excel formula mastery curriculum (270 stages).',
      isActive: true,
      createdAt: serverTimestamp()
    });
  }
}

export async function adminCreateOrUpdateCourse({ courseId, courseName, description, isActive }) {
  const ref = doc(db, 'courses', courseId);
  await setDoc(
    ref,
    {
      courseId,
      courseName: courseName.trim(),
      description: description.trim(),
      isActive: Boolean(isActive),
      createdAt: serverTimestamp()
    },
    { merge: true }
  );
}

export async function adminApproveUserAndAssignCourse({
  uid,
  studentProfileId,
  courseId,
  courseName,
  startDate = new Date(),
  expiryDate = null
}) {
  const start = startDate instanceof Date ? startDate : new Date(startDate);
  const expiry = expiryDate
    ? expiryDate instanceof Date
      ? expiryDate
      : new Date(expiryDate)
    : computeCourseExpiryDate(start, DEFAULT_COURSE_DURATION_DAYS);

  const batch = writeBatch(db);

  batch.update(doc(db, 'users', uid), {
    accountStatus: 'Active',
    updatedAt: serverTimestamp()
  });

  if (studentProfileId) {
    batch.update(doc(db, 'studentProfiles', studentProfileId), {
      courseId,
      courseName,
      accessStatus: 'Active',
      startDate: Timestamp.fromDate(start),
      expiryDate: Timestamp.fromDate(expiry),
      updatedAt: serverTimestamp()
    });
  }

  await batch.commit();
}

export async function adminUpdateAccountStatus(uid, accountStatus, studentProfileId = null) {
  const batch = writeBatch(db);
  batch.update(doc(db, 'users', uid), {
    accountStatus,
    updatedAt: serverTimestamp()
  });

  if (studentProfileId) {
    batch.update(doc(db, 'studentProfiles', studentProfileId), {
      accessStatus: accountStatus,
      updatedAt: serverTimestamp()
    });
  }

  await batch.commit();
}

export async function adminUpdateCourseExpiry(studentProfileId, newExpiryDate) {
  const expiry = newExpiryDate instanceof Date ? newExpiryDate : new Date(`${newExpiryDate}T23:59:59`);
  await updateDoc(doc(db, 'studentProfiles', studentProfileId), {
    expiryDate: Timestamp.fromDate(expiry),
    accessStatus: 'Active',
    updatedAt: serverTimestamp()
  });
}

export async function adminUpdateUserDetails(uid, { fullName, mobileNumber, dateOfBirth, accountType }, studentProfileId = null) {
  const batch = writeBatch(db);
  batch.update(doc(db, 'users', uid), {
    fullName: fullName.trim(),
    mobileNumber: mobileNumber.trim(),
    dateOfBirth,
    accountType,
    updatedAt: serverTimestamp()
  });

  if (studentProfileId && accountType === 'Student') {
    batch.update(doc(db, 'studentProfiles', studentProfileId), {
      studentName: fullName.trim(),
      dateOfBirth,
      updatedAt: serverTimestamp()
    });
  }

  await batch.commit();
}

export async function adminDeleteUserAccount(uid, username, studentProfileIds = []) {
  const batch = writeBatch(db);
  batch.delete(doc(db, 'users', uid));
  if (username) {
    batch.delete(doc(db, 'usernames', normalizeUsername(username)));
  }
  studentProfileIds.forEach((pid) => {
    batch.delete(doc(db, 'studentProfiles', pid));
  });
  await batch.commit();
}

export async function adminRevokeCertificate(certificateId, reason) {
  const fn = httpsCallable(functions, 'revokeCertificate');
  const result = await fn({ certificateId, reason });
  return result.data;
}
