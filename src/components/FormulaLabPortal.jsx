import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, BookOpen, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { FORMULA_LAB_HTML } from './formulaLabMarkup';
import { recordStageCompletion } from '../services/firestoreService';
import { toJsDate } from '../utils/validation';

export default function FormulaLabPortal() {
  const { firebaseUser, userDoc, primaryProfile, isAdmin, logout } = useAuth();
  const [portalTab, setPortalTab] = useState('lab'); // 'lab' | 'certificates'
  const labContainerRef = useRef(null);

  useEffect(() => {
    if (portalTab !== 'lab' || !firebaseUser?.uid) return;

    const timer = setTimeout(() => {
      if (typeof window.mountFormulaLab === 'function') {
        window.mountFormulaLab(firebaseUser.uid, async ({ formulaId, stage, tier }) => {
          try {
            await recordStageCompletion(firebaseUser.uid, formulaId, stage, tier);
          } catch (err) {
            console.error('Failed to sync stage completion to Firestore:', err);
          }
        });
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [portalTab, firebaseUser?.uid]);

  // Lazy-load CertificatesDashboard only when selected
  const [CertificatesComp, setCertificatesComp] = useState(null);
  useEffect(() => {
    if (portalTab === 'certificates' && !CertificatesComp) {
      import('./CertificatesDashboard').then((mod) => setCertificatesComp(() => mod.default));
    }
  }, [portalTab, CertificatesComp]);

  const expiryDate = toJsDate(primaryProfile?.expiryDate);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      {/* Authenticated Portal Account Bar */}
      <div className="bg-[#084223] text-white px-4 sm:px-6 py-2 text-xs flex flex-wrap items-center justify-between gap-2 border-b border-emerald-900">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-bold">
            {primaryProfile?.studentName || userDoc?.fullName || firebaseUser?.email}
          </span>
          {userDoc?.accountType === 'Parent' && (
            <span className="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-semibold">
              Parent Portal
            </span>
          )}
          {expiryDate && (
            <span className="text-[11px] text-emerald-200">
              Course Access Valid Until: <strong>{expiryDate.toLocaleDateString()}</strong>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPortalTab('lab')}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-colors ${
              portalTab === 'lab' ? 'bg-white text-[#084223]' : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Formula Lab</span>
          </button>
          <button
            type="button"
            onClick={() => setPortalTab('certificates')}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-colors ${
              portalTab === 'certificates' ? 'bg-white text-[#084223]' : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>My Certificates</span>
          </button>
          {isAdmin && (
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-slate-900 hover:bg-amber-300"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>
          )}
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-black/25 hover:bg-black/40 text-white"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {portalTab === 'lab' ? (
        <div
          ref={labContainerRef}
          className="flex-1 flex flex-col"
          dangerouslySetInnerHTML={{ __html: FORMULA_LAB_HTML }}
        />
      ) : CertificatesComp ? (
        <CertificatesComp />
      ) : (
        <div className="py-12 text-center text-sm text-slate-500">Loading My Certificates...</div>
      )}
    </div>
  );
}
