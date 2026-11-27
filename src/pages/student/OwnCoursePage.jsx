import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { enrollmentApi } from "../../api/enrollmentApi";
import { useAuth } from "../../context/AuthContext";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import AlertMessage from "../../components/common/AlertMessage";
import ReviewModal from "../../components/course/ReviewModal";
import {
  BookOpen,
  PlayCircle,
  Award,
  CheckCircle2,
  Clock,
  ArrowRight,
  Star,
  Layers,
} from "lucide-react";

export const OwnCoursePage = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);

  // Review modal state
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [selectedCourseForReview, setSelectedCourseForReview] = useState(null);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await enrollmentApi.getStudentDashboard();
      if (res.success) {
        setDashboardData(res);
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Failed to load enrolled courses",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleOpenReview = (course) => {
    setSelectedCourseForReview(course);
    setReviewModalOpen(true);
  };

  return (
    <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-bold text-slate-800">
          My Enrolled Courses & Progress
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Access course materials, continue where you left off, and complete assessments
        </p>
      </div>

      {alert && <AlertMessage type={alert.type} message={alert.message} />}

      {/* Progress Stats Summary */}
      {dashboardData?.statistics && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
            <span className="text-[11px] font-bold uppercase text-slate-400">Enrolled Courses</span>
            <div className="text-2xl font-bold text-slate-800">
              {dashboardData.statistics.totalEnrolledCourses}
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
            <span className="text-[11px] font-bold uppercase text-slate-400">Completed Courses</span>
            <div className="text-2xl font-bold text-emerald-600">
              {dashboardData.statistics.completedCourses}
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
            <span className="text-[11px] font-bold uppercase text-slate-400">Lessons Finished</span>
            <div className="text-2xl font-bold text-sky-600">
              {dashboardData.statistics.completedLessons} / {dashboardData.statistics.totalLessons}
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1">
            <span className="text-[11px] font-bold uppercase text-slate-400">Overall Progress</span>
            <div className="text-2xl font-bold text-amber-500">
              {dashboardData.statistics.overallProgress}%
            </div>
          </div>
        </div>
      )}

      {/* Course Cards List */}
      {loading ? (
        <LoadingSpinner text="Loading enrolled courses..." />
      ) : !dashboardData || dashboardData.enrolledCourses?.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 space-y-3">
          <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-700 text-lg">You are not enrolled in any courses yet</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Browse our technical catalog and request access to start learning!
          </p>
          <Link
            to="/studentHome/viewCourseByStudent"
            className="inline-block bg-sky-600 text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-sm"
          >
            Request a Course
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dashboardData.enrolledCourses.map((item) => {
            const course = item.course;
            const defaultThumbnail =
              "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60";
            const thumbnailSrc = course.thumbnail
              ? course.thumbnail.startsWith("http")
                ? course.thumbnail
                : `http://localhost:5000/uploads/courses/${course.thumbnail}`
              : defaultThumbnail;

            return (
              <div
                key={item.enrollmentId}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-video relative overflow-hidden bg-slate-100">
                    <img
                      src={thumbnailSrc}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                      {course.level || "Beginner"}
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <h3 className="font-bold text-base text-slate-800 line-clamp-1">
                      {course.title}
                    </h3>

                    {/* Progress Bar */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>Progress</span>
                        <span className="font-bold text-sky-700">{item.progressPercentage}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-sky-500 to-emerald-500 rounded-full transition-all duration-500"
                          style={{ width: `${item.progressPercentage}%` }}
                        />
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {item.completedLessons} of {item.totalLessons} lessons completed
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-slate-100 flex items-center justify-between gap-2 mt-2">
                  <button
                    onClick={() => handleOpenReview(course)}
                    className="text-amber-600 hover:text-amber-700 font-semibold text-xs flex items-center gap-1 p-1.5"
                    title="Provide Feedback"
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    Review
                  </button>

                  <Link
                    to={`/studentHome/learning/${course._id}`}
                    className="bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 transition shadow-sm"
                  >
                    Continue <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Review Modal */}
      {selectedCourseForReview && (
        <ReviewModal
          isOpen={reviewModalOpen}
          onClose={() => setReviewModalOpen(false)}
          courseId={selectedCourseForReview._id}
          courseTitle={selectedCourseForReview.title}
          onReviewSubmitted={fetchDashboard}
        />
      )}
    </div>
  );
};

export default OwnCoursePage;
