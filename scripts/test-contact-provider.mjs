import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { POST } = require("../.next/server/app/api/contact/route.js").routeModule.userland;
process.env.RESEND_API_KEY = "test-credential";
process.env.CONTACT_FROM = "Portfolio <portfolio@example.com>";
let upstream = 200;
let sent;
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, options) => {
  assert.equal(url, "https://api.resend.com/emails");
  assert.equal(options.headers.Authorization, "Bearer test-credential");
  sent = JSON.parse(options.body);
  return new Response(JSON.stringify(upstream === 200 ? { id: "test-message" } : { error: "test" }), { status: upstream });
};

const inquiry = {
  name: "Test Visitor", email: "visitor@example.com", budget: "Still deciding",
  type: "Web application", message: "A valid portfolio inquiry to check the email integration.", company: "",
};
const request = () => new Request("http://localhost:3000/api/contact", {
  method: "POST",
  headers: { origin: "http://localhost:3000", "content-type": "application/json" },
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
  assert.match((await rejected.json()).error, /email draft/);
  console.log("Email payload, provider acceptance and recovery verified with a mocked provider.");
} finally {
  globalThis.fetch = realFetch;
}
