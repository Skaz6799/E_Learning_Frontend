import React, { useState, useEffect } from "react";
import { adminApi } from "../../api/adminApi";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import AlertMessage from "../../components/common/AlertMessage";
import { Users, UserCheck, Shield, Trash2, Mail, CheckCircle, XCircle } from "lucide-react";

export const FacultyDetailsPage = () => {
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);

  const fetchFaculties = async () => {
    try {
      setLoading(true);
      const data = await adminApi.getAllUsers({ role: "instructor", limit: 50 });
      if (data.success) {
        setFaculties(data.users || []);
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Failed to load faculty details",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaculties();
  }, []);

  const handleToggleStatus = async (user) => {
    try {
      const res = await adminApi.updateUserStatus(user._id, !user.isActive);
      if (res.success) {
        setAlert({
          type: "success",
          message: `Faculty ${user.name} is now ${!user.isActive ? "Active" : "Inactive"}.`,
        });
        fetchFaculties();
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Failed to update status",
      });
    }
  };

  return (
    <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-bold text-slate-800">Faculty Details</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          View all registered instructors and faculty members
        </p>
      </div>

      {alert && <AlertMessage type={alert.type} message={alert.message} />}

      {loading ? (
        <LoadingSpinner text="Fetching faculty records..." />
      ) : faculties.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-slate-200">
          <Users className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-slate-600 font-semibold text-sm">No faculty accounts found</p>
          <p className="text-xs text-slate-400 mt-1">
            New instructors can register with Faculty role on the registration page.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 uppercase text-slate-500 tracking-wider font-semibold">
                <tr>
                  <th className="py-3.5 px-4">Sr No</th>
                  <th className="py-3.5 px-4">Faculty Name</th>
                  <th className="py-3.5 px-4">Email</th>
                  <th className="py-3.5 px-4">Role</th>
                  <th className="py-3.5 px-4">Joined Date</th>
                  <th className="py-3.5 px-4">Account Status</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {faculties.map((fac, idx) => (
                  <tr key={fac._id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3.5 px-4 text-slate-400 font-bold">{idx + 1}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-800 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center text-xs">
                        {fac.name.charAt(0)}
                      </div>
                      <span>{fac.name}</span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{fac.email}</td>
                    <td className="py-3.5 px-4">
                      <span className="bg-sky-50 text-sky-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                        {fac.role}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">
                      {new Date(fac.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${fac.isActive
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-rose-100 text-rose-800"
                          }`}
                      >
                        {fac.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleToggleStatus(fac)}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-lg transition ${fac.isActive
                            ? "bg-rose-50 text-rose-700 hover:bg-rose-100"
                            : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                          }`}
                      >
                        {fac.isActive ? "Deactivate" : "Activate"}
                      </button>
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

export default FacultyDetailsPage;
