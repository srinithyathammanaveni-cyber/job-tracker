// In dev, Vite proxies /api. In production, VITE_API_URL points to the deployed backend.
const API_URL = (import.meta.env.VITE_API_URL || "https://job-tracker-qax5.onrender.com").replace(/\/$/, "");
const BASE = `${API_URL}/api/applications`;

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = data.errors ? data.errors.map((e) => e.message).join(", ") : data.message;
    throw new Error(detail || "Something went wrong");
  }
  return data;
}

export const STATUSES = ["Wishlist", "Applied", "Interview", "Offer", "Rejected"];

export const getApplications = ({ status = "All", q = "", sort = "newest" } = {}) => {
  const params = new URLSearchParams({ status, q, sort });
  return request(`${BASE}?${params}`);
};
export const getStats = () => request(`${BASE}/stats`);
export const createApplication = (body) => request(BASE, { method: "POST", body: JSON.stringify(body) });
export const updateApplication = (id, body) =>
  request(`${BASE}/${id}`, { method: "PUT", body: JSON.stringify(body) });
export const deleteApplication = (id) => request(`${BASE}/${id}`, { method: "DELETE" });