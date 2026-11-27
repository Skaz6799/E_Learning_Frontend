import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { courseApi } from "../../api/courseApi";
import { lessonApi } from "../../api/lessonApi";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import AlertMessage from "../../components/common/AlertMessage";
import EditLessonModal from "../../components/lesson/EditLessonModal";
import {
  Video,
  FileText,
  Plus,
  Trash2,
  Edit,
  Clock,
  Layers,
  Upload,
  CheckCircle,
} from "lucide-react";

export const FacultyManageLessonsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState(
    searchParams.get("courseId") || ""
  );
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);

  // New Lesson form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState(30);
  const [order, setOrder] = useState(1);
  const [isPreview, setIsPreview] = useState(false);
  const [videoFile, setVideoFile] = useState(null);
  const [resourceFile, setResourceFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Edit Lesson modal state
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [lessonToEdit, setLessonToEdit] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await courseApi.getManageCourses({ limit: 100 });
        if (data.success && data.courses && data.courses.length > 0) {
          setCourses(data.courses);
          if (!selectedCourseId) {
            setSelectedCourseId(data.courses[0]._id);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const fetchLessons = async () => {
    if (!selectedCourseId) return;
    try {
      setLoading(true);
      const data = await lessonApi.getLessonsByCourse(selectedCourseId);
      if (data.success) {
        setLessons(data.lessons || []);
        setOrder((data.lessons?.length || 0) + 1);
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Failed to load lessons",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedCourseId) {
      fetchLessons();
    }
  }, [selectedCourseId]);

  const handleCreateLesson = async (e) => {
    e.preventDefault();
    setAlert(null);

    if (!title.trim()) {
      setAlert({ type: "error", message: "Lesson title is required" });
      return;
    }

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("description", description.trim());
      formData.append("duration", duration || 30);
      formData.append("order", order || lessons.length + 1);
      formData.append("status", "published");
      formData.append("isPreview", isPreview ? "true" : "false");

      if (videoFile) {
        formData.append("video", videoFile);
      }
      if (resourceFile) {
        formData.append("resources", resourceFile);
      }

      const res = await lessonApi.createLesson(selectedCourseId, formData);
      if (res.success) {
        setAlert({ type: "success", message: "Chapter/Lesson created successfully!" });
        setTitle("");
        setDescription("");
        setVideoFile(null);
        setResourceFile(null);
        setShowAddForm(false);
        fetchLessons();
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Failed to create lesson",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteLesson = async (id, lessonTitle) => {
    if (!window.confirm(`Delete lesson "${lessonTitle}"?`)) return;
    try {
      const res = await lessonApi.deleteLesson(id);
      if (res.success) {
        setAlert({ type: "success", message: "Lesson deleted successfully" });
        fetchLessons();
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Failed to delete lesson",
      });
    }
  };

  return (
    <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Manage Course Lessons & Chapters
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Upload video materials, lecture presentations, and documents
          </p>
        </div>

        {selectedCourseId && (
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition self-start shadow-sm"
          >
            <Plus className="w-4 h-4" /> {showAddForm ? "Close Form" : "Add New Chapter"}
          </button>
        )}
      </div>

      {alert && <AlertMessage type={alert.type} message={alert.message} />}

      {/* Course Selector */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center gap-3">
        <label className="text-xs font-bold text-slate-700 uppercase">Select Course:</label>
        <select
          value={selectedCourseId}
          onChange={(e) => {
            setSelectedCourseId(e.target.value);
            setSearchParams({ courseId: e.target.value });
          }}
          className="flex-1 max-w-md px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-sky-500"
        >
          {courses.map((c) => (
            <option key={c._id} value={c._id}>
              {c.title}
            </option>
          ))}
        </select>
      </div>

      {/* Add Lesson Form */}
      {showAddForm && (
        <div className="bg-white p-6 rounded-2xl border border-sky-200 shadow-md space-y-4">
          <h3 className="font-bold text-slate-800 text-base">New Chapter Details</h3>
          <form onSubmit={handleCreateLesson} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                  Chapter / Lesson Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Chapter 1: React Fundamentals & Hooks"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                  Duration (Minutes)
                </label>
                <input
                  type="number"
                  min="1"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                Description / Notes
              </label>
              <textarea
                rows={2}
                placeholder="Key takeaways and lecture outline"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                  Upload Video Lecture (mp4, webm)
                </label>
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => setVideoFile(e.target.files[0])}
                  className="w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-sky-50 file:text-sky-700 file:font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                  Upload Resource Document / Presentation (pdf, zip, pptx)
                </label>
                <input
                  type="file"
                  onChange={(e) => setResourceFile(e.target.files[0])}
                  className="w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-sky-50 file:text-sky-700 file:font-semibold"
                />
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={uploading}
                className="bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs px-5 py-2 rounded-xl"
              >
                {uploading ? "Uploading Lesson..." : "Save Chapter"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Existing Lessons List */}
      <div className="space-y-3">
        <h3 className="font-bold text-slate-800 text-sm">Course Curriculum Outline</h3>

        {loading ? (
          <LoadingSpinner text="Loading curriculum..." />
        ) : lessons.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-slate-200">
            <Video className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-slate-600 font-semibold text-sm">No chapters added yet for this course</p>
          </div>
        ) : (
          <div className="space-y-2">
            {lessons.map((lesson, idx) => (
              <div
                key={lesson._id}
                className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between gap-4 hover:shadow-xs transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-800 font-bold flex items-center justify-center text-xs">
                    {lesson.order || idx + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-800">{lesson.title}</h4>
                    <p className="text-xs text-slate-400 line-clamp-1">{lesson.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  {lesson.duration > 0 && <span className="text-slate-500">{lesson.duration}m</span>}
                  {lesson.video && (
                    <span className="bg-sky-50 text-sky-700 font-semibold px-2 py-0.5 rounded text-[10px]">
                      Video
                    </span>
                  )}
                  {lesson.resources && lesson.resources.length > 0 && (
                    <span className="bg-amber-50 text-amber-800 font-semibold px-2 py-0.5 rounded text-[10px]">
                      {lesson.resources.length} Docs
                    </span>
                  )}
                  <button
                    onClick={() => {
                      setLessonToEdit(lesson);
                      setEditModalOpen(true);
                    }}
                    title="Edit Chapter / Lesson"
                    className="p-1 text-amber-600 hover:text-amber-700 hover:bg-amber-50 rounded cursor-pointer transition"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteLesson(lesson._id, lesson.title)}
                    className="p-1 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded cursor-pointer transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Lesson Modal */}
      <EditLessonModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        lesson={lessonToEdit}
        onLessonUpdated={fetchLessons}
      />
    </div>
  );
};

export default FacultyManageLessonsPage;
