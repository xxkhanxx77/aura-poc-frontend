import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  const link = (to, label) => (
    <Link
      to={to}
      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
        pathname === to
          ? "bg-indigo-50 text-indigo-700 font-semibold"
          : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="sticky top-0 z-50 mx-4 mt-3 rounded-2xl bg-white/80 backdrop-blur-lg border border-slate-200/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-5 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            className="transition-transform duration-200 group-hover:scale-110"
          >
            <defs>
              <linearGradient
                id="aura-grad"
                x1="0"
                y1="0"
                x2="28"
                y2="28"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#6366F1" />
                <stop offset="1" stopColor="#A855F7" />
              </linearGradient>
            </defs>
            <circle
              cx="14"
              cy="14"
              r="12"
              fill="url(#aura-grad)"
              opacity="0.15"
            />
            <circle
              cx="14"
              cy="14"
              r="7"
              fill="url(#aura-grad)"
              opacity="0.4"
            />
            <circle cx="14" cy="14" r="3.5" fill="url(#aura-grad)" />
          </svg>
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Aura
          </span>
        </Link>
        <div className="flex gap-1">
          {link("/", "Careers")}
          {link("/admin", "Admin")}
        </div>
      </div>
    </nav>
  );
}
