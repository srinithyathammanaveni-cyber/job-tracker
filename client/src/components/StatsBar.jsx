import { STATUSES } from "../services/api";

// Counts per status; clicking one filters the list
export default function StatsBar({ stats, active, onSelect }) {
  const items = ["All", ...STATUSES];
  return (
    <nav className="stats" aria-label="Filter by status">
      {items.map((s) => (
        <button
          key={s}
          className={`stat ${active === s ? "active" : ""}`}
          data-status={s}
          onClick={() => onSelect(s)}
        >
          <span className="stat-count">{s === "All" ? stats.total ?? 0 : stats[s] ?? 0}</span>
          <span className="stat-label">{s}</span>
        </button>
      ))}
    </nav>
  );
}
