# Source standard

Cognism gives people and connected agents the same principle library, with explicit boundaries around additional sources.

## Start with the library

Use `advise`, `search_principles` and `get_principle` before looking beyond the platform. Cite a principle by its code and name. Preserve its evidence label and relevant caution. A relevance match indicates topic coverage, not proof that the advice will work in this situation.

Library entries include research, practitioner frameworks and classical ideas. A reference attached to a principle is editorial attribution; its presence alone does not establish that it has been independently checked as academic evidence. Do not describe the whole library as peer-reviewed or experimentally proven.

## When coverage is missing

Call `get_scholarly_fallback` with a specific topic. The server checks the library first. It returns one of:

- `library_first`: relevant library coverage should be used first.
- `approved_fallback`: a source from the reviewed scholarly catalogue matches a supported topic.
- `abstain`: no reviewed source fits. Disclose the gap instead of inventing a citation.

The initial catalogue covers remote-work collaboration networks, hybrid-work retention and performance, and videoconference communication overload and fatigue. These are narrow reviewed areas, not a general academic search service.

Outside references must come from this catalogue and stay within its approved claim IDs to be approved by Cognism. Label each one "Scholarly supplement, outside the Cognism principle library" and include author/year, DOI, study type, review date and limitations. Arbitrary URLs, a prestigious domain, a DOI-shaped string, a journal name or an agent's recollection do not establish approval. Do not substitute forums, social posts, popular summaries or vendor claims for scholarly evidence.

## Check before citing

Use `validate_citations` with returned source IDs and, where relevant, the topic and claim identifier. The server checks Cognism principle codes/IDs or reviewed catalogue source IDs, approved claim IDs, supported scope and library-first eligibility. Unknown IDs and unsupported topic matches cannot be approved.

Validation does not verify the agent's prose, prove that a study supports every proposed claim, confirm live DOI resolution, or evaluate the full context of the user's decision. Read the returned source details and limitations. Keep findings within their studied population, design and outcome. Do not turn association into causation or a narrow result into a universal rule.

## Keep the answer honest

- Distinguish a principle from a research finding and from your own judgment.
- Include the source's limitations and the principle's caution where relevant.
- Challenge an assumption when it changes the advice.
- Say when coverage is partial or missing.
- Do not invent quotations, statistics, studies or source IDs.
- For medical, legal, financial or mental-health matters, disclose the scope limit and direct the user to appropriate qualified support.

## What this can enforce

The server controls its own outputs and which source IDs its validator accepts. All tools return the same `citation_policy` contract. A connected AI is instructed to apply that contract, but Cognism cannot prevent it from making other tool calls, adding an unapproved source or ignoring instructions.

Describe this as a source policy with server checks, not a guarantee that every answer from a connected agent is compliant. A plugin can distribute the tools and workflow; it does not change this boundary.

## Maintaining the catalogue

Before adding a fallback source, inspect its primary publication or authoritative institutional record. Record accurate bibliographic details, an enduring primary URL, study type, supported topics, limits and review provenance. Add explicit topic aliases and test both supported and unsupported requests. Approve the narrow source and scope, not its publisher's entire domain.

Update the catalogue and policy together. Re-run checks for unknown IDs, unrelated topics, fabricated references and library-first behavior. Never silently upgrade a principle's evidence label.
