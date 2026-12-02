import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { validateEmail } from '../utils/validation';

function mapFirebaseAuthError(err) {
  const code = err?.code || '';
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Invalid email address or password.';
  }
  if (code === 'auth/too-many-requests') {
    return 'Too many failed attempts. Please wait a few minutes and try again.';
  }
  if (code === 'auth/popup-closed-by-user') {
    return 'Google sign-in was cancelled.';
  }
  if (code === 'auth/user-disabled') {
    return 'This account has been disabled. Please contact an administrator.';
  }
  return err?.message || 'Sign-in failed. Please try again.';
}

export default function LoginPage() {
  const { loginWithEmail, loginWithGoogle, sendPasswordReset } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');

    const emailErr = validateEmail(email);
    if (emailErr) {
      setError(emailErr);
      return;
    }
    if (!password) {
      setError('Password is required.');
      return;
    }

    setSubmitting(true);
    try {
      await loginWithEmail(email, password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(mapFirebaseAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setInfo('');
    setSubmitting(true);
    try {
      await loginWithGoogle();
      navigate('/', { replace: true });
    } catch (err) {
      setError(mapFirebaseAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    const targetEmail = resetEmail || email;
    const emailErr = validateEmail(targetEmail);
    if (emailErr) {
      setError(emailErr);
      return;
    }
    setSubmitting(true);
    try {
      await sendPasswordReset(targetEmail);
      setInfo(`Password reset link sent to ${targetEmail.trim()}. Please check your inbox.`);
      setShowForgot(false);
    } catch (err) {
      setError(mapFirebaseAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F0D] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-[#131A17] rounded-3xl border border-slate-200 dark:border-emerald-900/50 shadow-xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#107c41] border border-[#0b5c30] p-1 flex items-center justify-center shrink-0">
            <img src={`${import.meta.env.BASE_URL}assets/images/logo-icon.png`} alt="Master Mindz Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Master Mindz
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Excel Formula Mastery Lab • Student &amp; Parent Portal
            </p>
          </div>
        </div>

        {error && (
          <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-3 flex items-start gap-2.5 text-xs text-rose-700 dark:text-rose-300">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {info && (
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3 flex items-start gap-2.5 text-xs text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{info}</span>
          </div>
        )}

        {!showForgot ? (
          <>
            {/* Option 1: Email and Password */}
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    required
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F0D] text-slate-900 dark:text-white border border-slate-200 dark:border-emerald-900/50 focus:outline-none focus:border-[#107c41]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForgot(true);
                      setResetEmail(email);
                      setError('');
                    }}
                    className="text-xs font-semibold text-[#107c41] dark:text-emerald-400 hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F0D] text-slate-900 dark:text-white border border-slate-200 dark:border-emerald-900/50 focus:outline-none focus:border-[#107c41]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 px-4 rounded-xl text-sm font-bold bg-[#107c41] hover:bg-[#0b5c30] text-white shadow-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                <span>{submitting ? 'Signing in...' : 'Login'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-slate-200 dark:border-emerald-900/40" />
              <span className="shrink mx-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Or continue with
              </span>
              <div className="flex-grow border-t border-slate-200 dark:border-emerald-900/40" />
            </div>

            {/* Option 2: Continue with Google */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={submitting}
              className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold bg-white dark:bg-[#0B0F0D] hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-emerald-900/50 flex items-center justify-center gap-2.5 transition-colors disabled:opacity-50"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span>Continue with Google</span>
            </button>

            <p className="text-center text-xs text-slate-600 dark:text-slate-400">
              Don&apos;t have an account?{' '}
              <Link to="/register" className="font-bold text-[#107c41] dark:text-emerald-400 hover:underline">
                Create Account
              </Link>
            </p>
          </>
        ) : (
          <form onSubmit={handleForgotPassword} className="space-y-4">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Reset Password</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Enter your registered email address and we will send you a secure password reset link.
            </p>
            <input
              type="email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder="student@example.com"
              required
              className="w-full px-3 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F0D] text-slate-900 dark:text-white border border-slate-200 dark:border-emerald-900/50 focus:outline-none focus:border-[#107c41]"
            />
            <div className="flex items-center gap-2">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-[#107c41] hover:bg-[#0b5c30] text-white"
              >
                {submitting ? 'Sending...' : 'Send Reset Link'}
              </button>
              <button
                type="button"
                onClick={() => setShowForgot(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
              >
                Back
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
