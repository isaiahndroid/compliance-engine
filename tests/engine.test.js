const { evaluateRules } = require("../src/engine");

describe("Rule Engine", () => {

  test("Blocks EU minor under GDPR", () => {

    const result = evaluateRules({
      region: "EU",
      age: 16
    });

    expect(result.Action).toBe("BLOCK_SALE");

  });

  test("Requires COPPA consent", () => {

    const result = evaluateRules({
      region: "US",
      age: 10
    });

    expect(result.Action).toBe("CONSENT_REQUIRED");

  });

  test("Allows when no rules match", () => {

    const result = evaluateRules({
      region: "US",
      age: 30
    });

    expect(result.Action).toBe("ALLOW");

  });

});