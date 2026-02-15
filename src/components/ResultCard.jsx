import ScoreBar from "./ScoreBar";
import MatchBadge from "./MatchBadge";
import FeedbackForm from "./FeedbackForm";
import { useState } from "react";

function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d)) return null;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ResultCard({ result, reviewed, onFeedbackSubmitted }) {
  const [showFeedback, setShowFeedback] = useState(false);

  const handleFeedbackDone = () => {
    setShowFeedback(false);
    if (onFeedbackSubmitted) onFeedbackSubmitted(result.id);
  };

  return (
    <div
      className={`bg-white rounded-2xl border shadow-sm hover:shadow-md transition-shadow duration-200 p-5 animate-fade-in ${reviewed ? "border-slate-200/60 opacity-75" : "border-slate-200"}`}
    >
      {/* Header: Name + Score Ring */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="font-semibold text-slate-900 truncate">
              {result.candidate_name}
            </h4>
            <span className="text-[10px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full whitespace-nowrap">
              {result.model_used}
            </span>
            {reviewed && (
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full whitespace-nowrap">
                <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="8" fill="#10B981" />
                  <path
                    d="M5 8l2 2 4-4"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Reviewed
              </span>
            )}
          </div>
          {/* Timestamp */}
          {result.created_at && (
            <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-slate-300"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              {formatDate(result.created_at)}
            </p>
          )}
          <div className="mt-2 flex flex-wrap gap-1.5">
            <MatchBadge label="Experience" value={result.experience_match} />
            <MatchBadge label="Skills" value={result.skills_match} />
          </div>
        </div>
        <ScoreBar score={result.score} />
      </div>

      {/* Reasoning */}
      <div className="mt-4 border-l-4 border-indigo-200 pl-4 py-1">
        <p className="text-sm text-slate-500 italic">{result.reasoning}</p>
      </div>

      {/* Strengths */}
      {result.strengths && result.strengths.length > 0 && (
        <div className="mt-4">
          <h5 className="text-xs font-semibold text-emerald-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-emerald-500"
            >
              <path d="M20 6L9 17l-5-5" />
            </svg>
            Strengths
          </h5>
          <div className="space-y-2">
            {result.strengths.map((s, i) => (
              <div
                key={i}
                className="bg-emerald-50 border border-emerald-100 rounded-lg p-3"
              >
                <p className="text-sm font-medium text-slate-800">{s.point}</p>
                <p className="text-xs text-slate-500 mt-0.5">{s.evidence}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Weaknesses */}
      {result.weaknesses && result.weaknesses.length > 0 && (
        <div className="mt-4">
          <h5 className="text-xs font-semibold text-red-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-red-500"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4" />
              <path d="M12 16h.01" />
            </svg>
            Weaknesses
          </h5>
          <div className="space-y-2">
            {result.weaknesses.map((w, i) => (
              <div
                key={i}
                className="bg-red-50 border border-red-100 rounded-lg p-3"
              >
                <p className="text-sm font-medium text-slate-800">{w.point}</p>
                <p className="text-xs text-slate-500 mt-0.5">{w.evidence}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Feedback */}
      <div className="mt-4 pt-3 border-t border-slate-100">
        {reviewed ? (
          <span className="text-xs text-slate-400 italic">
            Feedback submitted
          </span>
        ) : !showFeedback ? (
          <button
            onClick={() => setShowFeedback(true)}
            className="inline-flex items-center gap-1.5 text-sm text-indigo-600 hover:text-indigo-800 font-medium transition-colors cursor-pointer"
          >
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
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            Rate this assessment
          </button>
        ) : (
          <FeedbackForm resultId={result.id} onDone={handleFeedbackDone} />
        )}
      </div>
    </div>
  );
}
