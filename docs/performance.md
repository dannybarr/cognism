# Quick performance check

Measured locally on 24 October 2026 with Node.js 24.15.0 on Windows. Run `npm run build`, then `node tests/performance.mjs` to repeat the check.

The benchmark invokes the built production worker handler directly. Each MCP tool is warmed once, then receives 30 sequential requests including response serialization.

| Production handler operation | Observed 95th percentile |
| ---------------------------- | -----------------------: |
| Principle search             |                  6.88 ms |
| Situation advice             |                 11.88 ms |
| Scholarly fallback           |                  5.03 ms |
| Citation validation          |                  2.36 ms |

Module import plus the first homepage response took approximately 229 ms in this run. The two production JavaScript assets total approximately 272 KB compressed with gzip; the stylesheet is approximately 15 KB with gzip.

These are local server measurements, not public-network timings, browser Core Web Vitals, cold edge-worker measurements, or concurrency/load-test results. They show no material server-processing bottleneck for the sampled requests. Real-user performance still depends on hosting, network, browser, fonts and asset delivery.

Nine functional regression tests, TypeScript checking, scoped lint and the Lovable production build also pass. Production publication must be checked separately from Git synchronization.
