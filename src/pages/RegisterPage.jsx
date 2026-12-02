import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ShieldCheck, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { calculateAge, validateRegistrationForm } from '../utils/validation';
import { checkUsernameAvailable } from '../services/firestoreService';

export default function RegisterPage({ googleCompletionMode = false }) {
  const {
    firebaseUser,
    registerWithEmail,
    completeGoogleRegistration,
    loginWithGoogle,
    logout
  } = useAuth();
  const navigate = useNavigate();

  const authMode = googleCompletionMode ? 'google' : 'password';

  const [form, setForm] = useState({
    fullName: '',
    dateOfBirth: '',
    mobileNumber: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    accountType: 'Student',
    childName: '',
    childDateOfBirth: '',
    parentalConsent: false
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (googleCompletionMode && firebaseUser) {
      setForm((prev) => ({
        ...prev,
        fullName: prev.fullName || firebaseUser.displayName || '',
        email: firebaseUser.email || prev.email
      }));
    }
  }, [googleCompletionMode, firebaseUser]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const studentAge = calculateAge(form.dateOfBirth);
  const childAge = calculateAge(form.childDateOfBirth);
  const requiresConsent =
    (form.accountType === 'Parent' && (childAge === null || childAge < 18)) ||
    (form.accountType === 'Student' && studentAge !== null && studentAge < 18);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setSuccessMsg('');

    const validationErrors = validateRegistrationForm(form, authMode);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      if (form.username.trim()) {
        const isAvail = await checkUsernameAvailable(form.username);
        if (!isAvail) {
          setErrors({ username: 'This username is already taken. Please choose another.' });
          setSubmitting(false);
          return;
        }
      }

      if (googleCompletionMode) {
        await completeGoogleRegistration(form);
        setSuccessMsg(
          'Registration completed! Your account is now Pending administrator approval. You will be notified once approved.'
        );
      } else {
        await registerWithEmail(form);
        setSuccessMsg(
          'Account created! A verification email has been sent to your inbox. Please verify your email and wait for administrator approval before accessing the Formula Lab.'
        );
      }
      setTimeout(() => navigate('/', { replace: true }), 1500);
    } catch (err) {
      const code = err?.code || '';
      if (code === 'auth/email-already-in-use') {
        setServerError('An account with this email address already exists. Please sign in instead.');
      } else {
        setServerError(err?.message || 'Registration failed. Please check your details and try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setServerError('');
    setSubmitting(true);
    try {
      await loginWithGoogle();
      navigate('/', { replace: true });
    } catch (err) {
      setServerError(err?.message || 'Google sign-in failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F0D] flex items-center justify-center p-4 py-10">
      <div className="w-full max-w-2xl bg-white dark:bg-[#131A17] rounded-3xl border border-slate-200 dark:border-emerald-900/50 shadow-xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#107c41] border border-[#0b5c30] p-1 flex items-center justify-center shrink-0">
              <img src={`${import.meta.env.BASE_URL}assets/images/logo-icon.png`} alt="Master Mindz Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {googleCompletionMode ? 'Complete Your Registration' : 'Create Your Account'}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {googleCompletionMode
                  ? 'Please provide the remaining profile details before entering the portal.'
                  : 'Register as a Student or Parent / Guardian for Excel Formula Mastery Lab.'}
              </p>
            </div>
          </div>

          {googleCompletionMode && (
            <button
              type="button"
              onClick={logout}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            >
              Sign Out
            </button>
          )}
        </div>

        {!googleCompletionMode && (
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#0B0F0D] border border-slate-200 dark:border-emerald-900/40 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-600 dark:text-slate-300">
              Prefer signing up with your personal Google account?
            </span>
            <button
              type="button"
              onClick={handleGoogleSignUp}
              disabled={submitting}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#131A17] border border-slate-300 dark:border-emerald-900/50 text-slate-800 dark:text-slate-100 hover:bg-slate-50 transition-colors"
            >
              Continue with Google
            </button>
          </div>
        )}

        {serverError && (
          <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-3 flex items-start gap-2.5 text-xs text-rose-700 dark:text-rose-300">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{serverError}</span>
          </div>
        )}

        {successMsg && (
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3 flex items-start gap-2.5 text-xs text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Account Type */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
              Account Type *
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'Student', label: 'Student' },
                { id: 'Parent', label: 'Parent / Guardian' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateField('accountType', opt.id)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                    form.accountType === opt.id
                      ? 'bg-[#107c41] text-white border-[#107c41]'
                      : 'bg-slate-50 dark:bg-[#0B0F0D] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-emerald-900/50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {errors.accountType && <p className="mt-1 text-xs text-rose-600">{errors.accountType}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                {form.accountType === 'Parent' ? 'Parent / Guardian Full Name *' : 'Full Name *'}
              </label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                placeholder="e.g. Mariappan B"
                className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F0D] text-slate-900 dark:text-white border border-slate-200 dark:border-emerald-900/50 focus:outline-none focus:border-[#107c41]"
              />
              {errors.fullName && <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>}
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                {form.accountType === 'Parent' ? 'Parent / Guardian Date of Birth *' : 'Date of Birth *'}
              </label>
              <input
                type="date"
                value={form.dateOfBirth}
                onChange={(e) => updateField('dateOfBirth', e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F0D] text-slate-900 dark:text-white border border-slate-200 dark:border-emerald-900/50 focus:outline-none focus:border-[#107c41]"
              />
              {errors.dateOfBirth && <p className="mt-1 text-xs text-rose-600">{errors.dateOfBirth}</p>}
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                Mobile Number *
              </label>
              <input
                type="tel"
                value={form.mobileNumber}
                onChange={(e) => updateField('mobileNumber', e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F0D] text-slate-900 dark:text-white border border-slate-200 dark:border-emerald-900/50 focus:outline-none focus:border-[#107c41]"
              />
              {errors.mobileNumber && <p className="mt-1 text-xs text-rose-600">{errors.mobileNumber}</p>}
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                value={form.email}
                readOnly={googleCompletionMode && Boolean(firebaseUser?.email)}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F0D] text-slate-900 dark:text-white border border-slate-200 dark:border-emerald-900/50 focus:outline-none focus:border-[#107c41] read-only:opacity-75"
              />
              {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
            </div>
          </div>

          {/* Username (mandatory for password; optional for Google) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
              Username {authMode === 'password' ? '*' : '(Optional)'}
            </label>
            <input
              type="text"
              value={form.username}
              onChange={(e) => updateField('username', e.target.value)}
              placeholder="e.g. mariappan_excel"
              className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F0D] text-slate-900 dark:text-white border border-slate-200 dark:border-emerald-900/50 focus:outline-none focus:border-[#107c41]"
            />
            {errors.username && <p className="mt-1 text-xs text-rose-600">{errors.username}</p>}
          </div>

          {/* Password fields ONLY for email/password registration */}
          {!googleCompletionMode && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                  Password *
                </label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  placeholder="Min 8 chars, upper, lower, number, symbol"
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F0D] text-slate-900 dark:text-white border border-slate-200 dark:border-emerald-900/50 focus:outline-none focus:border-[#107c41]"
                />
                {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                  Confirm Password *
                </label>
                <input
                  type="password"
                  value={form.confirmPassword}
                  onChange={(e) => updateField('confirmPassword', e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F0D] text-slate-900 dark:text-white border border-slate-200 dark:border-emerald-900/50 focus:outline-none focus:border-[#107c41]"
                />
                {errors.confirmPassword && <p className="mt-1 text-xs text-rose-600">{errors.confirmPassword}</p>}
              </div>
            </div>
          )}

          {/* Parent / Guardian Child Registration Section */}
          {form.accountType === 'Parent' && (
            <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0b5c30] dark:text-emerald-300 uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Learner (Child) Profile Details</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                    Child&apos;s Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.childName}
                    onChange={(e) => updateField('childName', e.target.value)}
                    placeholder="Learner full name"
                    className="w-full px-3 py-2 rounded-xl text-sm bg-white dark:bg-[#0B0F0D] text-slate-900 dark:text-white border border-slate-200 dark:border-emerald-900/50 focus:outline-none focus:border-[#107c41]"
                  />
                  {errors.childName && <p className="mt-1 text-xs text-rose-600">{errors.childName}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                    Child&apos;s Date of Birth *
                  </label>
                  <input
                    type="date"
                    value={form.childDateOfBirth}
                    onChange={(e) => updateField('childDateOfBirth', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-white dark:bg-[#0B0F0D] text-slate-900 dark:text-white border border-slate-200 dark:border-emerald-900/50 focus:outline-none focus:border-[#107c41]"
                  />
                  {errors.childDateOfBirth && <p className="mt-1 text-xs text-rose-600">{errors.childDateOfBirth}</p>}
                </div>
              </div>
            </div>
          )}

          {/* Explicit Parental Consent */}
          {requiresConsent && (
            <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 space-y-1.5">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={form.parentalConsent}
                  onChange={(e) => updateField('parentalConsent', e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-[#107c41] focus:ring-[#107c41]"
                />
                <span>
                  I confirm that I am the parent or legal guardian (or have explicit parent/guardian consent) for this underage learner to register and participate in the Master Mindz Excel Formula Mastery Lab.
                </span>
              </label>
              {errors.parentalConsent && <p className="text-xs text-rose-600">{errors.parentalConsent}</p>}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 px-4 rounded-xl text-sm font-bold bg-[#107c41] hover:bg-[#0b5c30] text-white shadow-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
          >
            <UserPlus className="w-4 h-4" />
            <span>
              {submitting
                ? 'Submitting Registration...'
                : googleCompletionMode
                ? 'Complete Registration'
                : 'Create Account'}
            </span>
          </button>
        </form>

        {!googleCompletionMode && (
          <p className="text-center text-xs text-slate-600 dark:text-slate-400">
            Already registered?{' '}
            <Link to="/login" className="font-bold text-[#107c41] dark:text-emerald-400 hover:underline">
              Back to Login
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
