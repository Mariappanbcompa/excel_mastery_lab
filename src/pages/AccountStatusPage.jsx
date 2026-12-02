import React, { useState } from 'react';
import { Clock, MailCheck, ShieldAlert, LogOut, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toJsDate } from '../utils/validation';

export default function AccountStatusPage() {
  const {
    firebaseUser,
    userDoc,
    primaryProfile,
    courseAccess,
    needsEmailVerification,
    resendVerificationEmail,
    refreshContext,
    logout
  } = useAuth();

  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const handleRefresh = async () => {
    setBusy(true);
    setMsg('');
    try {
      await refreshContext();
      setMsg('Status refreshed.');
    } catch (err) {
      setMsg(err?.message || 'Could not refresh status.');
    } finally {
      setBusy(false);
    }
  };

  const handleResendEmail = async () => {
    setBusy(true);
    setMsg('');
    try {
      await resendVerificationEmail();
      setMsg('Verification email sent! Please check your inbox and spam folder.');
    } catch (err) {
      setMsg(err?.message || 'Could not send verification email.');
    } finally {
      setBusy(false);
    }
  };

  let title = 'Registration Awaiting Approval';
  let description =
    'Your registration has been received and is currently Pending administrator approval. Once approved and assigned an active course, you will have full access to the Excel Formula Mastery Lab.';
  let icon = <Clock className="w-7 h-7 text-amber-500" />;

  if (needsEmailVerification) {
    title = 'Verify Your Email Address';
    description = `We sent a verification link to ${firebaseUser?.email}. Please verify your email address, then click "Refresh Status". Your account will also remain Pending until an administrator approves your registration.`;
    icon = <MailCheck className="w-7 h-7 text-sky-500" />;
  } else if (userDoc?.accountStatus === 'Suspended' || primaryProfile?.accessStatus === 'Suspended') {
    title = 'Account Suspended';
    description =
      'Your access to the Excel Formula Mastery Lab has been suspended by an administrator. Please contact Master Mindz support for assistance.';
    icon = <ShieldAlert className="w-7 h-7 text-rose-500" />;
  } else if (courseAccess?.reason === 'expired') {
    const exp = toJsDate(primaryProfile?.expiryDate);
    title = 'Course Access Expired';
    description = `Your 90-day course access expired on ${exp ? exp.toLocaleDateString() : 'N/A'}. Please contact an administrator to extend your course expiry date.`;
    icon = <ShieldAlert className="w-7 h-7 text-rose-500" />;
  } else if (userDoc?.accountStatus === 'Active' && !courseAccess?.allowed) {
    title = 'Course Assignment Pending';
    description =
      'Your account is Active, but no active course is currently assigned to your learner profile. Please wait for an administrator to assign your course.';
    icon = <Clock className="w-7 h-7 text-amber-500" />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F0D] flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white dark:bg-[#131A17] rounded-3xl border border-slate-200 dark:border-emerald-900/50 shadow-xl p-6 sm:p-8 space-y-5 text-center">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 mx-auto flex items-center justify-center">
          {icon}
        </div>
        <div className="space-y-2">
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">{title}</h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {description}
          </p>
        </div>

        {userDoc && (
          <div className="rounded-2xl bg-slate-50 dark:bg-[#0B0F0D] border border-slate-200 dark:border-emerald-900/40 p-4 text-left text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-500">Account Name:</span>
              <span className="font-bold text-slate-800 dark:text-slate-100">{userDoc.fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Account Type:</span>
              <span className="font-bold text-slate-800 dark:text-slate-100">{userDoc.accountType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Account Status:</span>
              <span className="font-bold text-amber-600 dark:text-amber-400">{userDoc.accountStatus}</span>
            </div>
            {primaryProfile && (
              <div className="flex justify-between">
                <span className="text-slate-500">Learner:</span>
                <span className="font-bold text-slate-800 dark:text-slate-100">{primaryProfile.studentName}</span>
              </div>
            )}
          </div>
        )}

        {msg && <p className="text-xs font-semibold text-[#107c41] dark:text-emerald-400">{msg}</p>}

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {needsEmailVerification && (
            <button
              type="button"
              onClick={handleResendEmail}
              disabled={busy}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-700 text-white"
            >
              Resend Verification Email
            </button>
          )}
          <button
            type="button"
            onClick={handleRefresh}
            disabled={busy}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#107c41] hover:bg-[#0b5c30] text-white"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh Status</span>
          </button>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
}
