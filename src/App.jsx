import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { isFirebaseConfigured } from './firebase/config';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AccountStatusPage from './pages/AccountStatusPage';
import AdminDashboard from './pages/AdminDashboard';
import VerifyCertificatePage from './pages/VerifyCertificatePage';
import FormulaLabPortal from './components/FormulaLabPortal';

function FirebaseSetupNotice() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F0D] flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-white dark:bg-[#131A17] rounded-3xl border border-slate-200 dark:border-emerald-900/50 p-6 sm:p-8 space-y-4 shadow-xl">
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Firebase Configuration Required
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Copy <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">.env.example</code> to{' '}
          <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">.env</code> and add your Firebase Web App credentials and reCAPTCHA Enterprise site key, then restart the dev server.
        </p>
        <p className="text-xs text-slate-500">
          See <code>FIREBASE_SETUP.md</code> for step-by-step setup instructions, Firestore Security Rules deployment, and first-admin provisioning.
        </p>
      </div>
    </div>
  );
}

function ProtectedPortalRoute() {
  const {
    firebaseUser,
    isAdmin,
    courseAccess,
    needsEmailVerification,
    needsProfileCompletion,
    loading
  } = useAuth();

  if (!isFirebaseConfigured) return <FirebaseSetupNotice />;
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0B0F0D] text-sm font-semibold text-slate-500">
        Verifying session &amp; course permissions...
      </div>
    );
  }
  if (!firebaseUser) return <Navigate to="/login" replace />;
  if (needsProfileCompletion) return <RegisterPage googleCompletionMode />;
  if (isAdmin && !courseAccess.allowed) return <Navigate to="/admin" replace />;
  if (needsEmailVerification || !courseAccess.allowed) return <AccountStatusPage />;

  return <FormulaLabPortal />;
}

function AdminRoute() {
  const { firebaseUser, isAdmin, loading } = useAuth();
  if (!isFirebaseConfigured) return <FirebaseSetupNotice />;
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0B0F0D] text-sm font-semibold text-slate-500">
        Loading Admin Console...
      </div>
    );
  }
  if (!firebaseUser) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;
  return <AdminDashboard />;
}

function GuestOnlyRoute({ children }) {
  const { firebaseUser, loading } = useAuth();
  if (!isFirebaseConfigured) return <FirebaseSetupNotice />;
  if (loading) return null;
  if (firebaseUser) return <Navigate to="/" replace />;
  return children;
}

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-white rounded-2xl border border-rose-200 p-6 space-y-2 shadow-lg">
            <h1 className="text-base font-bold text-rose-700">Application Error</h1>
            <p className="text-xs text-slate-600">{this.state.error.message}</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <AppErrorBoundary>
      <AuthProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route path="/verify-certificate/:certificateId" element={<VerifyCertificatePage />} />
            <Route
              path="/login"
              element={
                <GuestOnlyRoute>
                  <LoginPage />
                </GuestOnlyRoute>
              }
            />
            <Route
              path="/register"
              element={
                <GuestOnlyRoute>
                  <RegisterPage />
                </GuestOnlyRoute>
              }
            />
            <Route path="/admin" element={<AdminRoute />} />
            <Route path="/*" element={<ProtectedPortalRoute />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </AppErrorBoundary>
  );
}
