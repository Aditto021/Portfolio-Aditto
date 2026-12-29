import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { POST } = require("../.next/server/app/api/contact/route.js").routeModule.userland;
process.env.RESEND_API_KEY = "test-credential";
process.env.CONTACT_FROM = "Portfolio <portfolio@example.com>";
let upstream = 200;
let sent;
const retryKey = "622c9db1-c065-459b-bfc7-8600f3230086";
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, options) => {
  assert.equal(url, "https://api.resend.com/emails");
  assert.equal(options.headers.get("Authorization"), "Bearer test-credential");
  assert.equal(options.headers.get("Idempotency-Key"), "portfolio/" + retryKey);
  sent = JSON.parse(options.body);
  return new Response(JSON.stringify(upstream === 200 ? { id: "test-message" } : { error: "test" }), { status: upstream });
};

const inquiry = {
  name: "Test Visitor", email: "visitor@example.com", budget: "Still deciding",
  type: "Web application", message: "A valid portfolio inquiry to check the email integration.", company: "",
};
const request = () => new Request("http://localhost:3000/api/contact", {
  method: "POST",
  headers: { origin: "http://localhost:3000", "content-type": "application/json", "Idempotency-Key": retryKey },
  body: JSON.stringify(inquiry),
});

try {
  const accepted = await POST(request());
  assert.equal(accepted.status, 200);
  assert.equal((await accepted.json()).accepted, true);
  assert.deepEqual(sent.to, ["tanviraditto92@gmail.com"]);
  assert.equal(sent.reply_to, inquiry.email);
  assert.ok(sent.text.includes(inquiry.message));
  upstream = 429;
  const rejected = await POST(request());
  assert.equal(rejected.status, 502);
  assert.match((await rejected.json()).error, /try again/i);
  delete process.env.RESEND_API_KEY;
  const unconfigured = await POST(request());
  assert.equal(unconfigured.status, 503);
  assert.match((await unconfigured.json()).error, /currently unavailable/i);
  console.log("Recipient, reply address, retry key, and email service responses verified with a mocked provider.");
} finally {
  globalThis.fetch = realFetch;
}
