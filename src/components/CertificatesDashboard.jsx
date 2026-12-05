import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Download,
  Share2,
  ExternalLink,
  CheckCircle2,
  Clock,
  Sparkles,
  Copy,
  X,
  Eye
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  getUserStageCompletions,
  getUserCertificates,
  requestCertificateIssuance
} from '../services/firestoreService';
import { downloadCertificatePdf } from '../utils/certificatePdf';
import { toJsDate } from '../utils/validation';

const LEVELS = [
  {
    level: 'Basic',
    tierKey: 'Basic',
    title: 'Basic Excel Formula Mastery',
    formulas: 36,
    requiredStages: 108,
    accent: 'from-emerald-600 to-green-700'
  },
  {
    level: 'Intermediate',
    tierKey: 'Mid',
    title: 'Intermediate Excel Formula Mastery',
    formulas: 34,
    requiredStages: 102,
    accent: 'from-teal-600 to-emerald-700'
  },
  {
    level: 'Advanced',
    tierKey: 'Advanced',
    title: 'Advanced Excel Formula Mastery',
    formulas: 20,
    requiredStages: 60,
    accent: 'from-emerald-800 to-amber-700'
  }
];

export default function CertificatesDashboard() {
  const { firebaseUser, userDoc, primaryProfile, isAdmin } = useAuth();
  const [completions, setCompletions] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [issuingLevel, setIssuingLevel] = useState('');
  const [error, setError] = useState('');
  const [shareCert, setShareCert] = useState(null);
  const [sampleCert, setSampleCert] = useState(null);
  const [postText, setPostText] = useState('');
  const [copied, setCopied] = useState('');

  const loadData = async () => {
    if (!firebaseUser?.uid) return;
    setLoading(true);
    try {
      const [comp, certs] = await Promise.all([
        getUserStageCompletions(firebaseUser.uid),
        getUserCertificates(firebaseUser.uid)
      ]);
      setCompletions(comp);
      setCertificates(certs);
    } catch (err) {
      setError(err?.message || 'Could not load certificate data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [firebaseUser?.uid]);

  const levelCards = useMemo(() => {
    return LEVELS.map((cfg) => {
      const distinct = new Set();
      let latestDate = null;
      completions.forEach((c) => {
        if (c.tier === cfg.tierKey && c.formulaId && [1, 2, 3].includes(Number(c.stage))) {
          distinct.add(`${c.formulaId}_${c.stage}`);
          const d = toJsDate(c.completedAt);
          if (d && (!latestDate || d > latestDate)) latestDate = d;
        }
      });

      const pct = Math.min(100, Math.round((distinct.size / cfg.requiredStages) * 100));
      const isCompleted = distinct.size >= cfg.requiredStages;
      const issuedCert = certificates.find(
        (c) => c.curriculumLevel === cfg.level && c.status === 'Valid'
      );

      let status = 'In Progress';
      if (issuedCert) status = 'Certificate Available';
      else if (isCompleted) status = 'Completed';

      return {
        ...cfg,
        completedStages: distinct.size,
        pct,
        isCompleted,
        latestDate,
        issuedCert,
        status
      };
    });
  }, [completions, certificates]);

  const handleIssueCertificate = async (level) => {
    setError('');
    setIssuingLevel(level);
    try {
      const baseUrl = import.meta.env.VITE_PUBLIC_APP_URL || window.location.origin;
      await requestCertificateIssuance(level, baseUrl);
      await loadData();
    } catch (err) {
      setError(
        err?.message ||
          'Failed to issue certificate. Ensure Cloud Functions are deployed and all required stages are synced to Firestore.'
      );
    } finally {
      setIssuingLevel('');
    }
  };

  const openShareModal = (cert) => {
    setShareCert(cert);
    setCopied('');
    setPostText(
      `I'm happy to share that I've successfully completed the ${cert.courseName} programme from Master Mindz IT Solutions.\n\nLooking forward to applying these skills in real-world data analysis and automation projects!\n\nVerify Credential: ${cert.verificationUrl}\n\n#Excel #ExcelLearning #DataAnalytics #MasterMindz`
    );
  };

  const handleCopy = async (text, label) => {
    await navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  const buildLinkedInProfileUrl = (cert) => {
    const issue = toJsDate(cert.issueDate) || new Date();
    const params = new URLSearchParams({
      startTask: 'CERTIFICATION_NAME',
      name: cert.courseName,
      organizationName: 'Master Mindz IT Solutions',
      issueYear: String(issue.getFullYear()),
      issueMonth: String(issue.getMonth() + 1),
      certId: cert.certificateId,
      certUrl: cert.verificationUrl
    });
    return `https://www.linkedin.com/profile/add?${params.toString()}`;
  };

  const openSamplePreview = (card) => {
    if (!isAdmin) return;
    const baseUrl = import.meta.env.VITE_PUBLIC_APP_URL || window.location.origin;
    const studentName = primaryProfile?.studentName || userDoc?.fullName || 'Sample Student';
    const sampleId = `MM-EXL-${card.level.slice(0, 3).toUpperCase()}-SAMPLE`;
    setSampleCert({
      certificateId: sampleId,
      studentName,
      courseName: card.title,
      curriculumLevel: card.level,
      formulas: card.formulas,
      requiredStages: card.requiredStages,
      completionDate: new Date().toISOString(),
      issueDate: new Date().toISOString(),
      verificationUrl: `${baseUrl.replace(/\/+$/, '')}/verify-certificate/${sampleId}`
    });
  };

  const newlyEligible = levelCards.filter((l) => l.status === 'Completed');

  return (
    <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Award className="w-6 h-6 text-[#107c41]" />
            <span>My Certificates</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Complete all stages in any curriculum level to unlock your verified Master Mindz PDF certificate.
          </p>
        </div>
      </div>

      {newlyEligible.length > 0 && (
        <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 p-4 flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-[#107c41] shrink-0" />
          <div className="text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
            <strong>Congratulations!</strong> You have completed all required stages for{' '}
            {newlyEligible.map((l) => l.title).join(', ')}. Click <strong>Issue Certificate</strong> below to generate your credential!
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 p-3 text-xs text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-10 text-center text-sm text-slate-500">Loading your certificates...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {levelCards.map((card) => {
            const cert = card.issuedCert;
            return (
              <div
                key={card.level}
                className="bg-white dark:bg-[#131A17] rounded-2xl border border-slate-200 dark:border-emerald-900/50 shadow-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className={`bg-gradient-to-r ${card.accent} p-4 text-white`}>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-black/25">
                        {card.status}
                      </span>
                      <span className="text-xs font-mono font-bold">{card.pct}%</span>
                    </div>
                    <h3 className="mt-2 text-base font-extrabold">{card.title}</h3>
                    <p className="text-[11px] text-white/85">
                      {card.formulas} Formulas • {card.completedStages} / {card.requiredStages} Stages Passed
                    </p>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#107c41] transition-all duration-500"
                        style={{ width: `${card.pct}%` }}
                      />
                    </div>

                    <div className="text-xs space-y-1 text-slate-600 dark:text-slate-300">
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <span className="font-bold flex items-center gap-1">
                          {cert ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                              Certificate Available
                            </>
                          ) : (
                            <>
                              <Clock className="w-3.5 h-3.5 text-amber-500" />
                              {card.status}
                            </>
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Date Completed:</span>
                        <span className="font-semibold">
                          {card.isCompleted && card.latestDate ? card.latestDate.toLocaleDateString() : '—'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Issue Date:</span>
                        <span className="font-semibold">
                          {cert?.issueDate ? toJsDate(cert.issueDate)?.toLocaleDateString() : '—'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0 flex flex-wrap gap-2">
                  {card.status === 'Completed' && (
                    <button
                      type="button"
                      onClick={() => handleIssueCertificate(card.level)}
                      disabled={issuingLevel === card.level}
                      className="w-full py-2 px-3 rounded-xl text-xs font-bold bg-[#107c41] hover:bg-[#0b5c30] text-white"
                    >
                      {issuingLevel === card.level ? 'Issuing Certificate...' : 'Issue Certificate'}
                    </button>
                  )}

                  {cert && (
                    <>
                      <button
                        type="button"
                        onClick={() => downloadCertificatePdf(cert)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold bg-[#107c41] hover:bg-[#0b5c30] text-white"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download PDF</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openShareModal(cert)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-100"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Share</span>
                      </button>
                      <Link
                        to={`/verify-certificate/${cert.certificateId}`}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold border border-slate-200 dark:border-emerald-900/50 text-[#107c41] dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Verify Certificate ({cert.certificateId})</span>
                      </Link>
                    </>
                  )}

                  {isAdmin && !cert && (
                    <button
                      type="button"
                      onClick={() => openSamplePreview(card)}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold border border-slate-200 dark:border-emerald-900/50 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#107c41]" />
                      <span>Preview Sample Certificate (Admin)</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Sample Certificate Preview Modal */}
      {sampleCert && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white dark:bg-[#131A17] rounded-3xl border border-slate-200 dark:border-emerald-900/50 p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800">
                  Sample Preview
                </span>
                <h3 className="text-sm font-extrabold">Certificate Design Preview</h3>
              </div>
              <button type="button" onClick={() => setSampleCert(null)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Visual Certificate Mockup */}
            <div className="relative rounded-2xl border-4 border-[#107c41] bg-[#fcfdfc] text-slate-900 p-6 sm:p-8 text-center space-y-3 overflow-hidden shadow-inner">
              <div className="pointer-events-none select-none absolute inset-0 flex items-center justify-center opacity-10 -rotate-12">
                <span className="text-4xl sm:text-5xl font-black tracking-widest text-rose-600">
                  SAMPLE PREVIEW
                </span>
              </div>
              <div className="flex items-center justify-center gap-2.5">
                <img
                  src={`${import.meta.env.BASE_URL}assets/images/logo-icon.png`}
                  alt="Master Mindz"
                  className="w-9 h-9 object-contain"
                />
                <div className="text-left">
                  <div className="text-xs font-extrabold tracking-wider text-[#107c41]">MASTER MINDZ IT SOLUTIONS</div>
                  <div className="text-[10px] text-slate-500">EXCEL FORMULA MASTERY LAB</div>
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-black tracking-wide text-[#0b5c30] pt-1">
                CERTIFICATE OF COMPLETION
              </div>
              <div className="text-xs text-slate-500">This certificate is proudly presented to</div>
              <div className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 border-b-2 border-emerald-400 inline-block px-6 pb-1">
                {sampleCert.studentName}
              </div>
              <div className="text-xs text-slate-600">
                for successfully completing all {sampleCert.formulas} formulas ({sampleCert.requiredStages} stages) in
              </div>
              <div className="text-base sm:text-lg font-extrabold text-[#107c41]">
                {sampleCert.courseName}
              </div>
              <div className="pt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-500 border-t border-slate-200">
                <span>ID: <strong className="font-mono">{sampleCert.certificateId}</strong></span>
                <span>Authorised Issuer: <strong>Master Mindz IT Solutions</strong></span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[11px] text-slate-500">
                Complete 100% of stages in this level to unlock your official, verifiable certificate.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => downloadCertificatePdf(sampleCert, { isSample: true })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#107c41] hover:bg-[#0b5c30] text-white"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Sample PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Share & LinkedIn Modal */}
      {shareCert && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white dark:bg-[#131A17] rounded-3xl border border-slate-200 dark:border-emerald-900/50 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold">Share Your Achievement</h3>
              <button type="button" onClick={() => setShareCert(null)} className="p-1 rounded-lg hover:bg-slate-100">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Add to LinkedIn Profile */}
            <div className="p-3.5 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-sky-900 dark:text-sky-200">
                    LinkedIn Licenses &amp; Certifications
                  </div>
                  <div className="text-[11px] text-sky-700 dark:text-sky-300">
                    Opens LinkedIn with your credential details pre-filled. Confirm and save on LinkedIn to publish.
                  </div>
                </div>
                <a
                  href={buildLinkedInProfileUrl(shareCert)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 px-3 py-2 rounded-xl text-xs font-bold bg-[#0a66c2] hover:bg-[#004182] text-white"
                >
                  Add to LinkedIn Profile
                </a>
              </div>
            </div>

            {/* Editable Post Message */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold">Achievement Post Message (Editable)</label>
              <textarea
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
                rows={5}
                className="w-full p-3 rounded-xl text-xs bg-slate-50 dark:bg-[#0B0F0D] border border-slate-200 dark:border-emerald-900/50"
              />
            </div>

            {/* Share Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareCert.verificationUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-3 rounded-xl text-xs font-bold text-center bg-[#0a66c2] text-white"
              >
                Share on LinkedIn
              </a>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(postText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-3 rounded-xl text-xs font-bold text-center bg-[#25D366] text-white"
              >
                WhatsApp
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareCert.verificationUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-3 rounded-xl text-xs font-bold text-center bg-[#1877F2] text-white"
              >
                Facebook
              </a>
              <button
                type="button"
                onClick={() => handleCopy(shareCert.verificationUrl, 'link')}
                className="py-2 px-3 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 inline-flex items-center justify-center gap-1"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copied === 'link' ? 'Copied!' : 'Copy Link'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopy(postText, 'post')}
                className="py-2 px-3 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 inline-flex items-center justify-center gap-1"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copied === 'post' ? 'Copied!' : 'Copy Post'}</span>
              </button>
              {typeof navigator !== 'undefined' && navigator.share && (
                <button
                  type="button"
                  onClick={() =>
                    navigator.share({
                      title: shareCert.courseName,
                      text: postText,
                      url: shareCert.verificationUrl
                    })
                  }
                  className="py-2 px-3 rounded-xl text-xs font-bold bg-[#107c41] text-white"
                >
                  Device Share
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
