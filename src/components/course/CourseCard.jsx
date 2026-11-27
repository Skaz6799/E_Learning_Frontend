import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, Clock, Users, ArrowRight, Tag, CheckCircle2 } from "lucide-react";
import StarRating from "../common/StarRating";

export const CourseCard = ({
  course,
  onEnroll,
  isEnrolled = false,
  enrollButtonText = "Request for Course",
  enrolling = false,
}) => {
  const defaultThumbnail =
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60";

  const thumbnailSrc = course.thumbnail
    ? course.thumbnail.startsWith("http")
      ? course.thumbnail
      : `http://localhost:5000/uploads/courses/${course.thumbnail}`
    : defaultThumbnail;

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden bg-slate-100">
          <img
            src={thumbnailSrc}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = defaultThumbnail;
            }}
          />
          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-sky-800 text-xs font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1.5">
            <Tag className="w-3 h-3 text-amber-500" />
            <span>{course.category?.name || "Programming"}</span>
          </div>
          <div className="absolute top-3 right-3 bg-slate-900/85 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            {course.level || "Beginner"}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-bold text-lg text-slate-800 group-hover:text-sky-600 transition-colors line-clamp-1 mb-2">
            {course.title}
          </h3>
          <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">
            {course.description || "Comprehensive hands-on curriculum designed to build real-world skills."}
          </p>
        </div>
      </div>

      {/* Footer info & CTA */}
      <div className="p-5 pt-0">
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-slate-400 block font-medium">Instructor</span>
            <span className="text-xs font-bold text-slate-700 truncate max-w-[130px] block">
              {course.createdBy?.name || "LearnEase Faculty"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {isEnrolled ? (
              <Link
                to={`/studentHome/learning/${course._id}`}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition shadow-sm"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Continue
              </Link>
            ) : onEnroll ? (
              <button
                onClick={() => onEnroll(course._id, course.title)}
                disabled={enrolling}
                className="bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition shadow-sm cursor-pointer"
              >
                {enrolling ? "Requesting..." : enrollButtonText}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <Link
                to={`/courses/${course._id}`}
                className="bg-sky-50 text-sky-700 hover:bg-sky-600 hover:text-white text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center gap-1 transition"
              >
                View Details <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
