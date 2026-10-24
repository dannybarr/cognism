import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { decks } from "../../../data/decks";
import { policyResponse } from "../citation-policy";

export default defineTool({
  name: "list_principles",
  title: "List principles",
  description:
    "Browse the full index: five sheets (Operations, Mastery, Command, Principles, Strategy), each split into phases, with every principle code and name. Optionally filter to one sheet.",
  inputSchema: {
    deck: z
      .string()
      .trim()
      .min(1)
      .max(100)
      .optional()
      .describe("Sheet name, e.g. Operations, Mastery, Command, Principles, Strategy."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ deck }) => {
    const chosen = deck ? decks.filter((d) => d.name.toLowerCase() === deck.toLowerCase()) : decks;
    const out = chosen.map((d) => ({
      deck: d.name,
      phases: d.phases.map((ph) => ({
        phase: ph.name,
        principles: ph.principles.map((p) => ({ id: p.id, code: p.code, name: p.name })),
      })),
    }));
    return policyResponse({ decks: out });
  },
});
