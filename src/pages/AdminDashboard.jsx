import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  UserCheck,
  Clock,
  ShieldAlert,
  Award,
  Search,
  CheckCircle,
  Ban,
  Trash2,
  Edit3,
  CalendarPlus,
  ExternalLink,
  RefreshCw,
  LogOut,
  PlusCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  adminGetDashboardData,
  adminEnsureDefaultCourse,
  adminApproveUserAndAssignCourse,
  adminUpdateAccountStatus,
  adminUpdateCourseExpiry,
  adminUpdateUserDetails,
  adminDeleteUserAccount,
  adminRevokeCertificate,
  adminCreateOrUpdateCourse
} from '../services/firestoreService';
import { computeCourseExpiryDate, toJsDate } from '../utils/validation';

function formatDate(val) {
  const d = toJsDate(val);
  return d ? d.toLocaleDateString() : '—';
}

function toInputDate(val) {
  const d = toJsDate(val);
  if (!d) return '';
  return d.toISOString().slice(0, 10);
}

export default function AdminDashboard() {
  const { logout } = useAuth();
  const [tab, setTab] = useState('users'); // 'users' | 'certificates' | 'courses'
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [courses, setCourses] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [banner, setBanner] = useState({ type: '', text: '' });

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  // Certificate filters
  const [certSearch, setCertSearch] = useState('');
  const [certLevelFilter, setCertLevelFilter] = useState('All');

  // Modals
  const [approveTarget, setApproveTarget] = useState(null);
  const [approveCourseId, setApproveCourseId] = useState('');
  const [approveExpiry, setApproveExpiry] = useState('');

  const [editTarget, setEditTarget] = useState(null);
  const [editForm, setEditForm] = useState({ fullName: '', mobileNumber: '', dateOfBirth: '', accountType: 'Student' });

  const [expiryTarget, setExpiryTarget] = useState(null);
  const [newExpiryDate, setNewExpiryDate] = useState('');

  const [revokeTarget, setRevokeTarget] = useState(null);
  const [revokeReason, setRevokeReason] = useState('');

  const [newCourse, setNewCourse] = useState({ courseId: '', courseName: '', description: '', isActive: true });

  const loadData = async () => {
    setLoading(true);
    try {
      await adminEnsureDefaultCourse();
      const data = await adminGetDashboardData();
      setUsers(data.users);
      setProfiles(data.studentProfiles);
      setCourses(data.courses);
      setCertificates(data.certificates);
    } catch (err) {
      setBanner({ type: 'error', text: err?.message || 'Failed to load admin data.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const profilesByUser = useMemo(() => {
    const map = new Map();
    profiles.forEach((p) => {
      const key = p.userId || p.parentUid || p.studentId;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(p);
    });
    return map;
  }, [profiles]);

  const summary = useMemo(() => {
    const now = new Date();
    const totalUsers = users.length;
    const totalStudents = users.filter((u) => u.accountType === 'Student').length;
    const totalParents = users.filter((u) => u.accountType === 'Parent').length;
    const pending = users.filter((u) => u.accountStatus === 'Pending').length;
    const suspended = users.filter((u) => u.accountStatus === 'Suspended').length;

    let activeStudents = 0;
    let expiredStudents = 0;
    profiles.forEach((p) => {
      const exp = toJsDate(p.expiryDate);
      if (p.accessStatus === 'Active' && exp && exp >= now) {
        activeStudents++;
      } else if (exp && exp < now) {
        expiredStudents++;
      }
    });

    return { totalUsers, totalStudents, totalParents, pending, activeStudents, suspended, expiredStudents };
  }, [users, profiles]);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      if (statusFilter !== 'All' && u.accountStatus !== statusFilter) return false;
      if (typeFilter !== 'All' && u.accountType !== typeFilter) return false;
      if (!q) return true;
      return (
        (u.fullName || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q) ||
        (u.username || '').toLowerCase().includes(q)
      );
    });
  }, [users, search, statusFilter, typeFilter]);

  const filteredCertificates = useMemo(() => {
    const q = certSearch.trim().toLowerCase();
    return certificates.filter((c) => {
      if (certLevelFilter !== 'All' && c.curriculumLevel !== certLevelFilter) return false;
      if (!q) return true;
      return (
        (c.studentName || '').toLowerCase().includes(q) ||
        (c.certificateId || '').toLowerCase().includes(q)
      );
    });
  }, [certificates, certSearch, certLevelFilter]);

  const openApproveModal = (user) => {
    const userProfs = profilesByUser.get(user.uid) || [];
    const defaultCourse = courses.find((c) => c.isActive) || courses[0];
    const defaultExp = computeCourseExpiryDate(new Date(), 90).toISOString().slice(0, 10);
    setApproveTarget({ user, profile: userProfs[0] || null });
    setApproveCourseId(defaultCourse?.courseId || '');
    setApproveExpiry(defaultExp);
  };

  const handleConfirmApprove = async (e) => {
    e.preventDefault();
    if (!approveTarget) return;
    const course = courses.find((c) => c.courseId === approveCourseId);
    if (!course) {
      setBanner({ type: 'error', text: 'Please select an active course.' });
      return;
    }
    try {
      await adminApproveUserAndAssignCourse({
        uid: approveTarget.user.uid,
        studentProfileId: approveTarget.profile?.studentId || null,
        courseId: course.courseId,
        courseName: course.courseName,
        startDate: new Date(),
        expiryDate: new Date(`${approveExpiry}T23:59:59`)
      });
      setApproveTarget(null);
      setBanner({ type: 'success', text: `Approved ${approveTarget.user.fullName} and assigned ${course.courseName}.` });
      await loadData();
    } catch (err) {
      setBanner({ type: 'error', text: err?.message || 'Approval failed.' });
    }
  };

  const handleStatusChange = async (user, nextStatus) => {
    const userProfs = profilesByUser.get(user.uid) || [];
    try {
      await adminUpdateAccountStatus(user.uid, nextStatus, userProfs[0]?.studentId || null);
      setBanner({ type: 'success', text: `Updated ${user.fullName} status to ${nextStatus}.` });
      await loadData();
    } catch (err) {
      setBanner({ type: 'error', text: err?.message || 'Status update failed.' });
    }
  };

  const handleDeleteUser = async (user) => {
    const confirmed = window.confirm(
      `Permanently delete Firestore profile and learner records for "${user.fullName}" (${user.email})? This cannot be undone.`
    );
    if (!confirmed) return;
    const userProfs = profilesByUser.get(user.uid) || [];
    try {
      await adminDeleteUserAccount(
        user.uid,
        user.username,
        userProfs.map((p) => p.studentId)
      );
      setBanner({ type: 'success', text: `Deleted records for ${user.fullName}.` });
      await loadData();
    } catch (err) {
      setBanner({ type: 'error', text: err?.message || 'Delete failed.' });
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editTarget) return;
    const userProfs = profilesByUser.get(editTarget.uid) || [];
    try {
      await adminUpdateUserDetails(editTarget.uid, editForm, userProfs[0]?.studentId || null);
      setEditTarget(null);
      setBanner({ type: 'success', text: 'User details updated.' });
      await loadData();
    } catch (err) {
      setBanner({ type: 'error', text: err?.message || 'Failed to update user.' });
    }
  };

  const handleSaveExpiry = async (e) => {
    e.preventDefault();
    if (!expiryTarget || !newExpiryDate) return;
    try {
      await adminUpdateCourseExpiry(expiryTarget.studentId, newExpiryDate);
      setExpiryTarget(null);
      setBanner({ type: 'success', text: 'Course expiry updated.' });
      await loadData();
    } catch (err) {
      setBanner({ type: 'error', text: err?.message || 'Failed to extend expiry.' });
    }
  };

  const handleRevokeCert = async (e) => {
    e.preventDefault();
    if (!revokeTarget) return;
    try {
      await adminRevokeCertificate(revokeTarget.certificateId, revokeReason);
      setRevokeTarget(null);
      setRevokeReason('');
      setBanner({ type: 'success', text: `Certificate ${revokeTarget.certificateId} has been revoked.` });
      await loadData();
    } catch (err) {
      setBanner({ type: 'error', text: err?.message || 'Failed to revoke certificate.' });
    }
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    if (!newCourse.courseId.trim() || !newCourse.courseName.trim()) return;
    try {
      await adminCreateOrUpdateCourse(newCourse);
      setNewCourse({ courseId: '', courseName: '', description: '', isActive: true });
      setBanner({ type: 'success', text: 'Course saved.' });
      await loadData();
    } catch (err) {
      setBanner({ type: 'error', text: err?.message || 'Failed to save course.' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F0D] text-slate-900 dark:text-slate-100">
      {/* Admin Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#0B0F0D]/95 backdrop-blur border-b border-slate-200 dark:border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#107c41] p-1 flex items-center justify-center">
              <img src={`${import.meta.env.BASE_URL}assets/images/logo-icon.png`} alt="Master Mindz" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-sm font-extrabold">Master Mindz • Admin Console</h1>
              <p className="text-[11px] text-slate-500">Registrations, 90-Day Course Access &amp; Certificates</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-[#0b5c30] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
            >
              Open Formula Lab
            </Link>
            <button
              type="button"
              onClick={loadData}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200"
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 hover:text-rose-600"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        {banner.text && (
          <div
            className={`rounded-xl p-3 text-xs font-semibold border ${
              banner.type === 'error'
                ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 text-rose-700 dark:text-rose-300'
                : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 text-emerald-700 dark:text-emerald-300'
            }`}
          >
            {banner.text}
          </div>
        )}

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {[
            { label: 'Total Users', value: summary.totalUsers, icon: Users },
            { label: 'Students', value: summary.totalStudents, icon: UserCheck },
            { label: 'Parents', value: summary.totalParents, icon: Users },
            { label: 'Pending', value: summary.pending, icon: Clock },
            { label: 'Active Students', value: summary.activeStudents, icon: CheckCircle },
            { label: 'Suspended', value: summary.suspended, icon: ShieldAlert },
            { label: 'Expired', value: summary.expiredStudents, icon: Ban }
          ].map((card) => (
            <div
              key={card.label}
              className="bg-white dark:bg-[#131A17] rounded-2xl border border-slate-200 dark:border-emerald-900/40 p-3.5 shadow-xs"
            >
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{card.label}</div>
              <div className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">{card.value}</div>
            </div>
          ))}
        </div>

        {/* Section Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 dark:border-emerald-900/40 pb-2">
          {[
            { id: 'users', label: 'Users & Course Access' },
            { id: 'certificates', label: `Issued Certificates (${certificates.length})` },
            { id: 'courses', label: `Courses (${courses.length})` }
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                tab === t.id
                  ? 'bg-[#107c41] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-12 text-center text-sm text-slate-500">Loading Firestore records...</div>
        ) : tab === 'users' ? (
          <div className="space-y-4">
            {/* Search & Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name, email, or username..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-white dark:bg-[#131A17] border border-slate-200 dark:border-emerald-900/50"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#131A17] border border-slate-200 dark:border-emerald-900/50"
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Active">Active</option>
                <option value="Suspended">Suspended</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#131A17] border border-slate-200 dark:border-emerald-900/50"
              >
                <option value="All">All Account Types</option>
                <option value="Student">Student</option>
                <option value="Parent">Parent / Guardian</option>
              </select>
            </div>

            {/* Users Table */}
            <div className="bg-white dark:bg-[#131A17] rounded-2xl border border-slate-200 dark:border-emerald-900/40 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-[#0B0F0D] border-b border-slate-200 dark:border-emerald-900/40 text-slate-500 uppercase text-[10px]">
                  <tr>
                    <th className="p-3">User &amp; Contact</th>
                    <th className="p-3">Type / Learner</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Course &amp; Expiry</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-emerald-950/60">
                  {filteredUsers.map((u) => {
                    const userProfs = profilesByUser.get(u.uid) || [];
                    const prof = userProfs[0];
                    return (
                      <tr key={u.uid} className="hover:bg-slate-50/60 dark:hover:bg-slate-900/30">
                        <td className="p-3">
                          <div className="font-bold text-slate-900 dark:text-white">{u.fullName}</div>
                          <div className="text-slate-500">{u.email}</div>
                          <div className="text-[11px] text-slate-400">
                            @{u.username || 'google-user'} • {u.mobileNumber} • DOB: {u.dateOfBirth}
                          </div>
                        </td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800">
                            {u.accountType}
                          </span>
                          {prof && u.accountType === 'Parent' && (
                            <div className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-300">
                              Child: <strong>{prof.studentName}</strong> ({prof.dateOfBirth})
                            </div>
                          )}
                        </td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              u.accountStatus === 'Active'
                                ? 'bg-emerald-100 text-emerald-800'
                                : u.accountStatus === 'Suspended'
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {u.accountStatus}
                          </span>
                        </td>
                        <td className="p-3">
                          {prof?.courseName ? (
                            <div>
                              <div className="font-semibold">{prof.courseName}</div>
                              <div className="text-[11px] text-slate-500">
                                Start: {formatDate(prof.startDate)} • Exp: {formatDate(prof.expiryDate)}
                              </div>
                            </div>
                          ) : (
                            <span className="text-slate-400">Not assigned</span>
                          )}
                        </td>
                        <td className="p-3 text-right space-x-1.5 whitespace-nowrap">
                          {u.accountStatus !== 'Active' && (
                            <button
                              type="button"
                              onClick={() => openApproveModal(u)}
                              className="px-2.5 py-1 rounded-lg bg-[#107c41] text-white font-bold"
                            >
                              Approve
                            </button>
                          )}
                          {u.accountStatus === 'Active' ? (
                            <button
                              type="button"
                              onClick={() => handleStatusChange(u, 'Suspended')}
                              className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 font-bold"
                            >
                              Suspend
                            </button>
                          ) : u.accountStatus === 'Suspended' ? (
                            <button
                              type="button"
                              onClick={() => handleStatusChange(u, 'Active')}
                              className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-bold"
                            >
                              Activate
                            </button>
                          ) : null}
                          {prof && (
                            <button
                              type="button"
                              onClick={() => {
                                setExpiryTarget(prof);
                                setNewExpiryDate(toInputDate(prof.expiryDate) || computeCourseExpiryDate(new Date(), 90).toISOString().slice(0, 10));
                              }}
                              className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800"
                              title="Extend Expiry"
                            >
                              <CalendarPlus className="w-3.5 h-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setEditTarget(u);
                              setEditForm({
                                fullName: u.fullName || '',
                                mobileNumber: u.mobileNumber || '',
                                dateOfBirth: u.dateOfBirth || '',
                                accountType: u.accountType || 'Student'
                              });
                            }}
                            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800"
                            title="Edit User"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteUser(u)}
                            className="p-1.5 rounded-lg bg-rose-50 text-rose-600"
                            title="Delete Account"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : tab === 'certificates' ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={certSearch}
                  onChange={(e) => setCertSearch(e.target.value)}
                  placeholder="Search by student name or certificate ID..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-white dark:bg-[#131A17] border border-slate-200 dark:border-emerald-900/50"
                />
              </div>
              <select
                value={certLevelFilter}
                onChange={(e) => setCertLevelFilter(e.target.value)}
                className="px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#131A17] border border-slate-200 dark:border-emerald-900/50"
              >
                <option value="All">All Levels</option>
                <option value="Basic">Basic</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div className="bg-white dark:bg-[#131A17] rounded-2xl border border-slate-200 dark:border-emerald-900/40 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-[#0B0F0D] border-b border-slate-200 dark:border-emerald-900/40 text-slate-500 uppercase text-[10px]">
                  <tr>
                    <th className="p-3">Certificate ID</th>
                    <th className="p-3">Student</th>
                    <th className="p-3">Level</th>
                    <th className="p-3">Issue Date</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-emerald-950/60">
                  {filteredCertificates.map((c) => (
                    <tr key={c.certificateId}>
                      <td className="p-3 font-mono font-bold">{c.certificateId}</td>
                      <td className="p-3 font-semibold">{c.studentName}</td>
                      <td className="p-3">{c.curriculumLevel}</td>
                      <td className="p-3">{formatDate(c.issueDate)}</td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            c.status === 'Valid' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {c.status}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-2">
                        <Link
                          to={`/verify-certificate/${c.certificateId}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Verify</span>
                        </Link>
                        {c.status === 'Valid' && (
                          <button
                            type="button"
                            onClick={() => setRevokeTarget(c)}
                            className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold"
                          >
                            Revoke
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                  {filteredCertificates.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-6 text-center text-slate-500">
                        No certificates found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-[#131A17] rounded-2xl border border-slate-200 dark:border-emerald-900/40 p-5 space-y-3">
              <h3 className="text-sm font-bold flex items-center gap-2">
                <Award className="w-4 h-4 text-[#107c41]" />
                <span>Available Courses</span>
              </h3>
              {courses.map((c) => (
                <div key={c.courseId} className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B0F0D] border border-slate-200 dark:border-emerald-900/40">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs">{c.courseName}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {c.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 mt-0.5">{c.courseId}</div>
                  <p className="text-xs text-slate-500 mt-1">{c.description}</p>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleCreateCourse}
              className="bg-white dark:bg-[#131A17] rounded-2xl border border-slate-200 dark:border-emerald-900/40 p-5 space-y-3"
            >
              <h3 className="text-sm font-bold flex items-center gap-2">
                <PlusCircle className="w-4 h-4 text-[#107c41]" />
                <span>Add / Update Course</span>
              </h3>
              <input
                type="text"
                placeholder="Course ID (e.g. excel-formula-mastery-90)"
                value={newCourse.courseId}
                onChange={(e) => setNewCourse((p) => ({ ...p, courseId: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#0B0F0D] border border-slate-200 dark:border-emerald-900/50"
                required
              />
              <input
                type="text"
                placeholder="Course Name"
                value={newCourse.courseName}
                onChange={(e) => setNewCourse((p) => ({ ...p, courseName: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#0B0F0D] border border-slate-200 dark:border-emerald-900/50"
                required
              />
              <textarea
                placeholder="Course Description"
                value={newCourse.description}
                onChange={(e) => setNewCourse((p) => ({ ...p, description: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#0B0F0D] border border-slate-200 dark:border-emerald-900/50"
                rows={3}
              />
              <button type="submit" className="px-4 py-2 rounded-xl text-xs font-bold bg-[#107c41] text-white">
                Save Course
              </button>
            </form>
          </div>
        )}
      </main>

      {/* Approve & Assign Course Modal */}
      {approveTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmApprove}
            className="w-full max-w-md bg-white dark:bg-[#131A17] rounded-2xl p-6 space-y-4 shadow-2xl"
          >
            <h3 className="text-base font-bold">Approve &amp; Assign 90-Day Course</h3>
            <p className="text-xs text-slate-500">
              Approving <strong>{approveTarget.user.fullName}</strong> ({approveTarget.user.email})
            </p>
            <div>
              <label className="block text-xs font-bold mb-1">Select Course</label>
              <select
                value={approveCourseId}
                onChange={(e) => setApproveCourseId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#0B0F0D] border border-slate-200"
                required
              >
                {courses.map((c) => (
                  <option key={c.courseId} value={c.courseId}>
                    {c.courseName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Expiry Date (Default: 90 days)</label>
              <input
                type="date"
                value={approveExpiry}
                onChange={(e) => setApproveExpiry(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#0B0F0D] border border-slate-200"
                required
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setApproveTarget(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800"
              >
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl text-xs font-bold bg-[#107c41] text-white">
                Approve &amp; Activate
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit User Modal */}
      {editTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleSaveEdit} className="w-full max-w-md bg-white dark:bg-[#131A17] rounded-2xl p-6 space-y-3 shadow-2xl">
            <h3 className="text-base font-bold">Edit User Details</h3>
            <input
              type="text"
              value={editForm.fullName}
              onChange={(e) => setEditForm((p) => ({ ...p, fullName: e.target.value }))}
              placeholder="Full Name"
              className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#0B0F0D] border border-slate-200"
              required
            />
            <input
              type="tel"
              value={editForm.mobileNumber}
              onChange={(e) => setEditForm((p) => ({ ...p, mobileNumber: e.target.value }))}
              placeholder="Mobile Number"
              className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#0B0F0D] border border-slate-200"
              required
            />
            <input
              type="date"
              value={editForm.dateOfBirth}
              onChange={(e) => setEditForm((p) => ({ ...p, dateOfBirth: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#0B0F0D] border border-slate-200"
              required
            />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditTarget(null)} className="px-4 py-2 rounded-xl text-xs bg-slate-100 dark:bg-slate-800">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl text-xs font-bold bg-[#107c41] text-white">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Extend Expiry Modal */}
      {expiryTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleSaveExpiry} className="w-full max-w-sm bg-white dark:bg-[#131A17] rounded-2xl p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold">Extend Course Expiry</h3>
            <p className="text-xs text-slate-500">Learner: {expiryTarget.studentName}</p>
            <input
              type="date"
              value={newExpiryDate}
              onChange={(e) => setNewExpiryDate(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#0B0F0D] border border-slate-200"
              required
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setExpiryTarget(null)} className="px-4 py-2 rounded-xl text-xs bg-slate-100 dark:bg-slate-800">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl text-xs font-bold bg-[#107c41] text-white">
                Update Expiry
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Revoke Certificate Modal */}
      {revokeTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleRevokeCert} className="w-full max-w-md bg-white dark:bg-[#131A17] rounded-2xl p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-rose-600">Revoke Certificate</h3>
            <p className="text-xs text-slate-500">
              Revoking <strong>{revokeTarget.certificateId}</strong> for <strong>{revokeTarget.studentName}</strong>.
            </p>
            <textarea
              value={revokeReason}
              onChange={(e) => setRevokeReason(e.target.value)}
              placeholder="Reason for revocation..."
              className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-[#0B0F0D] border border-slate-200"
              rows={3}
              required
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setRevokeTarget(null)} className="px-4 py-2 rounded-xl text-xs bg-slate-100 dark:bg-slate-800">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white">
                Confirm Revoke
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
