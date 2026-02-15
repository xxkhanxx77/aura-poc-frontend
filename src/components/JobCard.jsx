import { useState } from "react";
import ApplicationForm from "./ApplicationForm";

export default function JobCard({ job }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 overflow-hidden animate-fade-in">
      <div className="p-6 cursor-pointer" onClick={() => setOpen(!open)}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-semibold text-slate-900">
              {job.title}
            </h3>
            <p className="mt-1.5 text-sm text-slate-500 line-clamp-2 leading-relaxed">
              {job.description}
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {job.status}
            </span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>
        {(job.requirements || []).length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {job.requirements.map((r) => (
              <span
                key={r}
                className="px-2.5 py-1 bg-indigo-50 text-indigo-600 text-xs font-medium rounded-lg"
              >
                {r}
              </span>
            ))}
          </div>
        )}
      </div>
      {open && (
        <div className="border-t border-slate-100 p-6 bg-slate-50/50 animate-fade-in">
          <ApplicationForm job={job} />
        </div>
      )}
    </div>
  );
}
