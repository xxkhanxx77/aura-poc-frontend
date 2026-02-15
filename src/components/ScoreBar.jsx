export default function ScoreBar({ score }) {
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (score / 100) * circumference;

  const color = score >= 75 ? "#22C55E" : score >= 50 ? "#EAB308" : "#EF4444";
  const bgColor =
    score >= 75
      ? "text-emerald-600"
      : score >= 50
        ? "text-amber-600"
        : "text-red-600";

  return (
    <div className="relative w-20 h-20 flex-shrink-0">
      <svg
        width="80"
        height="80"
        viewBox="0 0 88 88"
        className="animate-score-fill"
      >
        <circle
          cx="44"
          cy="44"
          r="40"
          fill="none"
          stroke="#F1F5F9"
          strokeWidth="6"
        />
        <circle
          cx="44"
          cy="44"
          r="40"
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 44 44)"
          className="transition-[stroke-dashoffset] duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-xl font-bold ${bgColor}`}>{score}</span>
        <span className="text-[10px] text-slate-400 -mt-0.5">/100</span>
      </div>
    </div>
  );
}
