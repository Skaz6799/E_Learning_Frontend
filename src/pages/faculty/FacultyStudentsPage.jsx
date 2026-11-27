import React, { useState, useEffect } from "react";
import { adminApi } from "../../api/adminApi";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { Users, BookOpen, GraduationCap, Mail } from "lucide-react";

export const FacultyStudentsPage = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const data = await adminApi.getAllEnrollmentsAdmin({ limit: 50 });
        if (data.success) {
          setEnrollments(data.enrollments || []);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  return (
    <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-sky-600" />
          Enrolled Learners
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          View students enrolled in learning tracks
        </p>
      </div>

      {loading ? (
        <LoadingSpinner text="Fetching enrollment records..." />
      ) : enrollments.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-slate-200">
          <Users className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-slate-600 font-semibold text-sm">No enrollments recorded yet</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 uppercase text-slate-500 tracking-wider font-semibold">
                <tr>
                  <th className="py-3.5 px-4">Sr No</th>
                  <th className="py-3.5 px-4">Learner Name</th>
                  <th className="py-3.5 px-4">Email</th>
                  <th className="py-3.5 px-4">Course Enrolled</th>
                  <th className="py-3.5 px-4">Enrolled At</th>
                  <th className="py-3.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {enrollments.map((en, idx) => (
                  <tr key={en._id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3.5 px-4 text-slate-400 font-bold">{idx + 1}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">
                      {en.student?.name || "Student"}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {en.student?.email || "-"}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-sky-700">
                      {en.course?.title || "Course"}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">
                      {new Date(en.enrolledAt || en.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase">
                        {en.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacultyStudentsPage;
