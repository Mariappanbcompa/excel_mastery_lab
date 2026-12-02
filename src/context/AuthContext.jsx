import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut,
  updateProfile
} from 'firebase/auth';
import { auth, googleProvider, isFirebaseConfigured } from '../firebase/config';
import { getUserContext, registerUserProfile } from '../services/firestoreService';
import { isCourseAccessValid } from '../utils/validation';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [userDoc, setUserDoc] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [studentProfiles, setStudentProfiles] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadContextForUser = useCallback(async (user) => {
    if (!user) {
      setUserDoc(null);
      setIsAdmin(false);
      setStudentProfiles([]);
      setCourses([]);
      return;
    }
    const ctx = await getUserContext(user.uid);
    setUserDoc(ctx.userDoc);
    setIsAdmin(ctx.isAdmin);
    setStudentProfiles(ctx.studentProfiles);
    setCourses(ctx.courses);
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true);
      setFirebaseUser(user);
      try {
        await loadContextForUser(user);
      } catch (err) {
        console.error('Failed to load user context:', err);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [loadContextForUser]);

  const refreshContext = useCallback(async () => {
    if (!auth.currentUser) return;
    await auth.currentUser.reload();
    setFirebaseUser(auth.currentUser);
    await loadContextForUser(auth.currentUser);
  }, [loadContextForUser]);

  const loginWithEmail = async (email, password) => {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    await loadContextForUser(cred.user);
    return cred.user;
  };

  const loginWithGoogle = async () => {
    const cred = await signInWithPopup(auth, googleProvider);
    await loadContextForUser(cred.user);
    return cred.user;
  };

  const registerWithEmail = async (form) => {
    const cred = await createUserWithEmailAndPassword(auth, form.email.trim(), form.password);
    try {
      await updateProfile(cred.user, { displayName: form.fullName.trim() });
      await sendEmailVerification(cred.user);
      await registerUserProfile({
        uid: cred.user.uid,
        fullName: form.fullName,
        dateOfBirth: form.dateOfBirth,
        mobileNumber: form.mobileNumber,
        email: form.email,
        username: form.username,
        accountType: form.accountType,
        authProvider: 'password',
        childName: form.childName,
        childDateOfBirth: form.childDateOfBirth,
        parentalConsent: form.parentalConsent
      });
      await loadContextForUser(cred.user);
      return cred.user;
    } catch (err) {
      // Clean up auth user if profile creation failed due to validation/username conflict
      try {
        await cred.user.delete();
      } catch {
        // Ignore cleanup failure
      }
      throw err;
    }
  };

  const completeGoogleRegistration = async (form) => {
    if (!auth.currentUser) throw new Error('No authenticated Google user found.');
    const user = auth.currentUser;
    await registerUserProfile({
      uid: user.uid,
      fullName: form.fullName,
      dateOfBirth: form.dateOfBirth,
      mobileNumber: form.mobileNumber,
      email: user.email || form.email,
      username: form.username || '',
      accountType: form.accountType,
      authProvider: 'google',
      childName: form.childName,
      childDateOfBirth: form.childDateOfBirth,
      parentalConsent: form.parentalConsent
    });
    await loadContextForUser(user);
  };

  const resendVerificationEmail = async () => {
    if (!auth.currentUser) throw new Error('Not signed in.');
    await sendEmailVerification(auth.currentUser);
  };

  const sendPasswordReset = async (email) => {
    await sendPasswordResetEmail(auth, email.trim());
  };

  const logout = async () => {
    await signOut(auth);
    setFirebaseUser(null);
    setUserDoc(null);
    setIsAdmin(false);
    setStudentProfiles([]);
  };

  const primaryProfile = studentProfiles[0] || null;
  const assignedCourse = primaryProfile?.courseId
    ? courses.find((c) => c.courseId === primaryProfile.courseId) || null
    : null;

  const courseAccess = isCourseAccessValid(userDoc, primaryProfile, assignedCourse);

  const needsEmailVerification = Boolean(
    firebaseUser &&
    userDoc?.authProvider === 'password' &&
    !firebaseUser.emailVerified
  );

  const needsProfileCompletion = Boolean(firebaseUser && !userDoc && !isAdmin);

  const value = {
    firebaseUser,
    userDoc,
    isAdmin,
    studentProfiles,
    primaryProfile,
    courses,
    assignedCourse,
    courseAccess,
    needsEmailVerification,
    needsProfileCompletion,
    loading,
    refreshContext,
    loginWithEmail,
    loginWithGoogle,
    registerWithEmail,
    completeGoogleRegistration,
    resendVerificationEmail,
    sendPasswordReset,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
