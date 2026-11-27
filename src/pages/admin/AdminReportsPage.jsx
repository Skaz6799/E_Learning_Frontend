import React, { useState, useEffect } from "react";
import { adminApi } from "../../api/adminApi";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import {
  Users,
  BookOpen,
  GraduationCap,
  Award,
  TrendingUp,
  BarChart3,
  CheckCircle,
  HelpCircle,
} from "lucide-react";

export const AdminReportsPage = () => {
  const [stats, setStats] = useState(null);
  const [quizReports, setQuizReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const [dashRes, quizRes] = await Promise.all([
          adminApi.getDashboardStats(),
          adminApi.getQuizReports().catch(() => ({ reports: [] })),
        ]);
        if (dashRes.success) {
          setStats(dashRes.statistics);
        }
        if (quizRes.success) {
          setQuizReports(quizRes.reports || []);
        }
      } catch (err) {
        console.error("Failed to load admin reports", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) return <LoadingSpinner text="Generating platform analytics..." />;

  return (
    <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-sky-600" />
          Platform Reports & Analytics
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Comprehensive statistics on learners, faculty, enrollments, and quiz completions
        </p>
      </div>

      {/* KPI Cards */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Total Users
            </span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-slate-800">
                {stats.users?.total || 0}
              </span>
              <Users className="w-5 h-5 text-sky-600" />
            </div>
            <p className="text-[11px] text-slate-500">
              {stats.users?.instructors || 0} Faculty • {stats.users?.students || 0} Students
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Total Courses
            </span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-slate-800">
                {stats.courses?.total || 0}
              </span>
              <BookOpen className="w-5 h-5 text-amber-500" />
            </div>
            <p className="text-[11px] text-slate-500">
              {stats.courses?.published || 0} Published • {stats.courses?.draft || 0} Drafts
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Total Enrollments
            </span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-slate-800">
                {stats.enrollments?.total || 0}
              </span>
              <GraduationCap className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-[11px] text-slate-500">
              {stats.enrollments?.active || 0} Active • {stats.enrollments?.completed || 0} Completed
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Learning Activity
            </span>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-slate-800">
                {stats.learning?.totalLessons || 0}
              </span>
              <Award className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-[11px] text-slate-500">
              {stats.learning?.totalQuizzes || 0} Quizzes • {stats.learning?.submittedQuizAttempts || 0} Submissions
            </p>
          </div>
        </div>
      )}

      {/* Quiz Performance Table */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-bold text-base text-slate-800 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-sky-600" />
          Quiz & Assessment Performance Summary
        </h3>

        {quizReports.length === 0 ? (
          <p className="text-xs text-slate-400">No quizzes configured yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 uppercase text-slate-500 font-semibold">
                <tr>
                  <th className="py-3 px-4">Quiz Title</th>
                  <th className="py-3 px-4">Course</th>
                  <th className="py-3 px-4">Attempts</th>
                  <th className="py-3 px-4">Passed</th>
                  <th className="py-3 px-4">Pass Rate</th>
                  <th className="py-3 px-4">Avg Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {quizReports.map((q) => (
                  <tr key={q.quizId}>
                    <td className="py-3 px-4 font-bold">{q.title}</td>
                    <td className="py-3 px-4 text-slate-500">{q.course?.title || "-"}</td>
                    <td className="py-3 px-4">{q.totalAttempts}</td>
                    <td className="py-3 px-4 text-emerald-600 font-semibold">{q.passedAttempts}</td>
                    <td className="py-3 px-4 font-bold">{q.passRate}%</td>
                    <td className="py-3 px-4 font-bold text-sky-700">{q.averageScore}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminReportsPage;
