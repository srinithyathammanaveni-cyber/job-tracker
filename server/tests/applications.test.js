const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const app = require("../app");

let mongo;
beforeAll(async () => {
  mongo = await MongoMemoryServer.create(); // temporary in-memory MongoDB
  await mongoose.connect(mongo.getUri());
});
afterEach(async () => {
  await mongoose.connection.db.dropDatabase();
});
afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

const sample = { company: "Frigga Cloud", role: "Software Developer Intern" };

describe("Applications API", () => {
  test("creates an application (201) with default status", async () => {
    const res = await request(app).post("/api/applications").send(sample);
    expect(res.status).toBe(201);
    expect(res.body.status).toBe("Applied");
    expect(res.body._id).toBeDefined();
  });

  test("rejects missing company (400)", async () => {
    const res = await request(app).post("/api/applications").send({ role: "Dev" });
    expect(res.status).toBe(400);
    expect(res.body.errors[0].field).toBe("company");
  });

  test("rejects invalid status (400)", async () => {
    const res = await request(app).post("/api/applications").send({ ...sample, status: "Maybe" });
    expect(res.status).toBe(400);
  });

  test("lists and filters by status", async () => {
    await request(app).post("/api/applications").send(sample);
    await request(app).post("/api/applications").send({ ...sample, company: "Acme", status: "Offer" });
    const all = await request(app).get("/api/applications");
    const offers = await request(app).get("/api/applications?status=Offer");
    expect(all.body).toHaveLength(2);
    expect(offers.body).toHaveLength(1);
    expect(offers.body[0].company).toBe("Acme");
  });

  test("searches by company name", async () => {
    await request(app).post("/api/applications").send(sample);
    const res = await request(app).get("/api/applications?q=frigga");
    expect(res.body).toHaveLength(1);
  });

  test("updates an application", async () => {
    const { body } = await request(app).post("/api/applications").send(sample);
    const res = await request(app).put(`/api/applications/${body._id}`).send({ status: "Interview" });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("Interview");
  });

  test("returns 404 for a missing id and 400 for a malformed id", async () => {
    const missing = await request(app).get(`/api/applications/${new mongoose.Types.ObjectId()}`);
    const bad = await request(app).get("/api/applications/123");
    expect(missing.status).toBe(404);
    expect(bad.status).toBe(400);
  });

  test("deletes an application", async () => {
    const { body } = await request(app).post("/api/applications").send(sample);
    const del = await request(app).delete(`/api/applications/${body._id}`);
    expect(del.status).toBe(200);
    const again = await request(app).get(`/api/applications/${body._id}`);
    expect(again.status).toBe(404);
  });

  test("returns stats per status", async () => {
    await request(app).post("/api/applications").send(sample);
    await request(app).post("/api/applications").send({ ...sample, status: "Offer" });
    const res = await request(app).get("/api/applications/stats");
    expect(res.body.total).toBe(2);
    expect(res.body.Applied).toBe(1);
    expect(res.body.Offer).toBe(1);
    expect(res.body.Rejected).toBe(0);
  });
});
