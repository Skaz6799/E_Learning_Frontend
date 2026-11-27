import React, { useState, useEffect } from "react";
import { lessonApi } from "../../api/lessonApi";
import AlertMessage from "../common/AlertMessage";
import {
  X,
  Edit,
  Video,
  FileText,
  Upload,
  Save,
  CheckCircle2,
  Clock,
  Layers,
} from "lucide-react";

export const EditLessonModal = ({
  isOpen,
  onClose,
  lesson,
  onLessonUpdated,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState(30);
  const [order, setOrder] = useState(1);
  const [status, setStatus] = useState("published");
  const [isPreview, setIsPreview] = useState(false);
  const [newVideoFile, setNewVideoFile] = useState(null);
  const [newResourceFile, setNewResourceFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  // Sync state when lesson prop changes
  useEffect(() => {
    if (lesson) {
      setTitle(lesson.title || "");
      setDescription(lesson.description || "");
      setDuration(lesson.duration || 30);
      setOrder(lesson.order || 1);
      setStatus(lesson.status || "published");
      setIsPreview(Boolean(lesson.isPreview));
      setNewVideoFile(null);
      setNewResourceFile(null);
      setAlert(null);
    }
  }, [lesson]);

  if (!isOpen || !lesson) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);

    if (!title.trim()) {
      setAlert({ type: "error", message: "Chapter title cannot be empty" });
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("description", description.trim());
      formData.append("duration", duration || 30);
      formData.append("order", order || 1);
      formData.append("status", status);
      formData.append("isPreview", isPreview ? "true" : "false");

      if (newVideoFile) {
        formData.append("video", newVideoFile);
      }

      if (newResourceFile) {
        formData.append("resources", newResourceFile);
      }

      const res = await lessonApi.updateLesson(lesson._id, formData);
      if (res.success) {
        setAlert({
          type: "success",
          message: "Lesson updated successfully!",
        });

        setTimeout(() => {
          if (onLessonUpdated) onLessonUpdated();
          onClose();
        }, 700);
      }
    } catch (err) {
      setAlert({
        type: "error",
        message:
          err.response?.data?.message || err.message || "Failed to update lesson",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden border border-slate-200">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-sky-900 to-sky-700 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <Edit className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="font-bold text-base">Edit Chapter / Lesson</h3>
              <p className="text-xs text-sky-200">
                Update module title, lecture content, video stream, or downloadable materials
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition text-sky-200 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          {alert && <AlertMessage type={alert.type} message={alert.message} />}

          {/* Lesson Title */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Chapter Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. 01: Introduction & Environment Setup"
              className="w-full text-xs p-3 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {/* Duration & Order */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Duration (minutes)
              </label>
              <input
                type="number"
                min="1"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full text-xs p-3 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Chapter Sequence Order
              </label>
              <input
                type="number"
                min="1"
                value={order}
                onChange={(e) => setOrder(e.target.value)}
                className="w-full text-xs p-3 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full text-xs p-3 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="published">Published</option>
                <option value="draft">Draft (Hidden)</option>
              </select>
            </div>
          </div>

          {/* Description / Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Description & Lecture Notes
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Key concepts covered in this chapter..."
              className="w-full text-xs p-3 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
            />
          </div>

          {/* Video Replace */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <Video className="w-4 h-4 text-sky-600" />
                Lesson Video File (.mp4)
              </label>
              {lesson.video ? (
                <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                  Current video attached
                </span>
              ) : (
                <span className="text-[10px] text-slate-400">No video currently</span>
              )}
            </div>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setNewVideoFile(e.target.files[0])}
              className="w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-sky-50 file:text-sky-700 hover:file:bg-sky-100 cursor-pointer"
            />
            <p className="text-[11px] text-slate-400">
              Leave empty to keep the existing video, or select a new .mp4 file to replace it.
            </p>
          </div>

          {/* Additional Resources */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-amber-600" />
                Add Resource Attachment (.pdf, .zip, .docx)
              </label>
              {lesson.resources && lesson.resources.length > 0 && (
                <span className="text-[10px] text-sky-700 font-semibold bg-sky-50 border border-sky-200 px-2 py-0.5 rounded">
                  {lesson.resources.length} current resource(s)
                </span>
              )}
            </div>
            <input
              type="file"
              accept=".pdf,.doc,.docx,.zip,.txt"
              onChange={(e) => setNewResourceFile(e.target.files[0])}
              className="w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-amber-50 file:text-amber-800 hover:file:bg-amber-100 cursor-pointer"
            />
            <p className="text-[11px] text-slate-400">
              Upload any additional code examples, lecture slides, or exercise sheets.
            </p>
          </div>

          {/* Free Preview Toggle */}
          <label className="flex items-center gap-2 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={isPreview}
              onChange={(e) => setIsPreview(e.target.checked)}
              className="rounded text-sky-600 focus:ring-sky-500"
            />
            <span className="text-xs text-slate-700 font-medium">
              Allow free preview (non-enrolled students can watch this chapter)
            </span>
          </label>

          {/* Modal Actions */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 transition shadow-sm disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Saving Changes...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Lesson Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditLessonModal;
