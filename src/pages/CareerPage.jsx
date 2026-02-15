import { useState, useEffect } from "react";
import { getJobs } from "../api";
import JobCard from "../components/JobCard";

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 animate-pulse">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="h-6 bg-slate-200 rounded-lg w-2/3" />
          <div className="h-4 bg-slate-100 rounded-lg w-full mt-3" />
          <div className="h-4 bg-slate-100 rounded-lg w-4/5 mt-1.5" />
        </div>
        <div className="h-6 w-16 bg-slate-100 rounded-full" />
      </div>
      <div className="mt-4 flex gap-2">
        <div className="h-7 w-16 bg-slate-100 rounded-lg" />
        <div className="h-7 w-20 bg-slate-100 rounded-lg" />
        <div className="h-7 w-14 bg-slate-100 rounded-lg" />
      </div>
    </div>
  );
}

export default function CareerPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getJobs()
      .then((allJobs) => setJobs(allJobs.filter((j) => j.status === "active")))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <div className="mb-10 animate-fade-in">
        <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent leading-tight">
          Open Positions
        </h1>
        <p className="mt-3 text-lg text-slate-500 max-w-2xl leading-relaxed">
          Browse our open roles and submit your resume. Our AI will screen your
          application and provide instant feedback.
        </p>
        {!loading && jobs.length > 0 && (
          <span className="inline-flex items-center gap-1.5 mt-4 px-3 py-1 bg-indigo-50 text-indigo-600 text-sm font-medium rounded-full border border-indigo-100">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            {jobs.length} open position{jobs.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {/* Job list */}
      {loading ? (
        <div className="space-y-5">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-16 animate-fade-in">
          <div className="mx-auto w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-slate-400"
            >
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
            </svg>
          </div>
          <p className="text-slate-500 text-lg font-medium">
            No open positions right now
          </p>
          <p className="text-slate-400 text-sm mt-1">
            Check back later for new opportunities
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {jobs.map((job, i) => (
            <div
              key={job.id}
              style={{ animationDelay: `${i * 80}ms` }}
              className="animate-fade-in"
            >
              <JobCard job={job} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
