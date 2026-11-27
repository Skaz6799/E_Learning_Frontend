import React, { useState } from "react";
import { reviewApi } from "../../api/reviewApi";
import StarRating from "../common/StarRating";
import AlertMessage from "../common/AlertMessage";
import { X, Send, Star } from "lucide-react";

export const ReviewModal = ({ isOpen, onClose, courseId, courseTitle, onReviewSubmitted }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      setSubmitting(true);
      const data = await reviewApi.submitReview(courseId, { rating, comment });
      if (data.success) {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          if (onReviewSubmitted) onReviewSubmitted();
          onClose();
        }, 1200);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit review");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl overflow-hidden border border-slate-200">
        <div className="bg-gradient-to-r from-sky-800 to-sky-600 text-white p-5 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg">Course Feedback & Rating</h3>
            <p className="text-xs text-sky-200 mt-0.5">{courseTitle || "Provide your review"}</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && <AlertMessage type="error" message={error} />}
          {success && <AlertMessage type="success" message="Thank you! Feedback saved." />}

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Select Your Rating
            </label>
            <div className="flex items-center gap-3">
              <StarRating rating={rating} max={5} interactive onChange={(val) => setRating(val)} size="lg" />
              <span className="text-sm font-bold text-amber-500 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                {rating} out of 5
              </span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Your Review & Comments
            </label>
            <textarea
              rows={4}
              placeholder="What did you like about this course? How was the faculty instruction?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-sm font-semibold px-6 py-2 rounded-xl flex items-center gap-2 transition shadow-sm"
            >
              <Send className="w-4 h-4" />
              {submitting ? "Submitting..." : "Submit Feedback"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReviewModal;
