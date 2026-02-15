import { useState, useEffect } from "react";
import { getJobs, getResults, screenJob } from "../api";
import CreateJobForm from "../components/CreateJobForm";
import ResultCard from "../components/ResultCard";

function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d)) return null;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatTime(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d)) return null;
  return d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function StatCard({ icon, value, label, color }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex items-center gap-3">
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}
      >
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
        <p className="text-xs text-slate-500">{label}</p>
      </div>
    </div>
  );
}

function SkeletonRow() {
  return (
    <div className="p-4 animate-pulse">
      <div className="h-4 bg-slate-200 rounded w-3/4" />
      <div className="mt-2 flex gap-1.5">
        <div className="h-5 w-12 bg-slate-100 rounded" />
        <div className="h-5 w-14 bg-slate-100 rounded" />
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [screening, setScreening] = useState(false);
  const [reviewedIds, setReviewedIds] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("score"); // "score" | "name-asc" | "name-desc" | "time-new" | "time-old"

  useEffect(() => {
    getJobs()
      .then(setJobs)
      .finally(() => setLoading(false));
  }, []);

  const activeCount = jobs.filter((j) => j.status === "active").length;

  const handleSelectJob = async (job) => {
    setSelectedJob(job);
    setResults(null);
    setReviewedIds(new Set());
    setSearchQuery("");
    setSortBy("score");
    try {
      const data = await getResults(job.id);
      setResults(data);
    } catch {
      setResults({ results: [], total_candidates: 0 });
    }
  };

  const handleScreen = async () => {
    if (!selectedJob) return;
    setScreening(true);
    try {
      const data = await screenJob(selectedJob.id);
      setResults(data);
      setReviewedIds(new Set());
    } catch {
      alert("Screening failed");
    } finally {
      setScreening(false);
    }
  };

  const handleJobCreated = (job) => {
    setJobs((prev) => [job, ...prev]);
  };

  const handleFeedbackSubmitted = (resultId) => {
    setReviewedIds((prev) => new Set(prev).add(resultId));
  };

  // Filter by search query, then sort: unreviewed first, then by selected sort
  const filteredAndSortedResults = (() => {
    if (!results?.results) return null;
    let list = [...results.results];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((r) => {
        const nameMatch = r.candidate_name.toLowerCase().includes(q);
        const dateMatch = r.created_at
          ? new Date(r.created_at)
              .toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })
              .toLowerCase()
              .includes(q)
          : false;
        return nameMatch || dateMatch;
      });
    }

    // Sort within reviewed/unreviewed groups
    const compareFn = (a, b) => {
      switch (sortBy) {
        case "name-asc":
          return a.candidate_name.localeCompare(b.candidate_name);
        case "name-desc":
          return b.candidate_name.localeCompare(a.candidate_name);
        case "time-new":
          return new Date(b.created_at || 0) - new Date(a.created_at || 0);
        case "time-old":
          return new Date(a.created_at || 0) - new Date(b.created_at || 0);
        case "score":
        default:
          return b.score - a.score;
      }
    };

    // Unreviewed first, then reviewed, each sub-group sorted by compareFn
    list.sort((a, b) => {
      const aReviewed = reviewedIds.has(a.id) ? 1 : 0;
      const bReviewed = reviewedIds.has(b.id) ? 1 : 0;
      if (aReviewed !== bReviewed) return aReviewed - bReviewed;
      return compareFn(a, b);
    });

    return list;
  })();

  const avgScore = results?.results?.length
    ? Math.round(
        results.results.reduce((s, r) => s + r.score, 0) /
          results.results.length,
      )
    : null;

  const topScorer = results?.results?.length
    ? results.results.reduce(
        (best, r) => (r.score > (best?.score ?? 0) ? r : best),
        null,
      )
    : null;

  const reviewedCount = results?.results
    ? results.results.filter((r) => reviewedIds.has(r.id)).length
    : 0;

  return (
    <div className="animate-fade-in">
      {/* Header + Stats */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="mt-1 text-slate-500">
          Manage jobs and review AI screening results
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mt-5">
          <StatCard
            icon={
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-indigo-600"
              >
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
              </svg>
            }
            value={jobs.length}
            label="Total Jobs"
            color="bg-indigo-50"
          />
          <StatCard
            icon={
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-emerald-600"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <path d="M22 4L12 14.01l-3-3" />
              </svg>
            }
            value={activeCount}
            label="Active Jobs"
            color="bg-emerald-50"
          />
          <StatCard
            icon={
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-purple-600"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            }
            value={results?.total_candidates ?? "—"}
            label="Screened (selected job)"
            color="bg-purple-50"
          />
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Jobs list */}
        <div className="lg:col-span-1 space-y-4">
          <CreateJobForm onCreated={handleJobCreated} />

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-semibold text-slate-900">All Jobs</h3>
              <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                {jobs.length}
              </span>
            </div>
            {loading ? (
              <>
                <SkeletonRow />
                <SkeletonRow />
                <SkeletonRow />
              </>
            ) : jobs.length === 0 ? (
              <p className="p-6 text-sm text-slate-400 text-center">
                No jobs created yet
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 max-h-[420px] overflow-y-auto">
                {jobs.map((job) => (
                  <li
                    key={job.id}
                    onClick={() => handleSelectJob(job)}
                    className={`p-4 cursor-pointer transition-all duration-150 ${
                      selectedJob?.id === job.id
                        ? "bg-indigo-50/60 border-l-4 border-indigo-500"
                        : "border-l-4 border-transparent hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full flex-shrink-0 ${
                          job.status === "active"
                            ? "bg-emerald-500"
                            : "bg-slate-300"
                        }`}
                      />
                      <p className="font-medium text-sm text-slate-900 truncate">
                        {job.title}
                      </p>
                      {job.status && job.status !== "active" && (
                        <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded flex-shrink-0">
                          {job.status}
                        </span>
                      )}
                    </div>
                    {/* Job timestamp */}
                    {job.created_at && (
                      <p className="text-[10px] text-slate-400 mt-1 ml-4 flex items-center gap-1">
                        <svg
                          width="10"
                          height="10"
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
                        {formatDate(job.created_at)} at{" "}
                        {formatTime(job.created_at)}
                      </p>
                    )}
                    {(job.requirements || []).length > 0 && (
                      <div className="mt-1.5 ml-4 flex flex-wrap gap-1">
                        {job.requirements.slice(0, 3).map((r) => (
                          <span
                            key={r}
                            className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded"
                          >
                            {r}
                          </span>
                        ))}
                        {job.requirements.length > 3 && (
                          <span className="text-[10px] text-slate-400">
                            +{job.requirements.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-2">
          {!selectedJob ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-16 text-center">
              <div className="mx-auto w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-slate-400"
                >
                  <path d="M15 15l-2 5L9 9l11 4-5 2z" />
                  <path d="M14.828 14.828L21 21" />
                </svg>
              </div>
              <p className="text-slate-500 font-medium">
                Select a job to view results
              </p>
              <p className="text-sm text-slate-400 mt-1">
                Click on a job from the left panel
              </p>
            </div>
          ) : (
            <div className="space-y-4 animate-fade-in">
              {/* Job header */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="text-xl font-semibold text-slate-900">
                      {selectedJob.title}
                    </h2>
                    <p className="text-sm text-slate-500 mt-1 line-clamp-2">
                      {selectedJob.description}
                    </p>
                    {selectedJob.created_at && (
                      <p className="text-xs text-slate-400 mt-1.5 flex items-center gap-1">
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
                        Created {formatDate(selectedJob.created_at)} at{" "}
                        {formatTime(selectedJob.created_at)}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={handleScreen}
                    disabled={screening}
                    className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white text-sm font-semibold rounded-xl hover:from-indigo-700 hover:to-indigo-800 disabled:opacity-50 transition-all shadow-md shadow-indigo-500/25 cursor-pointer"
                  >
                    {screening ? (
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
                        Screening...
                      </>
                    ) : (
                      <>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="11" cy="11" r="8" />
                          <path d="M21 21l-4.35-4.35" />
                        </svg>
                        Screen All Resumes
                      </>
                    )}
                  </button>
                </div>

                {/* Mini stats */}
                {results && results.results && (
                  <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-4">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="text-indigo-600"
                        >
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                        </svg>
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {results.total_candidates}
                        </p>
                        <p className="text-[10px] text-slate-400">Candidates</p>
                      </div>
                    </div>
                    {avgScore !== null && (
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="text-amber-600"
                          >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {avgScore}
                          </p>
                          <p className="text-[10px] text-slate-400">
                            Avg Score
                          </p>
                        </div>
                      </div>
                    )}
                    {topScorer && (
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="text-emerald-600"
                          >
                            <path d="M6 9l6-7 6 7" />
                            <path d="M12 2v20" />
                          </svg>
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {topScorer.candidate_name}
                          </p>
                          <p className="text-[10px] text-slate-400">
                            Top Scorer ({topScorer.score})
                          </p>
                        </div>
                      </div>
                    )}
                    {reviewedCount > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="text-slate-500"
                          >
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {reviewedCount}/{results.results.length}
                          </p>
                          <p className="text-[10px] text-slate-400">Reviewed</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Search + Sort controls */}
              {results && results.results && results.results.length > 0 && (
                <div className="flex flex-col sm:flex-row gap-3">
                  {/* Search */}
                  <div className="relative flex-1">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <path d="M21 21l-4.35-4.35" />
                    </svg>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by name or date..."
                      className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 outline-none transition-all bg-white"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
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
                          <path d="M18 6L6 18" />
                          <path d="M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                  {/* Sort */}
                  <div className="relative">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    >
                      <path d="M3 6h18" />
                      <path d="M7 12h10" />
                      <path d="M10 18h4" />
                    </svg>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="appearance-none pl-8 pr-8 py-2 border border-slate-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 outline-none transition-all cursor-pointer text-slate-700"
                    >
                      <option value="score">Sort: Score</option>
                      <option value="name-asc">Sort: Name A-Z</option>
                      <option value="name-desc">Sort: Name Z-A</option>
                      <option value="time-new">Sort: Newest</option>
                      <option value="time-old">Sort: Oldest</option>
                    </select>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </div>
                </div>
              )}

              {/* Section labels */}
              {filteredAndSortedResults &&
                filteredAndSortedResults.length > 0 &&
                reviewedCount > 0 &&
                reviewedCount < (results?.results?.length ?? 0) && (
                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Needs Review
                    </span>
                    <span className="flex-1 h-px bg-slate-200" />
                  </div>
                )}

              {/* Results list */}
              {filteredAndSortedResults &&
              filteredAndSortedResults.length > 0 ? (
                <div className="space-y-4">
                  {filteredAndSortedResults.map((r, i) => {
                    const isReviewed = reviewedIds.has(r.id);
                    const prevReviewed =
                      i > 0
                        ? reviewedIds.has(filteredAndSortedResults[i - 1].id)
                        : true;
                    const showDivider = isReviewed && !prevReviewed;
                    return (
                      <div key={r.id}>
                        {showDivider && (
                          <div className="flex items-center gap-2 pb-3 pt-1">
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                              Reviewed
                            </span>
                            <span className="flex-1 h-px bg-slate-200" />
                          </div>
                        )}
                        <div
                          style={{ animationDelay: `${i * 60}ms` }}
                          className="animate-fade-in"
                        >
                          <ResultCard
                            result={r}
                            reviewed={isReviewed}
                            onFeedbackSubmitted={handleFeedbackSubmitted}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : results &&
                results.results &&
                results.results.length > 0 &&
                searchQuery.trim() ? (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-10 text-center">
                  <div className="mx-auto w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-slate-400"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <path d="M21 21l-4.35-4.35" />
                    </svg>
                  </div>
                  <p className="text-slate-500 font-medium">
                    No matches for "{searchQuery}"
                  </p>
                  <p className="text-sm text-slate-400 mt-1">
                    Try a different name or date
                  </p>
                  <button
                    onClick={() => setSearchQuery("")}
                    className="mt-3 text-sm text-indigo-600 hover:text-indigo-800 font-medium cursor-pointer"
                  >
                    Clear search
                  </button>
                </div>
              ) : results ? (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-12 text-center">
                  <div className="mx-auto w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-slate-400"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                  </div>
                  <p className="text-slate-500 font-medium">
                    No screening results yet
                  </p>
                  <p className="text-sm text-slate-400 mt-1">
                    Upload resumes and click "Screen All Resumes"
                  </p>
                </div>
              ) : (
                <div className="flex items-center justify-center py-12">
                  <svg
                    className="animate-spin w-6 h-6 text-indigo-500"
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
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
