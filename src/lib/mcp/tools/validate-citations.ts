import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { policyResponse } from "../citation-policy";
import { validateCitations } from "../scholarly";

export default defineTool({
  name: "validate_citations",
  title: "Check citation identifiers and approved claims",
  description:
    "Checks submitted Cognism codes/IDs or approved scholarly source/topic/claim IDs. Rejects unknown and mismatched records and applies library-first checks. Does not verify arbitrary prose, quotes, entailment or final-answer compliance.",
  inputSchema: {
    citations: z
      .array(
        z
          .object({
            sourceId: z.string().trim().min(1).max(100),
            topic: z.string().trim().min(1).max(160).optional(),
            claimId: z.string().trim().min(1).max(100).optional(),
          })
          .strict(),
      )
      .min(1)
      .max(20),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ citations }) => policyResponse({ validation: validateCitations(citations) }),
});
