// Run against a fresh local server. Invalid submissions cannot deliver mail.
const assert = require("node:assert/strict");
const base = process.env.TEST_URL || "http://localhost:3000";

async function run() {
  const { headers } = await fetch(base);
  assert.equal(headers.get("x-frame-options"), "DENY");
  assert.equal(headers.get("x-content-type-options"), "nosniff");
  assert.equal(headers.get("referrer-policy"), "strict-origin-when-cross-origin");
  console.log("Response headers passed");

  const example = {
    name: "Test",
    email: "user@example.org",
    subject: "Test",
    message: "Test message",
  };
  const cases = [
    { name: "" },
    { email: "invalid" },
    { name: "x".repeat(101) },
    { subject: "" },
    { message: "short" },
    { message: "" },
  ];
  for (const [index, values] of cases.entries()) {
    const response = await fetch(new URL("/api/contact", base), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...example, ...values }),
    });
    assert.equal(
      response.status,
      index < 5 ? 400 : 429,
      "Unexpected status on request " + (index + 1),
    );
  }
  console.log("Validation and rate limit passed");
}
run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
