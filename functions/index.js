const { onCall, HttpsError } = require('firebase-functions/v2/https');
const admin = require('firebase-admin');
const crypto = require('node:crypto');

admin.initializeApp();
const db = admin.firestore();

const LEVEL_CONFIG = {
  Basic: {
    tierKey: 'Basic',
    code: 'BSC',
    requiredStages: 36 * 3, // 108
    title: 'Basic Excel Formula Mastery'
  },
  Intermediate: {
    tierKey: 'Mid',
    code: 'INT',
    requiredStages: 34 * 3, // 102
    title: 'Intermediate Excel Formula Mastery'
  },
  Advanced: {
    tierKey: 'Advanced',
    code: 'ADV',
    requiredStages: 20 * 3, // 60
    title: 'Advanced Excel Formula Mastery'
  }
};

exports.issueCertificate = onCall({ enforceAppCheck: true }, async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Authentication is required to issue a certificate.');
  }

  const uid = request.auth.uid;
  const { curriculumLevel, publicBaseUrl } = request.data || {};
  const levelCfg = LEVEL_CONFIG[curriculumLevel];

  if (!levelCfg) {
    throw new HttpsError('invalid-argument', 'Invalid curriculum level. Must be Basic, Intermediate, or Advanced.');
  }

  // 1. Verify user is Active
  const userSnap = await db.collection('users').doc(uid).get();
  if (!userSnap.exists) {
    throw new HttpsError('failed-precondition', 'User profile not found.');
  }
  const userData = userSnap.data();
  if (userData.accountStatus !== 'Active') {
    throw new HttpsError('permission-denied', 'Account must be Active to receive a certificate.');
  }

  // 2. Verify active non-expired course assignment
  const profilesSnap = await db
    .collection('studentProfiles')
    .where('userId', '==', uid)
    .limit(1)
    .get();

  if (profilesSnap.empty) {
    throw new HttpsError('permission-denied', 'No student profile found.');
  }
  const profile = profilesSnap.docs[0].data();
  const now = new Date();
  const expiry = profile.expiryDate?.toDate ? profile.expiryDate.toDate() : new Date(profile.expiryDate);

  if (profile.accessStatus !== 'Active' || !profile.courseId || Number.isNaN(expiry.getTime()) || expiry < now) {
    throw new HttpsError('permission-denied', 'An active, non-expired course assignment is required.');
  }

  // 3. Prevent duplicate valid certificates for the same level
  const existingCertSnap = await db
    .collection('certificates')
    .where('userId', '==', uid)
    .where('curriculumLevel', '==', curriculumLevel)
    .where('status', '==', 'Valid')
    .limit(1)
    .get();

  if (!existingCertSnap.empty) {
    return existingCertSnap.docs[0].data();
  }

  // 4. Verify all required stages for this level are completed in Firestore
  const completionsSnap = await db
    .collection('stageCompletions')
    .where('uid', '==', uid)
    .where('tier', '==', levelCfg.tierKey)
    .get();

  const distinctStages = new Set();
  let latestCompletion = null;

  completionsSnap.forEach((docSnap) => {
    const d = docSnap.data();
    if (d.formulaId && [1, 2, 3].includes(Number(d.stage))) {
      distinctStages.add(`${d.formulaId}_${d.stage}`);
      const ts = d.completedAt?.toDate ? d.completedAt.toDate() : new Date(d.completedAt || Date.now());
      if (!latestCompletion || ts > latestCompletion) {
        latestCompletion = ts;
      }
    }
  });

  if (distinctStages.size < levelCfg.requiredStages) {
    throw new HttpsError(
      'failed-precondition',
      `Incomplete level: ${distinctStages.size} of ${levelCfg.requiredStages} stages completed.`
    );
  }

  // 5. Generate unguessable certificate ID and store in Firestore
  const randomToken = crypto.randomBytes(6).toString('hex').toUpperCase();
  const year = now.getFullYear();
  const certificateId = `MM-EXL-${levelCfg.code}-${year}-${randomToken}`;
  const baseUrl = (publicBaseUrl || 'https://mastermindz.app').replace(/\/+$/, '');
  const verificationUrl = `${baseUrl}/verify-certificate/${certificateId}`;

  const certRecord = {
    certificateId,
    userId: uid,
    studentName: profile.studentName || userData.fullName,
    courseId: profile.courseId,
    courseName: levelCfg.title,
    curriculumLevel,
    issueDate: admin.firestore.FieldValue.serverTimestamp(),
    completionDate: latestCompletion
      ? admin.firestore.Timestamp.fromDate(latestCompletion)
      : admin.firestore.FieldValue.serverTimestamp(),
    status: 'Valid',
    verificationUrl,
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  };

  await db.collection('certificates').doc(certificateId).set(certRecord);

  return {
    ...certRecord,
    issueDate: now.toISOString(),
    completionDate: (latestCompletion || now).toISOString()
  };
});

exports.revokeCertificate = onCall({ enforceAppCheck: true }, async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Authentication is required.');
  }

  const adminSnap = await db.collection('admins').doc(request.auth.uid).get();
  if (!adminSnap.exists) {
    throw new HttpsError('permission-denied', 'Only administrators can revoke certificates.');
  }

  const { certificateId, reason } = request.data || {};
  if (!certificateId || typeof certificateId !== 'string') {
    throw new HttpsError('invalid-argument', 'A valid certificateId is required.');
  }

  const certRef = db.collection('certificates').doc(certificateId);
  const certSnap = await certRef.get();
  if (!certSnap.exists) {
    throw new HttpsError('not-found', 'Certificate not found.');
  }

  await certRef.update({
    status: 'Revoked',
    revokedReason: (reason || 'Revoked by administrator').trim(),
    revokedAt: admin.firestore.FieldValue.serverTimestamp(),
    revokedBy: request.auth.uid
  });

  return { certificateId, status: 'Revoked' };
});
