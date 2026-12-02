import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, ShieldAlert, Award, ArrowLeft } from 'lucide-react';
import { getCertificateById } from '../services/firestoreService';
import { toJsDate } from '../utils/validation';

export default function VerifyCertificatePage() {
  const { certificateId } = useParams();
  const [cert, setCert] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getCertificateById(certificateId);
        if (active) setCert(data);
      } catch (err) {
        if (active) setError(err?.message || 'Unable to verify certificate.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [certificateId]);

  const isValid = cert && cert.status === 'Valid';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F0D] flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white dark:bg-[#131A17] rounded-3xl border border-slate-200 dark:border-emerald-900/50 shadow-xl overflow-hidden">
        <div className="bg-[#107c41] p-6 text-white flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-white/15 p-1 flex items-center justify-center shrink-0">
            <img src={`${import.meta.env.BASE_URL}assets/images/logo-icon.png`} alt="Master Mindz Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold">Master Mindz IT Solutions</h1>
            <p className="text-xs text-emerald-100">Official Certificate Verification Portal</p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          {loading ? (
            <div className="py-10 text-center text-sm text-slate-500">Verifying credential...</div>
          ) : error ? (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 text-xs text-rose-700">{error}</div>
          ) : !cert ? (
            <div className="text-center space-y-3 py-6">
              <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto" />
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Certificate Not Found</h2>
              <p className="text-xs text-slate-500">
                No certificate matching ID <span className="font-mono font-bold">{certificateId}</span> was found.
              </p>
            </div>
          ) : (
            <>
              <div
                className={`rounded-2xl p-4 flex items-center gap-3 border ${
                  isValid
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                    : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
                }`}
              >
                {isValid ? (
                  <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
                ) : (
                  <ShieldAlert className="w-7 h-7 text-rose-600 shrink-0" />
                )}
                <div>
                  <div className="text-sm font-extrabold">
                    Certificate Status: {cert.status}
                  </div>
                  <div className="text-xs">
                    {isValid
                      ? 'This credential is authentic and verified by Master Mindz IT Solutions.'
                      : `This certificate is no longer valid.${cert.revokedReason ? ` Reason: ${cert.revokedReason}` : ''}`}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 dark:bg-[#0B0F0D] border border-slate-200 dark:border-emerald-900/40 p-5 space-y-3 text-xs">
                <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-emerald-900/40">
                  <Award className="w-4 h-4 text-[#107c41]" />
                  <span>{cert.courseName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Recipient Name:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{cert.studentName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Curriculum Level:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{cert.curriculumLevel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Issue Date:</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {toJsDate(cert.issueDate)?.toLocaleDateString() || '—'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Certificate ID:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">{cert.certificateId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Issuing Organization:</span>
                  <span className="font-bold text-slate-900 dark:text-white">Master Mindz IT Solutions</span>
                </div>
              </div>
            </>
          )}

          <div className="pt-2 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#107c41] dark:text-emerald-400 hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Go to Excel Formula Mastery Lab Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
