const request = require("supertest");
const app = require("../src/api");

describe("Compliance API", () => {

  test("Blocks EU minor", async () => {
    const res = await request(app)
      .post("/api/v1/compliance/check")
      .send({
        region: "EU",
        age: 16
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.Action).toBe("BLOCK_SALE");
  });

  test("Requires COPPA consent", async () => {
    const res = await request(app)
      .post("/api/v1/compliance/check")
      .send({
        region: "US",
        age: 10
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.Action).toBe("CONSENT_REQUIRED");
  });

});