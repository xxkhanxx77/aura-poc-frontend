import { useState } from "react";
import { createJob } from "../api";

export default function CreateJobForm({ onCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [reqs, setReqs] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    try {
      const requirements = reqs
        .split(",")
        .map((r) => r.trim())
        .filter(Boolean);
      const job = await createJob({ title, description, requirements });
      setTitle("");
      setDescription("");
      setReqs("");
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2500);
      onCreated(job);
    } catch {
      alert("Failed to create job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
    >
      <div className="p-5 border-b border-slate-100 flex items-center gap-2">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-indigo-500"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v8" />
          <path d="M8 12h8" />
        </svg>
        <h3 className="font-semibold text-slate-900">Create New Job</h3>
      </div>
      <div className="p-5 space-y-4">
        <div>
          <label
            htmlFor="job-title"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Title
          </label>
          <input
            id="job-title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 outline-none transition-all"
            placeholder="Senior Backend Engineer"
          />
        </div>
        <div>
          <label
            htmlFor="job-desc"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Description
          </label>
          <textarea
            id="job-desc"
            required
            minLength={10}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 outline-none transition-all resize-none"
            placeholder="Looking for a senior backend engineer with 5+ years experience..."
          />
        </div>
        <div>
          <label
            htmlFor="job-reqs"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Requirements
          </label>
          <input
            id="job-reqs"
            value={reqs}
            onChange={(e) => setReqs(e.target.value)}
            className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 outline-none transition-all"
            placeholder="Python, PostgreSQL, Docker"
          />
          <p className="text-xs text-slate-400 mt-1">Separate with commas</p>
        </div>

        {success && (
          <div className="flex items-center gap-2 py-2 px-3 bg-emerald-50 border border-emerald-200 rounded-lg animate-fade-in">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="8" fill="#10B981" />
              <path
                d="M5 8l2 2 4-4"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-sm text-emerald-700 font-medium">
              Job created!
            </span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white text-sm font-semibold rounded-xl hover:from-indigo-700 hover:to-indigo-800 disabled:opacity-50 transition-all shadow-md shadow-indigo-500/25 cursor-pointer"
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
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
              Creating...
            </span>
          ) : (
            "Create Job"
          )}
        </button>
      </div>
    </form>
  );
}
