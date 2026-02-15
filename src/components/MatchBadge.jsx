const styles = {
  strong: "bg-emerald-50 text-emerald-700 border-emerald-200",
  partial: "bg-amber-50 text-amber-700 border-amber-200",
  none: "bg-red-50 text-red-700 border-red-200",
};

const dotStyles = {
  strong: "bg-emerald-500",
  partial: "bg-amber-500",
  none: "bg-red-500",
};

export default function MatchBadge({ label, value }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border ${
        styles[value] || styles.none
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${dotStyles[value] || dotStyles.none}`}
      />
      {label}: {value ? value.charAt(0).toUpperCase() + value.slice(1) : "None"}
    </span>
  );
}
