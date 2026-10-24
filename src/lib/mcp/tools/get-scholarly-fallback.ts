import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { policyResponse } from "../citation-policy";
import { resolveScholarlyFallback } from "../scholarly";

export default defineTool({
  name: "get_scholarly_fallback",
  title: "Get a reviewed scholarly supplement",
  description:
    "Checks the library first, then returns a narrowly approved external research claim only for an exact supported topic: remote-work collaboration networks; hybrid-work retention and performance; videoconference communication overload. Not an open web search. Unknown topics or source IDs abstain. Never use a supported topic to justify an unrelated claim.",
  inputSchema: {
    topic: z
      .string()
      .trim()
      .min(1)
      .max(160)
      .describe("Exact supported topic, or a library topic to check first."),
    sourceId: z
      .string()
      .trim()
      .min(1)
      .max(100)
      .optional()
      .describe("Optional exact catalogue ID to retrieve; unknown or mismatched IDs fail closed."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ topic, sourceId }) =>
    policyResponse({ fallback: resolveScholarlyFallback(topic, sourceId) }),
});
