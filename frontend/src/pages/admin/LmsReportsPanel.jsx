import React, { useState, useEffect, useMemo } from 'react';
import Icon from '../../components/Icon.jsx';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

function formatDate(v) {
  if (!v) return '—';
  const d = new Date(v);
  if (isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatDateTime(v) {
  if (!v) return '—';
  const d = new Date(v);
  if (isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Universal CSV Export with UTF-8 BOM (\uFEFF) for Microsoft Excel compatibility
 * with Marathi, Hindi, and international characters.
 */
export function exportToCsv(filename, rows) {
  if (!rows || !rows.length) return;
  const headers = Object.keys(rows[0]);
  const csvContent = '\uFEFF' + [
    headers.map((h) => `"${String(h).replace(/"/g, '""')}"`).join(','),
    ...rows.map((row) =>
      headers
        .map((fieldName) => {
          const val = row[fieldName] ?? '';
          const str = typeof val === 'object' ? JSON.stringify(val) : String(val);
          return `"${str.replace(/"/g, '""')}"`;
        })
        .join(','),
    ),
  ].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function LmsReportsPanel({ api }) {
  const { t, lang } = useLanguage();
  const [analytics, setAnalytics] = useState(null);
  const [studentReports, setStudentReports] = useState([]);
  const [courseReports, setCourseReports] = useState([]);
  const [coursesList, setCoursesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  // Tab State: 'students' | 'progress' | 'quizzes' | 'certificates' | 'courses'
  const [reportTab, setReportTab] = useState('students');

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Detailed dynamic report data
  const [tabData, setTabData] = useState([]);
  const [tabLoading, setTabLoading] = useState(false);

  const loadInitialData = async () => {
    setLoading(true);
    try {
      const [an, st, cr, allCourses] = await Promise.all([
        api.getLmsAnalytics ? api.getLmsAnalytics().catch(() => null) : Promise.resolve(null),
        api.getStudentReports ? api.getStudentReports().catch(() => []) : Promise.resolve([]),
        api.getCourseReports ? api.getCourseReports().catch(() => []) : Promise.resolve([]),
        api.getCourses ? api.getCourses().catch(() => []) : Promise.resolve([]),
      ]);
      setAnalytics(an);
      setStudentReports(Array.isArray(st) ? st : []);
      setCourseReports(Array.isArray(cr) ? cr : []);
      setCoursesList(Array.isArray(allCourses) ? allCourses : []);
    } catch (e) {
      console.warn('Could not load LMS analytics:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInitialData();
  }, []);

  // Fetch specific report tab data when switching to progress, quizzes, or certificates
  const fetchTabData = async () => {
    if (reportTab === 'students' || reportTab === 'courses') {
      return;
    }
    setTabLoading(true);
    try {
      if (api.exportLmsReport) {
        const res = await api.exportLmsReport({
          type: reportTab,
          courseSlug: selectedCourse !== 'all' ? selectedCourse : undefined,
          from: dateFrom || undefined,
          to: dateTo || undefined,
        });
        setTabData(Array.isArray(res) ? res : []);
      }
    } catch (err) {
      console.error('Failed to load report tab data:', err);
      setTabData([]);
    } finally {
      setTabLoading(false);
    }
  };

  useEffect(() => {
    fetchTabData();
  }, [reportTab, selectedCourse, dateFrom, dateTo]);

  // One-Click Export Handler
  const handleExport = async (typeToExport = reportTab) => {
    setExporting(true);
    try {
      const now = new Date().toISOString().split('T')[0];

      if (typeToExport === 'students') {
        const rows = filteredStudents.map((s) => ({
          'Student ID': s.id,
          'Full Name': s.fullName || 'Registered Student',
          'Email': s.email,
          'Phone': s.phone || '—',
          'Joined On': formatDate(s.joinedAt),
          'Learning Purpose': s.learningPurpose || '—',
          'Courses Enrolled': s.enrolledCount,
          'Courses Completed': s.completedCount,
          'Watch Time (Mins)': Math.round((s.totalWatchTimeSec || 0) / 60),
          'Assessments Passed': `${s.assessmentsPassed} / ${s.assessmentsAttempted}`,
        }));
        exportToCsv(`gmark_student_reports_${now}.csv`, rows);
        return;
      }

      if (typeToExport === 'courses') {
        const rows = filteredCourses.map((c) => ({
          'Course ID': c.id,
          'Course Name': c.courseName,
          'Slug': c.slug,
          'Category': c.category,
          'Level': c.level,
          'Price': c.price || 0,
          'Enrolled Learners': c.enrolledStudents,
          'Completions': c.completionsCount,
          'Avg Progress %': `${c.avgProgressPct || 0}%`,
          'Avg Rating': c.avgRating > 0 ? Number(c.avgRating).toFixed(1) : 'Not rated',
          'Reviews Count': c.reviewsCount || 0,
        }));
        exportToCsv(`gmark_course_performance_${now}.csv`, rows);
        return;
      }

      // Progress, Quizzes, Certificates from backend export API
      if (api.exportLmsReport) {
        const data = await api.exportLmsReport({
          type: typeToExport,
          courseSlug: selectedCourse !== 'all' ? selectedCourse : undefined,
          from: dateFrom || undefined,
          to: dateTo || undefined,
        });

        if (!data || !data.length) {
          alert('No records found for the selected export criteria.');
          return;
        }

        let formattedRows = [];
        if (typeToExport === 'progress') {
          formattedRows = data.map((r) => ({
            'Student Name': r.studentName || 'Learner',
            'Student Email': r.studentEmail || '—',
            'Phone': r.studentPhone || '—',
            'Course Title': r.courseTitle || r.courseSlug,
            'Course Slug': r.courseSlug,
            'Progress %': `${r.progressPercent || 0}%`,
            'Completed': r.isCompleted ? 'YES' : 'NO',
            'Watch Time (Mins)': r.watchTimeMins || Math.round((r.watchTimeSec || 0) / 60),
            'Last Lesson Title': r.lastAccessedLessonTitle || '—',
            'Completed At': formatDate(r.completedAt),
            'Last Active At': formatDateTime(r.lastActiveAt),
          }));
          exportToCsv(`student_course_progress_report_${now}.csv`, formattedRows);
        } else if (typeToExport === 'quizzes') {
          formattedRows = data.map((r) => ({
            'Student Name': r.studentName || 'Learner',
            'Student Email': r.studentEmail || '—',
            'Phone': r.studentPhone || '—',
            'Course Title': r.courseTitle || r.courseSlug,
            'Assessment Type': r.assessmentType || 'Quiz',
            'Score': r.score ?? '—',
            'Total Marks': r.totalMarks ?? '—',
            'Percentage %': r.percentage != null ? `${r.percentage}%` : '—',
            'Result Status': r.status || 'SUBMITTED',
            'Submitted At': formatDateTime(r.submittedAt),
          }));
          exportToCsv(`quiz_scores_and_submissions_report_${now}.csv`, formattedRows);
        } else if (typeToExport === 'certificates') {
          formattedRows = data.map((r) => ({
            'Certificate Code': r.verificationCode || r.certificateCode || '—',
            'Student Name': r.studentName || 'Learner',
            'Student Email': r.studentEmail || '—',
            'Phone': r.studentPhone || '—',
            'Course Title': r.courseTitle,
            'Course Slug': r.courseSlug,
            'Verification Status': r.verificationStatus || 'VERIFIED',
            'Project Title': r.projectTitle || '—',
            'Issued At': formatDateTime(r.issuedAt || r.completedAt),
          }));
          exportToCsv(`issued_certificates_and_verification_report_${now}.csv`, formattedRows);
        }
      }
    } catch (err) {
      console.error('Export error:', err);
      alert('Failed to generate export file. Please check connection and try again.');
    } finally {
      setExporting(false);
    }
  };

  // Filtered views
  const filteredStudents = useMemo(() => {
    return studentReports.filter((s) => {
      const q = searchQuery.toLowerCase().trim();
      if (!q) return true;
      return (
        (s.fullName && s.fullName.toLowerCase().includes(q)) ||
        (s.email && s.email.toLowerCase().includes(q)) ||
        (s.phone && s.phone.toLowerCase().includes(q)) ||
        (s.learningPurpose && s.learningPurpose.toLowerCase().includes(q))
      );
    });
  }, [studentReports, searchQuery]);

  const filteredCourses = useMemo(() => {
    return courseReports.filter((c) => {
      const q = searchQuery.toLowerCase().trim();
      if (selectedCourse !== 'all' && c.slug !== selectedCourse) return false;
      if (!q) return true;
      return (
        (c.courseName && c.courseName.toLowerCase().includes(q)) ||
        (c.slug && c.slug.toLowerCase().includes(q)) ||
        (c.category && c.category.toLowerCase().includes(q)) ||
        (c.level && c.level.toLowerCase().includes(q))
      );
    });
  }, [courseReports, searchQuery, selectedCourse]);

  const filteredTabData = useMemo(() => {
    return tabData.filter((row) => {
      const q = searchQuery.toLowerCase().trim();
      if (!q) return true;
      const name = (row.studentName || '').toLowerCase();
      const email = (row.studentEmail || '').toLowerCase();
      const course = (row.courseTitle || row.courseSlug || '').toLowerCase();
      const code = (row.verificationCode || '').toLowerCase();
      return name.includes(q) || email.includes(q) || course.includes(q) || code.includes(q);
    });
  }, [tabData, searchQuery]);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* ── HEADER & ONE-CLICK EXPORT HUB ── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white border border-slate-200 rounded-3xl p-6 shadow-soft-card">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-10 h-10 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center font-bold shadow-2xs">
              <Icon name="analytics" className="text-xl" />
            </span>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                {t('admin.lmsReports.title', 'LMS Reporting & Activity Hub')}
              </h1>
              <p className="text-[#475569] text-xs sm:text-sm mt-0.5">
                {t('admin.lmsReports.subtitle', 'Course completions, assessment grades, issued credentials, and export center.')}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Action Export Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={loadInitialData}
            disabled={loading}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-[#0F172A] text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
            title="Refresh analytics data"
          >
            <Icon name="sync" className={loading ? 'animate-spin text-sm' : 'text-sm'} />
            <span>{t('admin.common.refreshData', 'Refresh')}</span>
          </button>

          <button
            type="button"
            onClick={() => handleExport(reportTab)}
            disabled={exporting}
            className="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-extrabold transition flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-50"
          >
            <Icon name={exporting ? 'sync' : 'download'} className={exporting ? 'animate-spin text-sm' : 'text-sm'} />
            <span>{exporting ? 'Exporting...' : 'Export Current View (CSV)'}</span>
          </button>
        </div>
      </div>

      {/* ── KPI CARDS GRID ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
          <div className="flex items-center justify-between text-[#475569] text-xs font-bold mb-2">
            <span>{t('admin.dashboard.cards.users', 'Registered Students')}</span>
            <span className="w-8 h-8 rounded-xl bg-slate-50 text-[#0F172A] flex items-center justify-center">
              <Icon name="group" className="text-lg" />
            </span>
          </div>
          <div className="text-3xl font-black text-[#0F172A]">{analytics?.registeredStudents ?? 0}</div>
          <div className="text-[11px] text-[#475569] mt-1">Platform learners</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
          <div className="flex items-center justify-between text-[#475569] text-xs font-bold mb-2">
            <span>{t('admin.lmsReports.stats.enrollments', 'Total Enrollments')}</span>
            <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Icon name="school" className="text-lg" />
            </span>
          </div>
          <div className="text-3xl font-black text-emerald-700">{analytics?.totalEnrollments ?? 0}</div>
          <div className="text-[11px] text-emerald-600 font-medium mt-1">
            {analytics?.totalCompleted ?? 0} completed ({analytics?.completionRate ?? 0}%)
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
          <div className="flex items-center justify-between text-[#475569] text-xs font-bold mb-2">
            <span>Quiz Pass Rate</span>
            <span className="w-8 h-8 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center">
              <Icon name="verified" className="text-lg" />
            </span>
          </div>
          <div className="text-3xl font-black text-sky-700">{analytics?.assessmentPassRate ?? 0}%</div>
          <div className="text-[11px] text-teal-600 font-medium mt-1">
            Avg Score: {analytics?.assessmentAvgScore ?? 0}% ({analytics?.totalAssessmentsTaken ?? 0} attempts)
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
          <div className="flex items-center justify-between text-[#475569] text-xs font-bold mb-2">
            <span>Course Revenue</span>
            <span className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <Icon name="payments" className="text-lg" />
            </span>
          </div>
          <div className="text-3xl font-black text-amber-700">₹{analytics?.totalRevenue ?? 0}</div>
          <div className="text-[11px] text-amber-600 font-medium mt-1">
            ⭐ {analytics?.averageRating ?? 0} ({analytics?.totalReviews ?? 0} reviews)
          </div>
        </div>
      </div>

      {/* ── ONE-CLICK EXPORT BANNER BAR ── */}
      <div className="bg-gradient-to-r from-blue-50/70 via-indigo-50/40 to-slate-50 border border-blue-200/60 rounded-3xl p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-extrabold text-[#0F172A] flex items-center gap-2">
              <Icon name="file_download" className="text-[#2563EB]" />
              <span>One-Click Export Reports (Excel & CSV UTF-8 Ready)</span>
            </h3>
            <p className="text-xs text-[#475569] mt-0.5">
              Includes UTF-8 BOM encoding for complete Marathi, Hindi, and Unicode fidelity in Microsoft Excel.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => handleExport('progress')}
              disabled={exporting}
              className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-blue-400 text-[#0F172A] text-xs font-bold transition flex items-center gap-1.5 shadow-2xs cursor-pointer hover:bg-blue-50/50"
            >
              <Icon name="timeline" className="text-xs text-blue-600" />
              <span>Course Progress CSV</span>
            </button>

            <button
              type="button"
              onClick={() => handleExport('quizzes')}
              disabled={exporting}
              className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-blue-400 text-[#0F172A] text-xs font-bold transition flex items-center gap-1.5 shadow-2xs cursor-pointer hover:bg-blue-50/50"
            >
              <Icon name="quiz" className="text-xs text-amber-600" />
              <span>Quiz Scores CSV</span>
            </button>

            <button
              type="button"
              onClick={() => handleExport('certificates')}
              disabled={exporting}
              className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-blue-400 text-[#0F172A] text-xs font-bold transition flex items-center gap-1.5 shadow-2xs cursor-pointer hover:bg-blue-50/50"
            >
              <Icon name="workspace_premium" className="text-xs text-emerald-600" />
              <span>Certificates CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── REPORTS NAVIGATION TABS & FILTER BAR ── */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-soft-card space-y-5">
        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
          <button
            type="button"
            onClick={() => setReportTab('students')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer flex items-center gap-2 ${reportTab === 'students'
                ? 'bg-[#2563EB] text-white shadow-2xs'
                : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
          >
            <Icon name="person" className="text-sm" />
            <span>Learner Overview</span>
            <span className="text-[10px] opacity-80">({studentReports.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setReportTab('progress')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer flex items-center gap-2 ${reportTab === 'progress'
                ? 'bg-[#2563EB] text-white shadow-2xs'
                : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
          >
            <Icon name="timeline" className="text-sm" />
            <span>Progress & Completion</span>
          </button>

          <button
            type="button"
            onClick={() => setReportTab('quizzes')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer flex items-center gap-2 ${reportTab === 'quizzes'
                ? 'bg-[#2563EB] text-white shadow-2xs'
                : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
          >
            <Icon name="quiz" className="text-sm" />
            <span>Quiz & Assessment Scores</span>
          </button>

          <button
            type="button"
            onClick={() => setReportTab('certificates')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer flex items-center gap-2 ${reportTab === 'certificates'
                ? 'bg-[#2563EB] text-white shadow-2xs'
                : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
          >
            <Icon name="workspace_premium" className="text-sm" />
            <span>Issued Certificates</span>
          </button>

          <button
            type="button"
            onClick={() => setReportTab('courses')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer flex items-center gap-2 ${reportTab === 'courses'
                ? 'bg-[#2563EB] text-white shadow-2xs'
                : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
          >
            <Icon name="menu_book" className="text-sm" />
            <span>Course Performance</span>
            <span className="text-[10px] opacity-80">({courseReports.length})</span>
          </button>
        </div>

        {/* Filters Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-3 flex-wrap">
            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search student, email, phone..."
                className="text-xs pl-8 pr-3 py-2 border border-slate-200 rounded-xl focus:border-blue-400 outline-hidden w-64 bg-slate-50/50"
              />
              <Icon name="search" className="absolute left-2.5 top-2.5 text-[#475569] text-xs" />
            </div>

            {/* Course Filter */}
            <div className="flex items-center gap-1.5">
              <label className="text-xs font-bold text-[#475569] whitespace-nowrap">Course:</label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="text-xs px-3 py-2 border border-slate-200 rounded-xl bg-white focus:border-blue-400 outline-hidden max-w-[200px]"
              >
                <option value="all">All Courses</option>
                {coursesList.map((c) => (
                  <option key={c.id || c.slug} value={c.slug}>
                    {c.courseName || c.slug}
                  </option>
                ))}
              </select>
            </div>

            {/* Date Range Filters */}
            <div className="flex items-center gap-1.5">
              <label className="text-xs font-bold text-[#475569]">From:</label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="text-xs px-2.5 py-1.5 border border-slate-200 rounded-xl bg-white focus:border-blue-400 outline-hidden"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <label className="text-xs font-bold text-[#475569]">To:</label>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="text-xs px-2.5 py-1.5 border border-slate-200 rounded-xl bg-white focus:border-blue-400 outline-hidden"
              />
            </div>

            {(dateFrom || dateTo || selectedCourse !== 'all' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setDateFrom('');
                  setDateTo('');
                  setSelectedCourse('all');
                  setSearchQuery('');
                }}
                className="text-xs text-red-600 font-bold hover:underline cursor-pointer flex items-center gap-1"
              >
                <Icon name="close" className="text-xs" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* ── TAB 1: LEARNER OVERVIEW TABLE ── */}
        {reportTab === 'students' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[#0F172A] font-extrabold border-b border-slate-200">
                <tr>
                  <th className="p-3">Learner</th>
                  <th className="p-3">Joined On</th>
                  <th className="p-3">Learning Purpose</th>
                  <th className="p-3">Courses Enrolled</th>
                  <th className="p-3">Completed</th>
                  <th className="p-3">Watch Time</th>
                  <th className="p-3">Assessments Passed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-[#475569]">
                      No student records match the active filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/70 transition">
                      <td className="p-3">
                        <div className="font-extrabold text-[#0F172A]">{s.fullName || 'Registered Student'}</div>
                        <div className="text-[11px] text-[#475569]">{s.email}</div>
                        {s.phone && <div className="text-[10px] text-sky-700 font-semibold">{s.phone}</div>}
                      </td>
                      <td className="p-3 whitespace-nowrap text-[#475569]">{formatDate(s.joinedAt)}</td>
                      <td className="p-3 max-w-xs text-[#0F172A] truncate" title={s.learningPurpose || ''}>
                        {s.learningPurpose || <span className="text-[#475569] italic">None specified</span>}
                      </td>
                      <td className="p-3 font-extrabold text-[#0F172A]">{s.enrolledCount}</td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${s.completedCount > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-[#475569]'
                            }`}
                        >
                          {s.completedCount} completed
                        </span>
                      </td>
                      <td className="p-3 text-amber-700 font-bold">
                        {Math.round((s.totalWatchTimeSec || 0) / 60)} mins
                      </td>
                      <td className="p-3 font-black text-sky-700">
                        {s.assessmentsPassed} / {s.assessmentsAttempted}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* ── TAB 2: COURSE PROGRESS & COMPLETION TABLE ── */}
        {reportTab === 'progress' && (
          <div className="overflow-x-auto">
            {tabLoading ? (
              <div className="p-12 text-center text-[#475569]">
                <Icon name="sync" className="animate-spin text-2xl mx-auto mb-2 text-[#2563EB]" />
                <p>Loading course progress and completion records...</p>
              </div>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-[#0F172A] font-extrabold border-b border-slate-200">
                  <tr>
                    <th className="p-3">Student</th>
                    <th className="p-3">Course</th>
                    <th className="p-3">Progress</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Watch Time</th>
                    <th className="p-3">Last Active</th>
                    <th className="p-3">Completed On</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredTabData.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-[#475569]">
                        No progress records found for this course or date range.
                      </td>
                    </tr>
                  ) : (
                    filteredTabData.map((r, i) => (
                      <tr key={r.progressId || i} className="hover:bg-slate-50/70 transition">
                        <td className="p-3">
                          <div className="font-extrabold text-[#0F172A]">{r.studentName || 'Learner'}</div>
                          <div className="text-[11px] text-[#475569]">{r.studentEmail}</div>
                          {r.studentPhone && <div className="text-[10px] text-sky-700">{r.studentPhone}</div>}
                        </td>
                        <td className="p-3">
                          <div className="font-bold text-[#0F172A]">{r.courseTitle || r.courseSlug}</div>
                          <div className="text-[10px] text-[#475569]">/{r.courseSlug}</div>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-2 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full bg-[#2563EB] rounded-full"
                                style={{ width: `${Math.min(100, r.progressPercent || 0)}%` }}
                              />
                            </div>
                            <span className="font-bold text-[#0F172A]">{r.progressPercent || 0}%</span>
                          </div>
                        </td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-black ${r.isCompleted ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-blue-50 text-blue-700'
                              }`}
                          >
                            {r.isCompleted ? 'COMPLETED' : 'IN PROGRESS'}
                          </span>
                        </td>
                        <td className="p-3 text-amber-700 font-bold">{r.watchTimeMins || 0} mins</td>
                        <td className="p-3 text-[#475569]">{formatDateTime(r.lastActiveAt)}</td>
                        <td className="p-3 text-[#475569]">{formatDate(r.completedAt)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* ── TAB 3: QUIZ & ASSESSMENT SCORES TABLE ── */}
        {reportTab === 'quizzes' && (
          <div className="overflow-x-auto">
            {tabLoading ? (
              <div className="p-12 text-center text-[#475569]">
                <Icon name="sync" className="animate-spin text-2xl mx-auto mb-2 text-[#2563EB]" />
                <p>Loading quiz scores and assessment submissions...</p>
              </div>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-[#0F172A] font-extrabold border-b border-slate-200">
                  <tr>
                    <th className="p-3">Student</th>
                    <th className="p-3">Course</th>
                    <th className="p-3">Type</th>
                    <th className="p-3">Score</th>
                    <th className="p-3">Percentage</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Submitted At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredTabData.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-[#475569]">
                        No assessment attempts found for this selection.
                      </td>
                    </tr>
                  ) : (
                    filteredTabData.map((r, i) => (
                      <tr key={r.attemptId || i} className="hover:bg-slate-50/70 transition">
                        <td className="p-3">
                          <div className="font-extrabold text-[#0F172A]">{r.studentName}</div>
                          <div className="text-[11px] text-[#475569]">{r.studentEmail}</div>
                          {r.studentPhone && <div className="text-[10px] text-sky-700">{r.studentPhone}</div>}
                        </td>
                        <td className="p-3">
                          <div className="font-bold text-[#0F172A]">{r.courseTitle || r.courseSlug}</div>
                          <div className="text-[10px] text-[#475569]">/{r.courseSlug}</div>
                        </td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700">
                            {r.assessmentType || 'Quiz'}
                          </span>
                        </td>
                        <td className="p-3 font-extrabold text-[#0F172A]">
                          {r.score != null ? `${r.score} / ${r.totalMarks ?? '—'}` : '—'}
                        </td>
                        <td className="p-3 font-bold text-[#2563EB]">
                          {r.percentage != null ? `${r.percentage}%` : '—'}
                        </td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-black ${r.status === 'PASSED'
                                ? 'bg-emerald-50 text-emerald-700'
                                : r.status === 'FAILED'
                                  ? 'bg-red-50 text-red-600'
                                  : 'bg-amber-50 text-amber-700'
                              }`}
                          >
                            {r.status || 'SUBMITTED'}
                          </span>
                        </td>
                        <td className="p-3 text-[#475569]">{formatDateTime(r.submittedAt)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* ── TAB 4: ISSUED CERTIFICATES TABLE ── */}
        {reportTab === 'certificates' && (
          <div className="overflow-x-auto">
            {tabLoading ? (
              <div className="p-12 text-center text-[#475569]">
                <Icon name="sync" className="animate-spin text-2xl mx-auto mb-2 text-[#2563EB]" />
                <p>Loading issued certificates and verification records...</p>
              </div>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-[#0F172A] font-extrabold border-b border-slate-200">
                  <tr>
                    <th className="p-3">Certificate Code</th>
                    <th className="p-3">Recipient</th>
                    <th className="p-3">Course</th>
                    <th className="p-3">Project Title</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Issued On</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredTabData.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-[#475569]">
                        No certificates issued yet matching these filters.
                      </td>
                    </tr>
                  ) : (
                    filteredTabData.map((r, i) => (
                      <tr key={r.certificateId || i} className="hover:bg-slate-50/70 transition">
                        <td className="p-3">
                          <span className="font-mono font-black text-[#2563EB] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                            {r.verificationCode || r.certificateCode}
                          </span>
                        </td>
                        <td className="p-3">
                          <div className="font-extrabold text-[#0F172A]">{r.studentName}</div>
                          <div className="text-[11px] text-[#475569]">{r.studentEmail}</div>
                          {r.studentPhone && <div className="text-[10px] text-sky-700">{r.studentPhone}</div>}
                        </td>
                        <td className="p-3 font-bold text-[#0F172A]">{r.courseTitle}</td>
                        <td className="p-3 text-[#475569]">{r.projectTitle || <span className="italic">N/A</span>}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200">
                            {r.verificationStatus || 'VERIFIED'}
                          </span>
                        </td>
                        <td className="p-3 text-[#475569]">{formatDateTime(r.issuedAt)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* ── TAB 5: COURSE PERFORMANCE SUMMARY TABLE ── */}
        {reportTab === 'courses' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[#0F172A] font-extrabold border-b border-slate-200">
                <tr>
                  <th className="p-3">Course</th>
                  <th className="p-3">Category / Level</th>
                  <th className="p-3">Enrolled Learners</th>
                  <th className="p-3">Completions</th>
                  <th className="p-3">Avg Progress</th>
                  <th className="p-3">Ratings & Reviews</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredCourses.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-[#475569]">
                      No course records found.
                    </td>
                  </tr>
                ) : (
                  filteredCourses.map((c) => (
                    <tr key={c.id || c.slug} className="hover:bg-slate-50/70 transition">
                      <td className="p-3">
                        <div className="font-extrabold text-[#0F172A]">{c.courseName}</div>
                        <div className="text-[10px] text-[#475569]">/{c.slug}</div>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-slate-50 text-[#0F172A] block w-max">
                          {c.category}
                        </span>
                        <span className="text-[10px] text-[#475569] font-medium mt-0.5 block">{c.level}</span>
                      </td>
                      <td className="p-3 font-extrabold text-[#0F172A]">{c.enrolledStudents}</td>
                      <td className="p-3 font-bold text-emerald-700">{c.completionsCount}</td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className="h-full bg-[#2563EB] rounded-full"
                              style={{ width: `${c.avgProgressPct || 0}%` }}
                            />
                          </div>
                          <span className="font-bold text-[#0F172A]">{c.avgProgressPct || 0}%</span>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-1 font-bold text-amber-700">
                          <Icon name="star" filled className="text-amber-400 text-xs" />
                          <span>{c.avgRating > 0 ? Number(c.avgRating).toFixed(1) : 'Not rated'}</span>
                          <span className="text-[10px] text-[#475569]">({c.reviewsCount || 0})</span>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
