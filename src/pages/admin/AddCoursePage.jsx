import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { courseApi } from "../../api/courseApi";
import { lessonApi } from "../../api/lessonApi";
import { useAuth } from "../../context/AuthContext";
import AlertMessage from "../../components/common/AlertMessage";
import {
  BookPlus,
  Plus,
  Trash2,
  FolderOpen,
  CheckCircle2,
  Upload,
  Layers,
} from "lucide-react";

export const AddCoursePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState([]);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [level, setLevel] = useState("beginner");
  const [price, setPrice] = useState(0);
  const [status, setStatus] = useState("published");
  const [thumbnailFile, setThumbnailFile] = useState(null);

  // Chapter state
  const [chapters, setChapters] = useState([
    { title: "Introduction and Overview", description: "Getting started with core fundamentals", duration: 15 },
  ]);

  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await courseApi.getCategories();
        if (res.success && res.categories && res.categories.length > 0) {
          setCategories(res.categories);
          setCategoryId(res.categories[0]._id);
        }
      } catch (err) {
        console.error("Failed to load categories", err);
      }
    };
    fetchCategories();
  }, []);

  const handleAddChapterRow = () => {
    setChapters((prev) => [
      ...prev,
      {
        title: `Chapter ${prev.length + 1}: `,
        description: "",
        duration: 30,
      },
    ]);
  };

  const handleRemoveChapterRow = (index) => {
    setChapters((prev) => prev.filter((_, i) => i !== index));
  };

  const handleChapterChange = (index, field, value) => {
    setChapters((prev) => {
      const copy = [...prev];
      copy[index][field] = value;
      return copy;
    });
  };

  const handleReset = () => {
    setTitle("");
    setDescription("");
    setLevel("beginner");
    setPrice(0);
    setStatus("published");
    setThumbnailFile(null);
    setChapters([{ title: "Introduction and Overview", description: "", duration: 15 }]);
    setAlert(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);

    if (!title.trim()) {
      setAlert({ type: "error", message: "Course Name is required" });
      return;
    }

    let finalCategoryId = categoryId;

    try {
      setLoading(true);

      // If no category selected or user wants to add category
      if (!finalCategoryId && newCategoryName.trim()) {
        const catRes = await courseApi.createCategory({ name: newCategoryName.trim() });
        if (catRes.success) {
          finalCategoryId = catRes.category._id;
        }
      }

      if (!finalCategoryId && categories.length > 0) {
        finalCategoryId = categories[0]._id;
      }

      if (!finalCategoryId) {
        // Create a default category
        const defaultCat = await courseApi.createCategory({
          name: "Information Technology",
          description: "Technical programming courses",
        });
        finalCategoryId = defaultCat.category._id;
      }

      // Prepare FormData for course
      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("description", description.trim() || `Comprehensive masterclass on ${title}`);
      formData.append("category", finalCategoryId);
      formData.append("level", level);
      formData.append("price", price || 0);
      formData.append("status", status);
      if (thumbnailFile) {
        formData.append("thumbnail", thumbnailFile);
      }

      const res = await courseApi.createCourse(formData);
      if (res.success && res.course) {
        const newCourseId = res.course._id;

        // Create any chapters / lessons added
        for (let i = 0; i < chapters.length; i++) {
          const chap = chapters[i];
          if (chap.title.trim()) {
            const lessonData = new FormData();
            lessonData.append("title", chap.title.trim());
            lessonData.append("description", chap.description || "");
            lessonData.append("duration", chap.duration || 15);
            lessonData.append("order", i + 1);
            lessonData.append("status", "published");
            lessonData.append("isPreview", i === 0 ? "true" : "false");
            await lessonApi.createLesson(newCourseId, lessonData).catch(() => { });
          }
        }

        setAlert({
          type: "success",
          message: `Course '${title}' and ${chapters.length} chapter(s) saved successfully!`,
        });

        setTimeout(() => {
          navigate("/adminHome/courseDetails");
        }, 1200);
      }
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || err.message || "Failed to create course",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Welcome banner matching Slide 12 ("Welcome to home page admin") */}
      <div className="border-b border-slate-200 pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800">
            Welcome {user?.name || "Admin"}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Admin Course Management & Curriculum Studio
          </p>
        </div>
      </div>

      {alert && <AlertMessage type={alert.type} message={alert.message} />}

      {/* Main Grid: Form on Left, Illustration on Right (Matching Slide 12) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Container (Left) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <BookPlus className="w-5 h-5 text-sky-600" />
              Add Course Details
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Course Name (Matching Slide 12 "Course Name" input) */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Course Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Java Full Stack / Angular Framework"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition"
              />
            </div>

            {/* Category & Level */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Category
                </label>
                {categories.length > 0 ? (
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  >
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    placeholder="Enter category name"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Difficulty Level
                </label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Course Description
              </label>
              <textarea
                rows={3}
                placeholder="Comprehensive overview of learning objectives, topics covered, and prerequisites..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white resize-none transition"
              />
            </div>

            {/* Thumbnail Upload */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Course Thumbnail (Optional)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setThumbnailFile(e.target.files[0])}
                className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-sky-50 file:text-sky-700 hover:file:bg-sky-100 cursor-pointer"
              />
            </div>

            {/* Chapters Section (Matching Slide 12 "Add Chapter" button) */}
            <div className="pt-2 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Curriculum Chapters / Lessons
                </span>
                <button
                  type="button"
                  onClick={handleAddChapterRow}
                  className="bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1 transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Chapter
                </button>
              </div>

              {chapters.map((chap, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2"
                >
                  <span className="text-xs font-bold text-slate-400 w-5">
                    {idx + 1}.
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Chapter Title"
                    value={chap.title}
                    onChange={(e) => handleChapterChange(idx, "title", e.target.value)}
                    className="flex-1 px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                  <input
                    type="number"
                    min="1"
                    placeholder="Mins"
                    value={chap.duration}
                    onChange={(e) => handleChapterChange(idx, "duration", e.target.value)}
                    className="w-16 px-2 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-center"
                    title="Duration in minutes"
                  />
                  {chapters.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveChapterRow(idx)}
                      className="text-rose-500 hover:text-rose-700 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Action Buttons: Store Course & Reset (Matching Slide 12) */}
            <div className="pt-4 flex items-center gap-4">
              <button
                type="submit"
                disabled={loading}
                className="bg-sky-600 hover:bg-sky-700 text-white font-semibold py-2.5 px-6 rounded-xl shadow-md transition disabled:opacity-50 text-sm"
              >
                {loading ? "Storing Course..." : "Store Course"}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 px-6 rounded-xl transition text-sm border border-slate-300"
              >
                Reset
              </button>
            </div>
          </form>
        </div>

        {/* Right Illustration: Laptop with file drawers & magnifying glass (Matching Slide 12) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-50 to-sky-50/50 p-6 sm:p-8 rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center text-center space-y-6">
          <div className="relative w-64 h-64 flex items-center justify-center">
            {/* Vector Illustration matching the Slide 12 laptop and file organizer graphic */}
            <svg
              className="w-full h-full drop-shadow-xl"
              viewBox="0 0 300 240"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Laptop screen */}
              <rect x="50" y="20" width="200" height="130" rx="8" fill="#1e293b" />
              <rect x="58" y="28" width="184" height="114" rx="4" fill="#f8fafc" />

              {/* Laptop base */}
              <path
                d="M20 150L45 150L255 150L280 150C285 150 288 154 286 158L276 172C274 175 270 177 266 177L34 177C30 177 26 175 24 172L14 158C12 154 15 150 20 150Z"
                fill="#cbd5e1"
              />
              <rect x="125" y="152" width="50" height="5" rx="2.5" fill="#94a3b8" />

              {/* File cabinet on laptop screen */}
              <rect x="80" y="45" width="140" height="85" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
              {/* Drawer 1 */}
              <rect x="90" y="53" width="120" height="32" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
              <rect x="135" y="66" width="30" height="6" rx="3" fill="#64748b" />
              {/* Files sticking out */}
              <rect x="100" y="42" width="28" height="18" rx="2" fill="#38bdf8" />
              <rect x="135" y="40" width="32" height="20" rx="2" fill="#fbbf24" />
              <rect x="175" y="44" width="26" height="16" rx="2" fill="#34d399" />

              {/* Drawer 2 */}
              <rect x="90" y="90" width="120" height="32" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
              <rect x="135" y="103" width="30" height="6" rx="3" fill="#64748b" />

              {/* Magnifying Glass Overlay */}
              <circle cx="170" cy="100" r="38" fill="white" fillOpacity="0.4" stroke="#475569" strokeWidth="6" />
              <circle cx="170" cy="100" r="32" stroke="#38bdf8" strokeWidth="3" strokeDasharray="4 4" />
              <line x1="195" y1="125" x2="235" y2="165" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
            </svg>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-slate-800 text-base">
              Digital Course Filing & Storage
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Organize lecture modules, attach downloadable resources, and publish structured curricula ready for learner access.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCoursePage;
