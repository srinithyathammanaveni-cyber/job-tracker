import { STATUSES } from "../services/api";

const fmt = (d) => (d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "");

export default function ApplicationList({ items, onStatusChange, onEdit, onDelete }) {
  if (items.length === 0) {
    return <p className="empty">No applications here yet. Add your first one using the form.</p>;
  }
  return (
    <ul className="list">
      {items.map((a) => (
        <li key={a._id} className="item" data-status={a.status}>
          <div className="item-main">
            <h3>{a.role}</h3>
            <p className="company">
              {a.company}{a.location ? `, ${a.location}` : ""}
            </p>
            <p className="meta">Applied {fmt(a.appliedDate)}</p>
            {a.notes && <p className="notes">{a.notes}</p>}
            {a.jobUrl && <a href={a.jobUrl} target="_blank" rel="noreferrer">View job posting</a>}
          </div>
          <div className="item-side">
            <select
              aria-label={`Status for ${a.role} at ${a.company}`}
              value={a.status}
              onChange={(e) => onStatusChange(a, e.target.value)}
            >
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <div className="actions">
              <button className="ghost" onClick={() => onEdit(a)}>Edit</button>
              <button className="danger" onClick={() => onDelete(a)}>Delete</button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
