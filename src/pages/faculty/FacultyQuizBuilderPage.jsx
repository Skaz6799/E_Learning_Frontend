import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { courseApi } from "../../api/courseApi";
import { quizApi } from "../../api/quizApi";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import AlertMessage from "../../components/common/AlertMessage";
import { HelpCircle, Plus, Trash2, CheckCircle2, Save, Award, BookOpen } from "lucide-react";

export const FacultyQuizBuilderPage = () => {
  const [searchParams] = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState(searchParams.get("courseId") || "");
  const [existingQuizzes, setExistingQuizzes] = useState([]);
  const [fetchingQuizzes, setFetchingQuizzes] = useState(false);

  const [title, setTitle] = useState("Course Final Assessment Quiz");
  const [description, setDescription] = useState("Comprehensive assessment covering all modules and concepts in this course.");
  const [passingScore, setPassingScore] = useState(50);
  const [duration, setDuration] = useState(20);
  const [questions, setQuestions] = useState([
    {
      questionText: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
      marks: 1,
    },
  ]);

  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await courseApi.getManageCourses();
        if (data.success && data.courses && data.courses.length > 0) {
          setCourses(data.courses);
          if (!selectedCourseId) {
            setSelectedCourseId(data.courses[0]._id);
          }
        }
      } catch (e) {
        console.error("Failed to fetch courses:", e);
      }
    };
    fetchCourses();
  }, []);

  const fetchCourseQuizzes = async (cId) => {
    if (!cId) return;
    try {
      setFetchingQuizzes(true);
      const res = await quizApi.getQuizzesByCourse(cId);
      if (res.success && res.quizzes) {
        setExistingQuizzes(res.quizzes);
      } else {
        setExistingQuizzes([]);
      }
    } catch (e) {
      console.error("Failed to load existing course quizzes", e);
      setExistingQuizzes([]);
    } finally {
      setFetchingQuizzes(false);
    }
  };

  useEffect(() => {
    if (selectedCourseId) {
      fetchCourseQuizzes(selectedCourseId);
      const selectedCourse = courses.find((c) => c._id === selectedCourseId);
      if (selectedCourse) {
        setTitle(`${selectedCourse.title} - Final Assessment Quiz`);
      }
    }
  }, [selectedCourseId, courses]);

  const handleAddQuestion = () => {
    setQuestions((prev) => [
      ...prev,
      {
        questionText: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
        marks: 1,
      },
    ]);
  };

  const handleRemoveQuestion = (idx) => {
    setQuestions((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleQuestionTextChange = (idx, text) => {
    setQuestions((prev) => {
      const copy = [...prev];
      copy[idx].questionText = text;
      return copy;
    });
  };

  const handleOptionChange = (qIdx, optIdx, val) => {
    setQuestions((prev) => {
      const copy = [...prev];
      copy[qIdx].options[optIdx] = val;
      return copy;
    });
  };

  const handleCorrectAnswerChange = (qIdx, optIdx) => {
    setQuestions((prev) => {
      const copy = [...prev];
      copy[qIdx].correctAnswer = optIdx;
      return copy;
    });
  };

  const handleDeleteQuiz = async (quizId) => {
    if (!window.confirm("Are you sure you want to delete this course quiz?")) return;
    try {
      const res = await quizApi.deleteQuiz(quizId);
      if (res.success) {
        setAlert({ type: "success", message: "Quiz deleted successfully." });
        fetchCourseQuizzes(selectedCourseId);
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Failed to delete quiz",
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);

    if (!selectedCourseId) {
      setAlert({ type: "error", message: "Please select a course for this quiz" });
      return;
    }

    // Validate questions
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.questionText.trim()) {
        setAlert({ type: "error", message: `Question ${i + 1} text is empty` });
        return;
      }
      if (q.options.some((opt) => !opt.trim())) {
        setAlert({ type: "error", message: `All options for Question ${i + 1} must be filled` });
        return;
      }
    }

    try {
      setLoading(true);
      const res = await quizApi.createCourseQuiz(selectedCourseId, {
        title,
        description,
        passingScore,
        status: "published",
        duration,
        questions,
      });

      if (res.success) {
        setAlert({
          type: "success",
          message: "Course assessment quiz created and published successfully!",
        });
        fetchCourseQuizzes(selectedCourseId);
        // Reset form
        setQuestions([
          {
            questionText: "",
            options: ["", "", "", ""],
            correctAnswer: 0,
            marks: 1,
          },
        ]);
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Failed to create course quiz",
      });
    } finally {
      setLoading(false);
    }
  };

  const selectedCourse = courses.find((c) => c._id === selectedCourseId);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-sky-600" />
          Course Assessment & Quiz Builder
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Design comprehensive assessment quizzes for entire courses to evaluate student proficiency
        </p>
      </div>

      {alert && <AlertMessage type={alert.type} message={alert.message} />}

      {/* Course Selector & Scope Info */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1">
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Select Course
            </label>
            <select
              value={selectedCourseId}
              onChange={(e) => setSelectedCourseId(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-sky-500 outline-none"
            >
              {courses.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:self-end">
            <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-2 rounded-xl text-xs font-semibold">
              <Award className="w-4 h-4 text-emerald-600" />
              Scope: Entire Course Assessment
            </span>
          </div>
        </div>

        {selectedCourse && (
          <div className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-sky-600 flex-shrink-0" />
            <span>
              Quizzes created here apply to the entire curriculum of <strong>{selectedCourse.title}</strong>, persistent across all student chapters.
            </span>
          </div>
        )}
      </div>

      {/* Existing Course Quizzes */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-sm text-slate-800 flex items-center gap-2">
            <Award className="w-4 h-4 text-sky-600" />
            Existing Course Quizzes ({existingQuizzes.length})
          </h2>
          {fetchingQuizzes && <span className="text-xs text-slate-400">Loading...</span>}
        </div>

        {existingQuizzes.length === 0 ? (
          <p className="text-xs text-slate-400 py-3 italic">
            No quizzes published for this course yet. Use the form below to create the first assessment quiz.
          </p>
        ) : (
          <div className="space-y-2.5">
            {existingQuizzes.map((quiz) => (
              <div
                key={quiz._id}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-xs text-slate-800">{quiz.title}</h4>
                    <span className="text-[10px] font-bold uppercase bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">
                      Course Final
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {quiz.questions?.length || 0} Questions • Passing: {quiz.passingScore}% • Duration: {quiz.duration || 20}m
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteQuiz(quiz._id)}
                  className="text-rose-500 hover:text-rose-700 text-xs font-semibold px-2.5 py-1 rounded-lg hover:bg-rose-50 transition flex items-center gap-1 cursor-pointer"
                  title="Delete this quiz"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quiz Creation Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Quiz Meta */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
          <h3 className="font-bold text-sm text-slate-800">New Course Quiz Details</h3>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Quiz Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Passing Score (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={passingScore}
                onChange={(e) => setPassingScore(Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Duration (Minutes)
              </label>
              <input
                type="number"
                min="1"
                max="180"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Description
            </label>
            <textarea
              rows="2"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
            />
          </div>
        </div>

        {/* Questions List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-sm">
              Assessment Questions ({questions.length})
            </h3>
            <button
              type="button"
              onClick={handleAddQuestion}
              className="bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1 transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Question
            </button>
          </div>

          {questions.map((q, qIdx) => (
            <div
              key={qIdx}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-sky-800 bg-sky-50 px-2.5 py-1 rounded-md">
                  Question #{qIdx + 1}
                </span>
                {questions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveQuestion(qIdx)}
                    className="text-rose-500 hover:text-rose-700 text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove
                  </button>
                )}
              </div>

              <div>
                <input
                  type="text"
                  required
                  placeholder="Enter the question text here..."
                  value={q.questionText}
                  onChange={(e) => handleQuestionTextChange(qIdx, e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium"
                />
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-bold text-slate-500 uppercase block">
                  Options (Select radio for correct answer):
                </span>
                {q.options.map((opt, optIdx) => (
                  <div key={optIdx} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name={`correct-${qIdx}`}
                      checked={q.correctAnswer === optIdx}
                      onChange={() => handleCorrectAnswerChange(qIdx, optIdx)}
                      className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                    />
                    <input
                      type="text"
                      required
                      placeholder={`Option ${optIdx + 1}`}
                      value={opt}
                      onChange={(e) => handleOptionChange(qIdx, optIdx, e.target.value)}
                      className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={loading || !selectedCourseId}
            className="bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-semibold text-xs px-6 py-3 rounded-xl flex items-center gap-2 shadow-md transition cursor-pointer"
          >
            <Save className="w-4 h-4" />
            {loading ? "Saving Quiz..." : "Save & Publish Course Quiz"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FacultyQuizBuilderPage;
