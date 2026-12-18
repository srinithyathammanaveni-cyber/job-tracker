import { useState, useEffect, useCallback } from "react";
import * as api from "./services/api";
import StatsBar from "./components/StatsBar";
import ApplicationForm from "./components/ApplicationForm";
import ApplicationList from "./components/ApplicationList";

export default function App() {
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({});
  const [status, setStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch the list and the counts together
  const load = useCallback(async () => {
    try {
      setError("");
      const [list, counts] = await Promise.all([
        api.getApplications({ status, q: search, sort }),
        api.getStats(),
      ]);
      setItems(list);
      setStats(counts);
    } catch (err) {
      setError("Could not load applications. Is the server running?");
    } finally {
      setLoading(false);
    }
  }, [status, search, sort]);

  // Re-fetch whenever filter/sort changes; debounce typing in the search box
  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  const handleSubmit = async (form) => {
    const body = { ...form };
    if (!body.appliedDate) delete body.appliedDate;
    if (editing) {
      await api.updateApplication(editing._id, body);
      setEditing(null);
    } else {
      await api.createApplication(body);
    }
    await load();
  };

  const handleStatusChange = async (item, newStatus) => {
    try {
      await api.updateApplication(item._id, { status: newStatus });
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete ${item.role} at ${item.company}?`)) return;
    try {
      await api.deleteApplication(item._id);
      if (editing?._id === item._id) setEditing(null);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="page">
      <header>
        <h1>Job application tracker</h1>
        <p>Keep every application, interview and offer in one place.</p>
      </header>

      <StatsBar stats={stats} active={status} onSelect={setStatus} />

      <div className="layout">
        <aside>
          <ApplicationForm editing={editing} onSubmit={handleSubmit} onCancel={() => setEditing(null)} />
        </aside>

        <main>
          <div className="toolbar">
            <input
              type="search"
              placeholder="Search company or role"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search applications"
            />
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort applications">
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="company">Company A to Z</option>
            </select>
          </div>

          {error && <p className="error" role="alert">{error}</p>}
          {loading ? (
            <p className="empty">Loading...</p>
          ) : (
            <ApplicationList
              items={items}
              onStatusChange={handleStatusChange}
              onEdit={setEditing}
              onDelete={handleDelete}
            />
          )}
        </main>
      </div>
    </div>
  );
}
