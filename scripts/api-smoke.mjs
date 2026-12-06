"use strict";

import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const handler = require("../api/guide.js");

function makeResponse() {
  return {
    statusCode: 200,
    headers: {},
    body: "",
    setHeader(name, value) { this.headers[name.toLowerCase()] = value; return this; },
    status(code) { this.statusCode = code; return this; },
    end(body = "") { this.body = body; this.ended = true; return this; }
  };
}

async function call(req) {
  const res = makeResponse();
  await handler(req, res);
  let payload = null;
  try { payload = res.body ? JSON.parse(res.body) : null; } catch {}
  return { res, payload };
}

async function main() {
  const oldFetch = global.fetch;
  const oldKey = process.env.GEMINI_API_KEY;
  const oldModel = process.env.GEMINI_MODEL;

  try {
    const preflight = await call({ method: "OPTIONS", headers: { origin: "https://ali-abid-ai.github.io" } });
    assert.equal(preflight.res.statusCode, 204, "Allowed CORS preflight should succeed");
    assert.equal(preflight.res.headers["access-control-allow-origin"], "https://ali-abid-ai.github.io");

    const blockedPreflight = await call({ method: "OPTIONS", headers: { origin: "https://example.invalid" } });
    assert.equal(blockedPreflight.res.statusCode, 403, "Unknown CORS origin should be rejected");

    const blockedPost = await call({ method: "POST", headers: { origin: "https://example.invalid" }, body: { question: "Hello" } });
    assert.equal(blockedPost.res.statusCode, 403, "Unknown POST origin should be rejected");

    const wrongMethod = await call({ method: "GET", headers: { origin: "https://ali-abid-ai.github.io" } });
    assert.equal(wrongMethod.res.statusCode, 405, "Unsupported methods should be rejected");
    assert.equal(wrongMethod.res.headers.allow, "POST, OPTIONS");

    delete process.env.GEMINI_API_KEY;
    const emptyQuestion = await call({ method: "POST", headers: { "x-forwarded-for": "192.0.2.10" }, body: { question: "  " } });
    assert.equal(emptyQuestion.res.statusCode, 400, "Empty questions should be rejected");

    const notConfigured = await call({ method: "POST", headers: { "x-forwarded-for": "192.0.2.11" }, body: { question: "What is this portfolio?" } });
    assert.equal(notConfigured.res.statusCode, 503, "Missing server-side key should return a safe configuration message");

    process.env.GEMINI_API_KEY = "test-only-key";
    process.env.GEMINI_MODEL = "gemini-test-model";
    let upstreamRequest;
    global.fetch = async (url, options) => {
      upstreamRequest = { url, options, body: JSON.parse(options.body) };
      return { ok: true, status: 200, json: async () => ({ candidates: [{ content: { parts: [{ text: "A safe test answer." }] } }] }) };
    };
    const history = Array.from({ length: 10 }, (_, index) => ({ role: index % 2 ? "guide" : "user", text: "h".repeat(900) }));
    const success = await call({
      method: "POST",
      headers: { origin: "https://ali-abid-ai.github.io", "x-forwarded-for": "192.0.2.12" },
      body: { question: "q".repeat(800), history }
    });
    assert.equal(success.res.statusCode, 200, "Configured AI request should succeed");
    assert.equal(success.payload.answer, "A safe test answer.");
    assert.equal(success.payload.mode, "ai");
    assert.equal(upstreamRequest.body.contents.length, 9, "Only the latest eight history messages plus the question should be sent");
    assert.equal(upstreamRequest.body.contents.at(-1).parts[0].text.length, 500, "Question length should be capped");
    assert.equal(upstreamRequest.body.contents[0].parts[0].text.length, 700, "History message length should be capped");
    assert.match(upstreamRequest.url, /gemini-test-model/);
    assert.match(upstreamRequest.url, /key=test-only-key/);
    assert.equal(upstreamRequest.body.systemInstruction.parts[0].text.includes("Never invent achievements"), true);

    global.fetch = async () => ({ ok: false, status: 429, json: async () => ({}) });
    const busy = await call({ method: "POST", headers: { "x-forwarded-for": "192.0.2.13" }, body: { question: "Try again" } });
    assert.equal(busy.res.statusCode, 429, "Upstream rate limits should be returned as a retryable response");

    global.fetch = async () => { throw new Error("simulated timeout"); };
    const timeout = await call({ method: "POST", headers: { "x-forwarded-for": "192.0.2.14" }, body: { question: "Try again" } });
    assert.equal(timeout.res.statusCode, 504, "Upstream failures should return a safe timeout response");

    delete process.env.GEMINI_API_KEY;
    for (let i = 0; i < 12; i++) {
      const limited = await call({ method: "POST", headers: { "x-forwarded-for": "198.51.100.7" }, body: { question: "Hello" } });
      assert.equal(limited.res.statusCode, 503);
    }
    const rateLimited = await call({ method: "POST", headers: { "x-forwarded-for": "198.51.100.7" }, body: { question: "Hello" } });
    assert.equal(rateLimited.res.statusCode, 429, "Per-instance request limit should reject the thirteenth request");

    console.log("AI Guide API smoke tests passed: CORS, methods, validation, missing key, request limits, safe errors and mocked Gemini success.");
  } finally {
    global.fetch = oldFetch;
    if (oldKey === undefined) delete process.env.GEMINI_API_KEY; else process.env.GEMINI_API_KEY = oldKey;
    if (oldModel === undefined) delete process.env.GEMINI_MODEL; else process.env.GEMINI_MODEL = oldModel;
  }
}

main().catch(error => {
  console.error("AI Guide API smoke tests failed:", error);
  process.exitCode = 1;
});
