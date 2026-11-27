import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { courseApi } from "../../api/courseApi";
import { lessonApi } from "../../api/lessonApi";
import { quizApi } from "../../api/quizApi";
import { API_BASE_URL } from "../../api/axiosClient";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import AlertMessage from "../../components/common/AlertMessage";
import GroupChatModal from "../../components/chat/GroupChatModal";
import ReviewModal from "../../components/course/ReviewModal";
import {
  BookOpen,
  PlayCircle,
  FileText,
  CheckCircle2,
  Check,
  Download,
  HelpCircle,
  MessageSquare,
  ArrowLeft,
  Star,
  Award,
  AlertCircle,
} from "lucide-react";

export const CourseLearningPage = () => {
  const { courseId } = useParams();

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [progress, setProgress] = useState(null);
  const [quizzes, setQuizzes] = useState([]);
  const [activeQuiz, setActiveQuiz] = useState(null);

  // Quiz taker state
  const [currentAttempt, setCurrentAttempt] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);
  const [submittingQuiz, setSubmittingQuiz] = useState(false);

  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);
  const [videoError, setVideoError] = useState(false);

  // Chat and Review modals
  const [chatOpen, setChatOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);

  const getFileUrl = (filePath) => {
    if (!filePath) return "";
    if (filePath.startsWith("http://") || filePath.startsWith("https://")) {
      return filePath;
    }
    const serverUrl = API_BASE_URL.replace(/\/api\/?$/, "") || "http://localhost:5000";
    return `${serverUrl}${filePath.startsWith("/") ? "" : "/"}${filePath}`;
  };

  const fetchClassroomData = async () => {
    try {
      setLoading(true);
      const [courseRes, lessonsRes, progressRes] = await Promise.all([
        courseApi.getCourseById(courseId),
        lessonApi.getLessonsByCourse(courseId),
        lessonApi.getCourseProgress(courseId).catch(() => ({ progress: null })),
      ]);

      if (courseRes.success) setCourse(courseRes.course);
      if (lessonsRes.success && lessonsRes.lessons) {
        setLessons(lessonsRes.lessons);
        if (lessonsRes.lessons.length > 0) {
          setCurrentLesson(lessonsRes.lessons[0]);
        }
      }
      if (progressRes.success) setProgress(progressRes.progress);
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Failed to load classroom",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClassroomData();
  }, [courseId]);

  // Load quizzes for the course
  useEffect(() => {
    const fetchCourseQuizzes = async () => {
      if (!courseId) return;
      try {
        const qRes = await quizApi.getQuizzesByCourse(courseId);
        if (qRes.success && qRes.quizzes && qRes.quizzes.length > 0) {
          setQuizzes(qRes.quizzes);
          return;
        }
      } catch (e) {
        console.error("Course quizzes fetch error:", e);
      }

      // Fallback: if course has no direct quizzes, try fetching lesson quizzes for backward compatibility
      if (currentLesson?._id) {
        try {
          const lRes = await quizApi.getQuizzesByLesson(currentLesson._id);
          if (lRes.success && lRes.quizzes && lRes.quizzes.length > 0) {
            setQuizzes(lRes.quizzes);
          }
        } catch (_) {}
      }
    };
    fetchCourseQuizzes();
  }, [courseId, currentLesson?._id]);

  useEffect(() => {
    setVideoError(false);
  }, [currentLesson]);

  const handleMarkCompleted = async () => {
    if (!currentLesson) return;
    try {
      const res = await lessonApi.markLessonCompleted(currentLesson._id);
      if (res.success) {
        setAlert({ type: "success", message: "Chapter marked as completed! Progress updated." });
        // Refresh progress
        const progRes = await lessonApi.getCourseProgress(courseId);
        if (progRes.success) setProgress(progRes.progress);
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Could not mark lesson complete",
      });
    }
  };

  // Start quiz attempt
  const handleStartQuiz = async (quiz) => {
    try {
      const res = await quizApi.startAttempt(quiz._id);
      if (res.success) {
        setActiveQuiz(quiz);
        setCurrentAttempt(res.attempt);
        setQuizAnswers({});
        setQuizResult(null);
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Failed to start quiz attempt",
      });
    }
  };

  // Submit quiz attempt
  const handleSubmitQuiz = async () => {
    if (!activeQuiz || !currentAttempt) return;

    // Build answers payload: [{ questionId, selectedOption }]
    const answersPayload = activeQuiz.questions.map((q) => ({
      questionId: q._id,
      selectedOption: quizAnswers[q._id] !== undefined ? quizAnswers[q._id] : 0,
    }));

    try {
      setSubmittingQuiz(true);
      const res = await quizApi.submitAttempt(
        activeQuiz._id,
        currentAttempt._id,
        answersPayload
      );
      if (res.success) {
        setQuizResult(res.result);
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Failed to submit quiz",
      });
    } finally {
      setSubmittingQuiz(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen text="Entering classroom..." />;
  if (!course) {
    return (
      <div className="max-w-8xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold">Course not found</h2>
        <Link to="/studentHome/ownCourse" className="text-sky-600 font-semibold mt-2 inline-block">
          ← Back to My Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Classroom Top Bar */}
      <header className="bg-slate-900 text-white px-4 sm:px-6 py-3.5 flex items-center justify-between shadow-md sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <Link
            to="/studentHome/ownCourse"
            className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition flex items-center gap-1 text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </Link>
          <div className="h-4 w-px bg-slate-700 hidden sm:block" />
          <h1 className="font-bold text-sm sm:text-base text-white truncate max-w-xs sm:max-w-md">
            {course.title}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {progress && (
            <div className="hidden md:flex items-center gap-2 text-xs text-slate-300 bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700">
              <span>Progress:</span>
              <span className="font-bold text-emerald-400">{progress.progressPercentage}%</span>
            </div>
          )}

          <button
            onClick={() => setChatOpen(true)}
            className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Course Group Chat</span>
          </button>

          <button
            onClick={() => setReviewOpen(true)}
            className="bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition border border-slate-700"
          >
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span className="hidden sm:inline">Feedback</span>
          </button>
        </div>
      </header>

      {/* Classroom Workspace: Main Video / Lesson + Sidebar */}
      <div className="flex-1 max-w-8xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Main Content (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {alert && <AlertMessage type={alert.type} message={alert.message} />}

          {/* Video / Content Display */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            {currentLesson?.video ? (
              <div>
                <div className="aspect-video bg-black flex items-center justify-center">
                  <video
                    key={currentLesson._id || currentLesson.video}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full"
                    src={getFileUrl(currentLesson.video)}
                    onError={() => setVideoError(true)}
                  >
                    <source src={getFileUrl(currentLesson.video)} type="video/mp4" />
                    Your browser does not support HTML5 video.
                  </video>
                </div>
                {videoError && (
                  <div className="p-4 bg-amber-50 border-t border-amber-200 text-amber-900 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-slate-800">
                          Video failed to load from: <span className="font-mono text-slate-600">{getFileUrl(currentLesson.video)}</span>
                        </p>
                        <p className="text-slate-600 mt-0.5">
                          If you recently updated the backend code, please restart your backend server with <code className="bg-amber-100 px-1 py-0.5 rounded font-bold">npm start</code> in <code className="bg-amber-100 px-1 py-0.5 rounded font-bold">E_Learning_Backend</code> and refresh this page.
                        </p>
                      </div>
                    </div>
                    <a
                      href={getFileUrl(currentLesson.video)}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap self-start sm:self-auto transition"
                    >
                      Open Video in New Tab
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <div className="aspect-video bg-gradient-to-br from-slate-900 to-sky-950 text-white flex flex-col items-center justify-center p-8 text-center space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
                  <PlayCircle className="w-8 h-8 text-amber-400" />
                </div>
                <h3 className="font-bold text-lg text-white">
                  {currentLesson?.title || "Lesson Overview"}
                </h3>
                <p className="text-xs text-sky-200 max-w-md">
                  {currentLesson?.description || "Read through the lecture notes, examine downloadable resources, and take the chapter quiz."}
                </p>
              </div>
            )}

            {/* Lesson Info & Completion Button */}
            <div className="p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">
                    {currentLesson?.title || "Course Introduction"}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Duration: {currentLesson?.duration || 15} minutes
                  </p>
                </div>

                <button
                  onClick={handleMarkCompleted}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition self-start shadow-sm"
                >
                  <Check className="w-4 h-4" />
                  Mark Lesson Completed
                </button>
              </div>

              {currentLesson?.description && (
                <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                  {currentLesson.description}
                </div>
              )}

              {/* Resources & Files */}
              {currentLesson?.resources && currentLesson.resources.length > 0 && (
                <div className="pt-2">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Downloadable Resources & Files:
                  </h4>
                  <div className="space-y-2">
                    {currentLesson.resources.map((res, i) => (
                      <a
                        key={i}
                        href={getFileUrl(res.file)}
                        download
                        target="_blank"
                        rel="noreferrer"
                        className="bg-slate-50 hover:bg-sky-50 border border-slate-200 p-2.5 rounded-xl flex items-center justify-between text-xs font-medium text-slate-700 transition"
                      >
                        <span className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-sky-600" />
                          {res.name}
                        </span>
                        <Download className="w-3.5 h-3.5 text-slate-400" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Course Assessment Quizzes */}
          {quizzes.length > 0 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-bold text-base text-slate-800 flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-sky-600" />
                    Course Assessment & Certification Quiz
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Comprehensive assessment covering all modules and concepts in {course?.title || "this course"}.
                  </p>
                </div>
                <span className="self-start sm:self-auto text-[11px] font-bold uppercase tracking-wider bg-sky-50 text-sky-700 px-2.5 py-1 rounded-md border border-sky-100">
                  Course Milestone
                </span>
              </div>

              {!activeQuiz ? (
                <div className="space-y-3">
                  {quizzes.map((quiz) => (
                    <div
                      key={quiz._id}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-sm text-slate-800">{quiz.title}</h4>
                          <span className="text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-100">
                            Course Final
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-1">
                          {quiz.description || "Test your understanding of the entire course curriculum."}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {quiz.questions?.length || 0} Questions • Passing Score: {quiz.passingScore}% • Duration: {quiz.duration || 20} mins
                        </p>
                      </div>
                      <button
                        onClick={() => handleStartQuiz(quiz)}
                        className="bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition shadow-sm self-start sm:self-auto cursor-pointer"
                      >
                        Start Course Quiz
                      </button>
                    </div>
                  ))}
                </div>
              ) : quizResult ? (
                /* Quiz Result Display */
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center space-y-4">
                  <div
                    className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center ${
                      quizResult.passed ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
                    }`}
                  >
                    <Award className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-800">
                      {quizResult.passed ? "Congratulations! You Passed the Course Quiz!" : "Assessment Not Passed"}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      {quizResult.passed
                        ? "Great job! You have demonstrated mastery of the course curriculum."
                        : "You can review the lessons and retake the quiz to improve your score."}
                    </p>
                    <p className="text-sm font-semibold text-sky-700 mt-2">
                      Score: {quizResult.percentage}% ({quizResult.obtainedMarks} / {quizResult.totalMarks} marks)
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveQuiz(null);
                      setQuizResult(null);
                    }}
                    className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition cursor-pointer"
                  >
                    Back to Course Quizzes
                  </button>
                </div>
              ) : (
                /* Active Quiz Question Taker */
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <div>
                      <span className="font-bold text-sm text-slate-800">{activeQuiz.title}</span>
                      <span className="text-[10px] text-slate-400 block">Course Assessment Quiz</span>
                    </div>
                    <button
                      onClick={() => setActiveQuiz(null)}
                      className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="space-y-6">
                    {activeQuiz.questions.map((q, qIdx) => (
                      <div key={q._id} className="space-y-2">
                        <p className="font-semibold text-xs text-slate-800">
                          {qIdx + 1}. {q.questionText}
                        </p>
                        <div className="space-y-1.5 pl-2">
                          {q.options.map((opt, optIdx) => (
                            <label
                              key={optIdx}
                              className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer p-2 rounded-lg hover:bg-slate-50 transition border border-transparent hover:border-slate-200"
                            >
                              <input
                                type="radio"
                                name={`question-${q._id}`}
                                checked={quizAnswers[q._id] === optIdx}
                                onChange={() =>
                                  setQuizAnswers((prev) => ({
                                    ...prev,
                                    [q._id]: optIdx,
                                  }))
                                }
                                className="w-4 h-4 text-sky-600 focus:ring-sky-500"
                              />
                              <span>{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={handleSubmitQuiz}
                    disabled={submittingQuiz}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-semibold text-xs py-3 rounded-xl transition shadow-sm cursor-pointer"
                  >
                    {submittingQuiz ? "Evaluating Answers..." : "Submit Answers"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Chapters Sidebar (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-sm text-slate-800">Course Chapters</h3>
            <span className="text-xs font-semibold text-slate-400">
              {lessons.length} Modules
            </span>
          </div>

          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {lessons.map((lesson, idx) => {
              const isSelected = currentLesson?._id === lesson._id;

              return (
                <button
                  key={lesson._id}
                  onClick={() => setCurrentLesson(lesson)}
                  className={`w-full text-left p-3.5 rounded-xl border transition flex items-start gap-3 ${isSelected
                      ? "bg-sky-50 border-sky-300 shadow-xs"
                      : "bg-slate-50 border-slate-200 hover:bg-white"
                    }`}
                >
                  <div
                    className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 ${isSelected
                        ? "bg-sky-600 text-white"
                        : "bg-slate-200 text-slate-600"
                      }`}
                  >
                    {idx + 1}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4
                      className={`font-semibold text-xs line-clamp-1 ${isSelected ? "text-sky-900" : "text-slate-800"
                        }`}
                    >
                      {lesson.title}
                    </h4>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      {lesson.duration || 15} mins • {lesson.video ? "Video" : "Lecture Notes"}
                    </span>
                  </div>
                </button>
              );
            })}

            {quizzes.length > 0 && (
              <div className="pt-3 mt-2 border-t border-slate-200 space-y-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block px-1">
                  Course Final Assessment
                </span>
                {quizzes.map((q) => (
                  <div
                    key={q._id}
                    className="p-3 rounded-xl border border-sky-200 bg-sky-50/70 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-sky-600 flex-shrink-0" />
                        <h4 className="font-semibold text-xs text-sky-950 line-clamp-1">{q.title}</h4>
                      </div>
                      <span className="text-[10px] text-sky-700 block mt-0.5">
                        Whole Course Quiz • {q.questions?.length || 0} Questions
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Course Group Chat Modal */}
      <GroupChatModal
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        courseId={course._id}
        courseTitle={course.title}
      />

      {/* Review Modal */}
      <ReviewModal
        isOpen={reviewOpen}
        onClose={() => setReviewOpen(false)}
        courseId={course._id}
        courseTitle={course.title}
        onReviewSubmitted={fetchClassroomData}
      />
    </div>
  );
};

export default CourseLearningPage;
