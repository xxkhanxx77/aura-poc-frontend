import { useState } from "react";
import { submitFeedback } from "../api";

export default function FeedbackForm({ resultId, onDone }) {
  const [rating, setRating] = useState(4);
  const [hovered, setHovered] = useState(0);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitFeedback(resultId, { rating, notes: notes || null });
      setSent(true);
      setTimeout(() => onDone(), 1500);
    } catch {
      alert("Failed to submit feedback");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="flex items-center gap-2 py-2 px-3 bg-emerald-50 border border-emerald-200 rounded-lg animate-fade-in">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="8" fill="#10B981" />
          <path
            d="M5 8l2 2 4-4"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-sm font-medium text-emerald-700">
          Thanks for your feedback!
        </span>
      </div>
    );
  }

  const Star = ({ index }) => {
    const filled = index <= (hovered || rating);
    return (
      <button
        type="button"
        onClick={() => setRating(index)}
        onMouseEnter={() => setHovered(index)}
        onMouseLeave={() => setHovered(0)}
        className="cursor-pointer transition-transform duration-150 hover:scale-110"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill={filled ? "#EAB308" : "none"}
          stroke={filled ? "#EAB308" : "#CBD5E1"}
          strokeWidth="1.5"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      </button>
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 animate-fade-in">
      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1.5">
          Rate this assessment
        </label>
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <Star key={n} index={n} />
          ))}
        </div>
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1.5">
          Notes (optional)
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 outline-none transition-all resize-none"
          placeholder="Any comments on the AI score..."
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors cursor-pointer"
      >
        {loading ? (
          <>
            <svg
              className="animate-spin w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
                opacity="0.25"
              />
              <path
                d="M12 2a10 10 0 0 1 10 10"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            Sending...
          </>
        ) : (
          <>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 2L11 13" />
              <path d="M22 2L15 22 11 13 2 9l20-7z" />
            </svg>
            Submit
          </>
        )}
      </button>
    </form>
  );
}
