import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { courseApi } from "../../api/courseApi";
import { lessonApi } from "../../api/lessonApi";
import { enrollmentApi } from "../../api/enrollmentApi";
import { reviewApi } from "../../api/reviewApi";
import { useAuth } from "../../context/AuthContext";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import AlertMessage from "../../components/common/AlertMessage";
import StarRating from "../../components/common/StarRating";
import ReviewModal from "../../components/course/ReviewModal";
import {
  BookOpen,
  PlayCircle,
  FileText,
  Clock,
  Award,
  CheckCircle2,
  Users,
  ShieldCheck,
  Star,
  MessageSquare,
  ArrowRight,
} from "lucide-react";

export const CourseDetailPage = () => {
  const { id } = useParams();
  const { user, isStudent } = useAuth();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [reviewsData, setReviewsData] = useState({ reviews: [], averageRating: 0 });
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [alert, setAlert] = useState(null);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  const fetchCourseData = async () => {
    try {
      setLoading(true);
      const [courseRes, reviewRes] = await Promise.all([
        courseApi.getCourseById(id),
        reviewApi.getCourseReviews(id).catch(() => ({ success: true, reviews: [], averageRating: 0 })),
      ]);

      if (courseRes.success) {
        setCourse(courseRes.course);
      }
      if (reviewRes.success) {
        setReviewsData({
          reviews: reviewRes.reviews || [],
          averageRating: reviewRes.averageRating || 0,
        });
      }

      // Check lessons if logged in
      if (user) {
        try {
          const lessonRes = await lessonApi.getLessonsByCourse(id);
          if (lessonRes.success) {
            setLessons(lessonRes.lessons || []);
          }
        } catch (e) {
          // might not be enrolled yet
        }

        if (isStudent) {
          try {
            const enrollRes = await enrollmentApi.checkEnrollment(id);
            if (enrollRes.success && enrollRes.enrolled) {
              setIsEnrolled(true);
            }
          } catch (e) { }
        }
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Failed to load course details",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourseData();
  }, [id, user]);

  const handleEnroll = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (!isStudent) {
      setAlert({
        type: "warning",
        message: "Only learners/students can enroll in courses.",
      });
      return;
    }

    try {
      setEnrolling(true);
      const data = await enrollmentApi.enrollCourse(id);
      if (data.success) {
        setIsEnrolled(true);
        setAlert({
          type: "success",
          message: "Enrolled successfully! You can now start learning.",
        });
        fetchCourseData();
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Enrollment request failed",
      });
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen text="Loading course details..." />;
  if (!course) {
    return (
      <div className="max-w-8xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-slate-800">Course not found</h2>
        <Link to="/courses" className="text-sky-600 font-semibold mt-2 inline-block">
          ← Back to all courses
        </Link>
      </div>
    );
  }

  const defaultThumbnail =
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80";
  const thumbnailSrc = course.thumbnail
    ? course.thumbnail.startsWith("http")
      ? course.thumbnail
      : `http://localhost:5000/uploads/courses/${course.thumbnail}`
    : defaultThumbnail;

  return (
    <div className="space-y-10 pb-16">
      {/* Course Hero Banner */}
      <section className="bg-gradient-to-r from-sky-950 via-slate-900 to-sky-900 text-white py-12 border-b border-slate-800">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="bg-sky-500/20 text-sky-300 border border-sky-400/30 px-3 py-1 rounded-full font-semibold uppercase">
                  {course.category?.name || "General"}
                </span>
                <span className="bg-white/10 text-slate-300 px-3 py-1 rounded-full font-semibold uppercase">
                  Level: {course.level || "Beginner"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {course.title}
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed line-clamp-3">
                {course.description}
              </p>

              {/* Rating and Instructor */}
              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <StarRating rating={reviewsData.averageRating} size="sm" />
                  <span className="font-bold text-amber-400">
                    {reviewsData.averageRating > 0 ? reviewsData.averageRating : "New"}
                  </span>
                  <span className="text-slate-400">
                    ({reviewsData.reviews.length} feedback)
                  </span>
                </div>

                <div className="flex items-center gap-2 text-slate-300">
                  <span>Instructor:</span>
                  <span className="font-semibold text-white">
                    {course.createdBy?.name || "Faculty"}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Card */}
            <div className="bg-white text-slate-800 p-6 rounded-2xl shadow-2xl border border-slate-200 space-y-5">
              <div className="aspect-video rounded-xl overflow-hidden bg-slate-100">
                <img
                  src={thumbnailSrc}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {alert && <AlertMessage type={alert.type} message={alert.message} />}

              {isEnrolled ? (
                <div className="space-y-3">
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl flex items-center gap-2 text-xs font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    You are actively enrolled in this course!
                  </div>
                  <Link
                    to={`/studentHome/learning/${course._id}`}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-center block transition shadow-md"
                  >
                    Go to Class / View Lessons
                  </Link>
                </div>
              ) : (
                <button
                  onClick={handleEnroll}
                  disabled={enrolling}
                  className="w-full bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-bold py-3 px-4 rounded-xl text-center block transition shadow-md text-sm"
                >
                  {enrolling ? "Enrolling..." : "Enroll / Request Course Access"}
                </button>
              )}

              {isStudent && (
                <button
                  onClick={() => setReviewModalOpen(true)}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
                >
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  Leave Feedback & Rating
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content & Curriculum */}
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* What you'll learn */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-slate-800">What You'll Learn</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-600">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-600 mt-0.5 flex-shrink-0" />
                <span>Industry-ready practical development concepts</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-600 mt-0.5 flex-shrink-0" />
                <span>End-to-end hands-on project workflows</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-600 mt-0.5 flex-shrink-0" />
                <span>Modern best practices, security, and architectures</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-600 mt-0.5 flex-shrink-0" />
                <span>Interactive quizzes and certification verification</span>
              </div>
            </div>
          </div>

          {/* Curriculum / Lessons */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">Course Curriculum</h2>
              <span className="text-xs font-semibold text-slate-500">
                {lessons.length} Chapters / Lessons
              </span>
            </div>

            {lessons.length === 0 ? (
              <div className="p-6 text-center text-slate-400 text-sm">
                Chapters and resources will be accessible upon enrolling or faculty publishing!
              </div>
            ) : (
              <div className="space-y-3">
                {lessons.map((lesson, idx) => (
                  <div
                    key={lesson._id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-4 hover:bg-sky-50/50 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 font-bold flex items-center justify-center text-xs">
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800 text-sm">
                          {lesson.title}
                        </h4>
                        <p className="text-xs text-slate-400 line-clamp-1">
                          {lesson.description || "Video session with supplementary resources"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      {lesson.duration > 0 && <span>{lesson.duration} mins</span>}
                      {lesson.video && (
                        <span className="bg-sky-100 text-sky-700 px-2 py-0.5 rounded text-[11px] font-semibold">
                          Video
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Student Reviews Section */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-slate-800">Student Reviews & Feedback</h2>
            {reviewsData.reviews.length === 0 ? (
              <p className="text-sm text-slate-400">No student reviews yet. Be the first to review!</p>
            ) : (
              <div className="space-y-3">
                {reviewsData.reviews.map((rev) => (
                  <div key={rev._id} className="p-4 rounded-xl border border-slate-100 bg-slate-50 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-sky-200 text-sky-800 font-bold flex items-center justify-center text-xs">
                          {rev.student?.name?.charAt(0) || "S"}
                        </div>
                        <span className="font-semibold text-sm text-slate-800">
                          {rev.student?.name || "Learner"}
                        </span>
                      </div>
                      <StarRating rating={rev.rating} size="sm" />
                    </div>
                    {rev.comment && <p className="text-xs text-slate-600">{rev.comment}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-base">Course Includes</h3>
            <ul className="space-y-3 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <PlayCircle className="w-4 h-4 text-sky-600" />
                <span>On-demand video recordings</span>
              </li>
              <li className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-sky-600" />
                <span>Downloadable resources & code materials</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-sky-600" />
                <span>Group chat with faculty & students</span>
              </li>
              <li className="flex items-center gap-2">
                <Award className="w-4 h-4 text-sky-600" />
                <span>Course certificate upon completion</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      <ReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        courseId={course._id}
        courseTitle={course.title}
        onReviewSubmitted={fetchCourseData}
      />
    </div>
  );
};

export default CourseDetailPage;
