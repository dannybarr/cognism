import { scholarlyFallback } from "../../data/scholarly-fallback";
import { allPrinciples, toSummaryJson } from "./data";
import { phraseMatches } from "./rank";

const normalize = (text: string) =>
  text
    .trim()
    .toLowerCase()
    .replace(/[-\s]+/g, " ");

/** Checks the actual library before allowing a bounded catalogue claim. */
export const resolveScholarlyFallback = (topic: string, sourceId?: string) => {
  const source = scholarlyFallback.find((entry) =>
    [entry.topic, ...entry.aliases].some((alias) => normalize(alias) === normalize(topic)),
  );
  const matches = allPrinciples().filter(({ p, phase }) =>
    phraseMatches(source?.libraryQuery ?? topic, p, phase),
  );
  const library = matches.slice(0, 3).map(({ p, deck, phase }) => toSummaryJson(p, deck, phase));
  if (library.length) {
    return {
      status: "library_first" as const,
      topic,
      library,
      sources: [],
      reason:
        "The library has lexical matches for this scope. Read those principles first; external fallback is withheld by this tool.",
    };
  }
  if (!source || (sourceId !== undefined && source.id !== sourceId)) {
    return {
      status: "abstain" as const,
      topic,
      library: [],
      sources: [],
      reason:
        "No approved scholarly source for this exact topic and identifier. Do not invent a citation or substitute a general web source.",
    };
  }
  return {
    status: "approved_fallback" as const,
    topic: source.topic,
    library: [],
    sources: [{ ...source, citation_status: "reviewed_scholarly_supplement" as const }],
    reason:
      "No lexical library match for this defined scope. Cite only the approved claim, label it outside the principle library, and retain its limitations. This does not establish relevance to the user's entire conversation.",
  };
};

export interface CitationSubmission {
  sourceId: string;
  topic?: string | undefined;
  claimId?: string | undefined;
}

export const validateCitations = (citations: CitationSubmission[]) => {
  const library = allPrinciples();
  const results = citations.map((item) => {
    const principle = library.find(({ p }) =>
      [p.id.toLowerCase(), p.code.toLowerCase()].includes(item.sourceId.toLowerCase()),
    );
    if (principle) {
      return {
        sourceId: item.sourceId,
        valid: item.claimId === undefined && item.topic === undefined,
        kind: "library_principle",
        reason:
          item.claimId || item.topic
            ? "Library citations accept a principle code or ID only; claim/topic fields are reserved for scholarly supplements."
            : "Known library principle. Preserve its evidence grade; this does not verify your prose or turn editorial references into verified academic sources.",
      };
    }
    if (!item.topic || !item.claimId)
      return {
        sourceId: item.sourceId,
        valid: false,
        kind: "unknown",
        reason: "External citations require an approved sourceId, topic and claimId.",
      };
    const resolved = resolveScholarlyFallback(item.topic, item.sourceId);
    const source = resolved.sources[0];
    const valid = resolved.status === "approved_fallback" && source?.claim.id === item.claimId;
    return {
      sourceId: item.sourceId,
      valid,
      kind: "scholarly_supplement",
      reason: valid
        ? "Approved identifier and bounded claim for this topic. Include the supplied limitation and scholarly-supplement label. Arbitrary answer prose has not been checked."
        : "Unknown/mismatched source or claim, unsupported topic, or a library-first restriction. Abstain from the proposed external citation.",
    };
  });
  return {
    valid: results.length > 0 && results.every((result) => result.valid),
    scope:
      "Identifier and approved claim membership only; no final-answer or semantic verification.",
    results,
  };
};
