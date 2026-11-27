import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { enrollmentApi } from "../../api/enrollmentApi";
import { useAuth } from "../../context/AuthContext";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import AlertMessage from "../../components/common/AlertMessage";
import { BookOpen, CheckCircle, Clock, ArrowRight } from "lucide-react";

export const ViewRequestPage = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        setLoading(true);
        const res = await enrollmentApi.getMyEnrollments();
        if (res.success) {
          setEnrollments(res.enrollments || []);
        }
      } catch (err) {
        setAlert({
          type: "error",
          message: err.response?.data?.message || "Failed to load requests",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchEnrollments();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-800">
          Course Access Requests
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Track the status of all your requested course enrollments
        </p>
      </div>

      {alert && <AlertMessage type={alert.type} message={alert.message} />}

      {loading ? (
        <LoadingSpinner text="Fetching enrollment requests..." />
      ) : enrollments.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-slate-200">
          <Clock className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-slate-600 font-semibold text-sm">No course requests found</p>
          <Link
            to="/studentHome/viewCourseByStudent"
            className="mt-3 inline-block bg-sky-600 text-white text-xs font-semibold px-4 py-2 rounded-xl"
          >
            Request a Course
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                <tr>
                  <th className="py-3.5 px-6">Sr No</th>
                  <th className="py-3.5 px-6">Course Name</th>
                  <th className="py-3.5 px-6">Requested Date</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {enrollments.map((en, idx) => (
                  <tr key={en._id} className="hover:bg-slate-50 transition">
                    <td className="py-4 px-6 text-slate-500 font-medium">{idx + 1}</td>
                    <td className="py-4 px-6 font-semibold text-slate-800">
                      {en.course?.title || "Course"}
                    </td>
                    <td className="py-4 px-6 text-slate-500 text-xs">
                      {new Date(en.enrolledAt || en.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase bg-emerald-100 text-emerald-800">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                        {en.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      {en.course && (
                        <Link
                          to={`/studentHome/learning/${en.course._id || en.course}`}
                          className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg inline-flex items-center gap-1 transition"
                        >
                          Access <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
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

export default ViewRequestPage;
