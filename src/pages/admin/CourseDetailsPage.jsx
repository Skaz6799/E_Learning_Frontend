import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { adminApi } from "../../api/adminApi";
import { courseApi } from "../../api/courseApi";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import AlertMessage from "../../components/common/AlertMessage";
import EditCourseModal from "../../components/course/EditCourseModal";
import {
  BookOpen,
  Trash2,
  Edit,
  Eye,
  CheckCircle,
  XCircle,
  Plus,
  Search,
  Video,
} from "lucide-react";

export const CourseDetailsPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);
  const [search, setSearch] = useState("");
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [courseToEdit, setCourseToEdit] = useState(null);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const data = await adminApi.getAllCoursesAdmin({ limit: 50 });
      if (data.success) {
        setCourses(data.courses || []);
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Failed to load courses",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === "published" ? "draft" : "published";
    try {
      const res = await courseApi.updateCourseStatus(id, newStatus);
      if (res.success) {
        setAlert({
          type: "success",
          message: `Course status changed to '${newStatus}'`,
        });
        fetchCourses();
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Failed to update status",
      });
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete the course "${title}"?`)) {
      return;
    }
    try {
      const res = await courseApi.deleteCourse(id);
      if (res.success) {
        setAlert({ type: "success", message: `Course "${title}" deleted.` });
        fetchCourses();
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Failed to delete course",
      });
    }
  };

  const filteredCourses = courses.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Course Management Details
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            View, inspect, toggle publish status, or remove courses
          </p>
        </div>

        <div className="flex items-center gap-3 self-start">
          <Link
            to="/adminHome/lessons"
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition shadow-xs"
          >
            <Video className="w-4 h-4 text-sky-600" /> Manage Lessons
          </Link>
          <Link
            to="/adminHome/addCourse"
            className="bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition shadow-sm"
          >
            <Plus className="w-4 h-4" /> Add New Course
          </Link>
        </div>
      </div>

      {alert && <AlertMessage type={alert.type} message={alert.message} />}

      {/* Search Input */}
      <div className="max-w-md relative">
        <input
          type="text"
          placeholder="Filter courses by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
      </div>

      {/* Courses Table */}
      {loading ? (
        <LoadingSpinner text="Fetching courses..." />
      ) : filteredCourses.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-slate-200">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-slate-600 font-semibold text-sm">No courses found</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 uppercase text-slate-500 tracking-wider font-semibold">
                <tr>
                  <th className="py-3.5 px-4">Sr No</th>
                  <th className="py-3.5 px-4">Course Name</th>
                  <th className="py-3.5 px-4">Instructor</th>
                  <th className="py-3.5 px-4">Level</th>
                  <th className="py-3.5 px-4">Chapters</th>
                  <th className="py-3.5 px-4">Enrollments</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {filteredCourses.map((c, idx) => (
                  <tr key={c._id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3.5 px-4 text-slate-400 font-bold">{idx + 1}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">
                      <Link to={`/courses/${c._id}`} className="hover:text-sky-600">
                        {c.title}
                      </Link>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {c.createdBy?.name || "Admin"}
                    </td>
                    <td className="py-3.5 px-4 uppercase text-[11px] font-semibold text-slate-500">
                      {c.level || "Beginner"}
                    </td>
                    <td className="py-3.5 px-4">{c.lessonCount ?? "-"}</td>
                    <td className="py-3.5 px-4">{c.enrollmentCount ?? "-"}</td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => handleToggleStatus(c._id, c.status)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase transition ${c.status === "published"
                            ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                            : "bg-amber-100 text-amber-800 hover:bg-amber-200"
                          }`}
                      >
                        {c.status}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/adminHome/lessons?courseId=${c._id}`}
                          title="Manage & Add Lessons for this Course"
                          className="p-1.5 hover:bg-emerald-50 text-emerald-600 rounded-lg transition"
                        >
                          <Video className="w-4 h-4" />
                        </Link>
                        <Link
                          to={`/courses/${c._id}`}
                          title="View Course Page"
                          className="p-1.5 hover:bg-sky-50 text-sky-600 rounded-lg transition"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => {
                            setCourseToEdit(c);
                            setEditModalOpen(true);
                          }}
                          title="Edit Course Details"
                          className="p-1.5 hover:bg-amber-50 text-amber-600 rounded-lg transition cursor-pointer"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(c._id, c.title)}
                          title="Delete Course"
                          className="p-1.5 hover:bg-rose-50 text-rose-600 rounded-lg transition cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Edit Course Modal */}
      <EditCourseModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        course={courseToEdit}
        onCourseUpdated={fetchCourses}
      />
    </div>
  );
};

export default CourseDetailsPage;
