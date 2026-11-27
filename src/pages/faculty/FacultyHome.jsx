import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { courseApi } from "../../api/courseApi";
import { useAuth } from "../../context/AuthContext";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import EditCourseModal from "../../components/course/EditCourseModal";
import {
  BookOpen,
  PlusCircle,
  Video,
  Users,
  CheckCircle,
  Layers,
  ArrowRight,
  HelpCircle,
  Edit,
} from "lucide-react";

export const FacultyHome = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [courseToEdit, setCourseToEdit] = useState(null);

  const fetchMyCourses = async () => {
    try {
      setLoading(true);
      const data = await courseApi.getManageCourses();
      if (data.success) {
        setCourses(data.courses || []);
      }
    } catch (err) {
      console.error("Failed to load faculty courses", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyCourses();
  }, []);

  return (
    <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Welcome {user?.name || "Faculty"}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Faculty Teaching & Course Studio
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/facultyHome/addCourse"
            className="bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition shadow-sm"
          >
            <PlusCircle className="w-4 h-4" /> Add Course
          </Link>
          <Link
            to="/facultyHome/lessons"
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition"
          >
            <Video className="w-4 h-4" /> Manage Lessons
          </Link>
        </div>
      </div>

      {/* Courses List */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-800">My Teaching Courses</h2>

        {loading ? (
          <LoadingSpinner text="Fetching your courses..." />
        ) : courses.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-bold text-slate-700 text-base">You haven't created any courses yet</h3>
            <p className="text-xs text-slate-400 mt-1">
              Start by creating your first course and adding learning modules!
            </p>
            <Link
              to="/facultyHome/addCourse"
              className="mt-4 inline-block bg-sky-600 text-white text-xs font-semibold px-4 py-2 rounded-xl"
            >
              Create Course
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course._id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between p-5 space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-sky-50 text-sky-700 px-2 py-0.5 rounded">
                      {course.category?.name || "Curriculum"}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${course.status === "published"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                        }`}
                    >
                      {course.status}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-slate-800 line-clamp-1">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <Link
                    to={`/facultyHome/lessons?courseId=${course._id}`}
                    className="text-sky-600 font-semibold hover:underline flex items-center gap-1"
                  >
                    Manage Lessons <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setCourseToEdit(course);
                        setEditModalOpen(true);
                      }}
                      className="text-amber-600 font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                      title="Edit Course Details"
                    >
                      <Edit className="w-3.5 h-3.5" /> Edit
                    </button>

                    <Link
                      to={`/facultyHome/quizBuilder?courseId=${course._id}`}
                      className="text-purple-600 font-semibold hover:underline flex items-center gap-1"
                    >
                      <HelpCircle className="w-3.5 h-3.5" /> Quizzes
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Course Modal */}
      <EditCourseModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        course={courseToEdit}
        onCourseUpdated={fetchMyCourses}
      />
    </div>
  );
};

export default FacultyHome;
