import test from "node:test";
import assert from "node:assert";
import request from "supertest";
import app from "../src/app.js";

test("GET / should return app message", async () => {
  const response = await request(app).get("/");

  assert.strictEqual(response.status, 200);
  assert.strictEqual(response.body.message, "CI/CD demo app is running");
});

test("GET /health should return ok", async () => {
  const response = await request(app).get("/health");

  assert.strictEqual(response.status, 200);
  assert.strictEqual(response.body.status, "ok");
});
test("GET /home should return ok", async () => {
  const response = await request(app).get("/health");

  assert.strictEqual(response.status, 200);
  assert.strictEqual(response.body.message, "Welcome to the Home page");
});
