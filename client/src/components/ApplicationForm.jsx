import { useState, useEffect } from "react";
import { STATUSES } from "../services/api";

const empty = { company: "", role: "", status: "Applied", location: "", jobUrl: "", appliedDate: "", notes: "" };

// Used for both adding and editing: `editing` holds the item being edited (or null)
export default function ApplicationForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editing) {
      setForm({
        ...empty,
        ...editing,
        appliedDate: editing.appliedDate ? editing.appliedDate.slice(0, 10) : "",
      });
    } else {
      setForm(empty);
    }
    setError("");
  }, [editing]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    // Client-side check for a quick message; the server validates again
    if (!form.company.trim() || !form.role.trim()) {
      setError("Company and role are required.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await onSubmit(form);
      if (!editing) setForm(empty);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <h2>{editing ? "Edit application" : "Add application"}</h2>
      {error && <p className="error" role="alert">{error}</p>}

      <label>Company
        <input name="company" value={form.company} onChange={change} placeholder="Frigga Cloud" />
      </label>
      <label>Role
        <input name="role" value={form.role} onChange={change} placeholder="Software Developer Intern" />
      </label>
      <div className="row">
        <label>Status
          <select name="status" value={form.status} onChange={change}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label>Applied on
          <input type="date" name="appliedDate" value={form.appliedDate} onChange={change} />
        </label>
      </div>
      <label>Location
        <input name="location" value={form.location} onChange={change} placeholder="Hyderabad / Remote" />
      </label>
      <label>Job link
        <input name="jobUrl" value={form.jobUrl} onChange={change} placeholder="https://..." />
      </label>
      <label>Notes
        <textarea name="notes" rows="3" value={form.notes} onChange={change} />
      </label>

      <div className="actions">
        <button className="primary" disabled={saving}>{saving ? "Saving..." : editing ? "Save changes" : "Add application"}</button>
        {editing && <button type="button" className="ghost" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
