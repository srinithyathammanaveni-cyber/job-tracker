const Application = require("../models/Application");

// Wraps async handlers so thrown errors go to the error middleware
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// GET /api/applications?status=Applied&q=google&sort=newest|oldest|company
exports.getApplications = asyncHandler(async (req, res) => {
  const { status, q, sort = "newest" } = req.query;
  const filter = {};
  if (status && status !== "All") filter.status = status;
  if (q) {
    const safe = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // escape regex chars
    filter.$or = [{ company: new RegExp(safe, "i") }, { role: new RegExp(safe, "i") }];
  }
  const sortMap = { newest: { appliedDate: -1 }, oldest: { appliedDate: 1 }, company: { company: 1 } };
  const items = await Application.find(filter).sort(sortMap[sort] || sortMap.newest);
  res.json(items);
});

// GET /api/applications/stats -> { total, Wishlist: 1, Applied: 3, ... }
exports.getStats = asyncHandler(async (req, res) => {
  const rows = await Application.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]);
  const stats = { total: 0 };
  Application.schema.path("status").enumValues.forEach((s) => (stats[s] = 0));
  rows.forEach((r) => {
    stats[r._id] = r.count;
    stats.total += r.count;
  });
  res.json(stats);
});

// GET /api/applications/:id
exports.getApplication = asyncHandler(async (req, res) => {
  const item = await Application.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Application not found" });
  res.json(item);
});

// POST /api/applications
exports.createApplication = asyncHandler(async (req, res) => {
  const item = await Application.create(req.body);
  res.status(201).json(item);
});

// PUT /api/applications/:id
exports.updateApplication = asyncHandler(async (req, res) => {
  const item = await Application.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!item) return res.status(404).json({ message: "Application not found" });
  res.json(item);
});

// DELETE /api/applications/:id
exports.deleteApplication = asyncHandler(async (req, res) => {
  const item = await Application.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: "Application not found" });
  res.json({ message: "Application deleted" });
});
