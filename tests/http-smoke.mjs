import assert from "node:assert/strict";

// Run against a separately started local preview or an explicitly chosen host.
const base = process.env.COGNISM_TEST_URL ?? "http://127.0.0.1:4317";
let requestId = 0;
let session;
async function rpc(method, params) {
  const response = await fetch(`${base}/mcp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      ...(session ? { "Mcp-Session-Id": session } : {}),
    },
    body: JSON.stringify({ jsonrpc: "2.0", id: ++requestId, method, params }),
    signal: AbortSignal.timeout(30000),
  });
  assert.equal(response.status, 200, `${method}: HTTP ${response.status}`);
  session = response.headers.get("mcp-session-id") ?? session;
  const text = await response.text();
  const payload = response.headers.get("content-type")?.includes("text/event-stream")
    ? JSON.parse(
        text
          .split("\n")
          .find((line) => line.startsWith("data: "))
          .slice(6),
      )
    : JSON.parse(text);
  assert.equal(payload.error, undefined, JSON.stringify(payload.error));
  return payload.result;
}
const initialized = await rpc("initialize", {
  protocolVersion: "2025-03-26",
  capabilities: {},
  clientInfo: { name: "cognism-launch-check", version: "1.0.0" },
});
assert.equal(initialized.serverInfo.name, "cognism");
const { tools } = await rpc("tools/list", {});
assert.equal(tools.length, 6);
const cases = [
  ["advise", { situation: "Prepare for salary negotiation", topics: ["negotiation"] }],
  ["search_principles", { query: "negotiation" }],
  ["get_principle", { idOrCode: "N-06" }],
  ["list_principles", {}],
  ["get_scholarly_fallback", { topic: "hybrid work retention" }],
  ["validate_citations", { citations: [{ sourceId: "N-06" }] }],
];
for (const [name, args] of cases) {
  const result = await rpc("tools/call", { name, arguments: args });
  assert.notEqual(result.isError, true, name);
  const data = result.structuredContent ?? JSON.parse(result.content[0].text);
  assert.equal(data.citation_policy.version, "2026-10-24.1", name);
  if (name === "get_scholarly_fallback") assert.equal(data.fallback.status, "approved_fallback");
  console.log(`PASS ${name}`);
}
const denied = await rpc("tools/call", {
  name: "get_scholarly_fallback",
  arguments: { topic: "hybrid work retention", sourceId: "invented" },
});
assert.equal(denied.structuredContent.fallback.status, "abstain");
const oversized = await rpc("tools/call", {
  name: "advise",
  arguments: { situation: "x".repeat(6001) },
});
assert.equal(oversized.isError, true);
const page = await fetch(base, { signal: AbortSignal.timeout(30000) });
assert.equal(page.status, 200);
const html = await page.text();
assert.ok(html.includes("Better judgment when it matters"));
const card = await fetch(`${base}/social-card.png`);
assert.equal(card.status, 200);
assert.match(card.headers.get("content-type"), /image\/png/);
console.log(
  "PASS initialize, discovery, six tools, invented-source rejection, input limit, page and social card",
);
