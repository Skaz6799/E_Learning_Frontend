import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { courseApi } from "../../api/courseApi";
import { enrollmentApi } from "../../api/enrollmentApi";
import { useAuth } from "../../context/AuthContext";
import CourseCard from "../../components/course/CourseCard";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import AlertMessage from "../../components/common/AlertMessage";
import {
  Search,
  Filter,
  BookOpen,
  CheckCircle,
  LayoutGrid,
  List,
  Sparkles,
} from "lucide-react";

export const RequestCoursePage = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [requestingId, setRequestingId] = useState(null);
  const [alert, setAlert] = useState(null);

  // Search & Filter controls matching Courses page
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");
  const [viewMode, setViewMode] = useState("grid"); // 'grid' (Courses page look) or 'table'

  const fetchCategories = async () => {
    try {
      const catRes = await courseApi.getCategories();
      if (catRes.success) {
        setCategories(catRes.categories || []);
      }
    } catch (e) {
      console.error("Failed to load categories", e);
    }
  };

  const fetchCoursesAndEnrollments = async () => {
    try {
      setLoading(true);
      const params = {};
      if (search) params.search = search;
      if (selectedCategory) params.category = selectedCategory;
      if (selectedLevel) params.level = selectedLevel;

      const [coursesRes, myEnrollmentsRes] = await Promise.all([
        courseApi.getAllCourses(params),
        enrollmentApi.getMyEnrollments().catch(() => ({ enrollments: [] })),
      ]);

      if (coursesRes.success) {
        setCourses(coursesRes.courses || []);
      }

      if (myEnrollmentsRes.success) {
        const ids = new Set(
          (myEnrollmentsRes.enrollments || []).map((e) =>
            typeof e.course === "object" ? e.course?._id : e.course
          )
        );
        setEnrolledCourseIds(ids);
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
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchCoursesAndEnrollments();
  }, [selectedCategory, selectedLevel]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchCoursesAndEnrollments();
  };

  const handleRequestCourse = async (courseId, courseTitle) => {
    setAlert(null);
    try {
      setRequestingId(courseId);
      const res = await enrollmentApi.enrollCourse(courseId);
      if (res.success) {
        setAlert({
          type: "success",
          message: `Successfully requested access to "${courseTitle}"! You can now start learning.`,
        });
        setEnrolledCourseIds((prev) => new Set([...prev, courseId]));
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Course request failed",
      });
    } finally {
      setRequestingId(null);
    }
  };

  return (
    <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Welcome {user?.name || "Student"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Browse curriculum modules, explore syllabus details, and request immediate access
          </p>
        </div>

        {/* View Switcher: Grid vs Table */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${viewMode === "grid"
                ? "bg-white text-sky-700 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
              }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            Grid View
          </button>
          <button
            type="button"
            onClick={() => setViewMode("table")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${viewMode === "table"
                ? "bg-white text-sky-700 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
              }`}
          >
            <List className="w-3.5 h-3.5" />
            Table View
          </button>
        </div>
      </div>

      {alert && <AlertMessage type={alert.type} message={alert.message} />}

      {/* Filter and Search Bar (Styled exactly like Courses Page) */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center gap-4">
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="relative flex-1 w-full">
          <input
            type="text"
            placeholder="Search by course title or keyword..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </form>

        {/* Category filter */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full md:w-48 px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-700 font-medium"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>

          {/* Level filter */}
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="w-full md:w-36 px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-700 font-medium"
          >
            <option value="">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>

          <button
            onClick={fetchCoursesAndEnrollments}
            className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition cursor-pointer"
          >
            Filter
          </button>
        </div>
      </div>

      {/* Courses Display */}
      {loading ? (
        <LoadingSpinner text="Loading courses..." />
      ) : courses.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
          <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-slate-700 font-bold text-lg">No matching courses found</h3>
          <p className="text-slate-400 text-sm mt-1">
            Try adjusting your search criteria or clearing filters.
          </p>
        </div>
      ) : viewMode === "grid" ? (
        /* Grid View: Matches the Courses Page with thumbnails, badges, and Request for Course button */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => {
            const isEnrolled = enrolledCourseIds.has(course._id);

            return (
              <CourseCard
                key={course._id}
                course={course}
                isEnrolled={isEnrolled}
                onEnroll={handleRequestCourse}
                enrollButtonText="Request for Course"
                enrolling={requestingId === course._id}
              />
            );
          })}
        </div>
      ) : (
        /* Table View: Traditional Slide 13 Table */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                <tr>
                  <th className="py-3.5 px-6 w-24">SrNo</th>
                  <th className="py-3.5 px-6">CourseName</th>
                  <th className="py-3.5 px-6">Category</th>
                  <th className="py-3.5 px-6">Level</th>
                  <th className="py-3.5 px-6 text-right">Request</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {courses.map((course, idx) => {
                  const isEnrolled = enrolledCourseIds.has(course._id);

                  return (
                    <tr key={course._id} className="hover:bg-slate-50 transition">
                      <td className="py-4 px-6 text-slate-500 font-medium">{idx + 1}</td>
                      <td className="py-4 px-6 font-semibold text-slate-800">
                        <Link to={`/courses/${course._id}`} className="hover:text-sky-600">
                          {course.title}
                        </Link>
                      </td>
                      <td className="py-4 px-6">
                        <span className="bg-sky-50 text-sky-700 font-bold text-xs px-2.5 py-1 rounded-md">
                          {course.category?.name || "General"}
                        </span>
                      </td>
                      <td className="py-4 px-6 uppercase text-xs font-semibold text-slate-500">
                        {course.level || "Beginner"}
                      </td>
                      <td className="py-4 px-6 text-right">
                        {isEnrolled ? (
                          <Link
                            to={`/studentHome/learning/${course._id}`}
                            className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold text-xs bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 transition"
                          >
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                            Already Enrolled
                          </Link>
                        ) : (
                          <button
                            onClick={() => handleRequestCourse(course._id, course.title)}
                            disabled={requestingId === course._id}
                            className="bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-semibold text-xs px-4 py-2 rounded-xl transition cursor-pointer shadow-xs"
                          >
                            {requestingId === course._id ? "Requesting..." : "Request for Course"}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default RequestCoursePage;
