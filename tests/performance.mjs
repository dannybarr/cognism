import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { performance } from "node:perf_hooks";

// Measures the built production handler in-process, without network/edge latency.
// This is a server regression check, not a browser Core Web Vitals assessment.
const started = performance.now();
const app = (await import("../.output/server/index.mjs")).default;
const context = { waitUntil() {}, passThroughOnException() {} };
const home = await app.fetch(new Request("https://cognism.lovable.app/"), {}, context);
assert.equal(home.status, 200);
assert.match(await home.text(), /Better judgment when it matters/);
const coldPageMs = performance.now() - started;
let id = 0;
async function call(name, args) {
  const response = await app.fetch(
    new Request("https://cognism.lovable.app/mcp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: ++id,
        method: "tools/call",
        params: { name, arguments: args },
      }),
    }),
    {},
    context,
  );
  assert.equal(response.status, 200);
  const raw = await response.text();
  const payload = response.headers.get("content-type")?.includes("text/event-stream")
    ? JSON.parse(
        raw
          .split("\n")
          .find((line) => line.startsWith("data: "))
          .slice(6),
      )
    : JSON.parse(raw);
  assert.equal(payload.error, undefined);
  assert.notEqual(payload.result.isError, true);
  return payload.result;
}
const scenarios = [
  ["search_principles", { query: "managing up priorities workload" }],
  [
    "advise",
    {
      situation: "Discuss priorities with my manager",
      topics: ["managing up", "priorities", "workload"],
    },
  ],
  ["get_scholarly_fallback", { topic: "hybrid work retention" }],
  ["validate_citations", { citations: [{ sourceId: "N-06" }] }],
];
const measurements = [];
for (const [name, args] of scenarios) {
  await call(name, args);
  const samples = [];
  for (let n = 0; n < 30; n++) {
    const start = performance.now();
    await call(name, args);
    samples.push(performance.now() - start);
  }
  samples.sort((a, b) => a - b);
  measurements.push({
    tool: name,
    samples: samples.length,
    medianMs: +((samples[14] + samples[15]) / 2).toFixed(2),
    p95Ms: +samples[28].toFixed(2),
  });
}
const assets = [];
for (const name of await readdir(new URL("../.output/public/assets/", import.meta.url))) {
  if (!/\.(js|css)$/.test(name)) continue;
  const bytes = await readFile(new URL(`../.output/public/assets/${name}`, import.meta.url));
  assets.push({ name, bytes: bytes.length, gzipBytes: gzipSync(bytes).length });
}
console.log(
  "PERFORMANCE_REPORT=" +
    JSON.stringify({
      environment: { node: process.version, platform: process.platform },
      method:
        "Local production handler; 30 sequential warm requests per tool. Includes response serialization. Excludes edge/network latency and browser rendering; not a throughput or concurrency claim.",
      coldPageMs: +coldPageMs.toFixed(2),
      measurements,
      assets,
    }),
);
