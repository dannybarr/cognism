# Cognism launch notes

Draft material for review. Nothing in this file has been published.

## Positioning

Cognism is a pocket field guide for the moments that matter, and a source standard for the AI helping you prepare.

Use the website before a difficult conversation, negotiation, meeting or career decision. Connect the same library to an AI agent through MCP to retrieve named principles, evidence labels and practical cautions.

The promise is traceable advice with clear limits. Avoid claims that Cognism makes an agent smarter than a person, guarantees correct advice, or can control every citation a connected agent produces.

## X launch draft

### Main post

I built Cognism for the conversation you can't afford to wing.

A pocket guide to negotiation, conflict, decisions and leadership. Connect it to your AI through MCP for named principles, evidence labels and cautions.

Try it: https://cognism.lovable.app

### Reply: show a situation

Your manager wants another project delivered this month. The team is already stretched.

Ask: "Help me prepare a conversation about priorities without sounding defensive. Use Cognism, cite the principles, and challenge my assumptions."

Show the tool call, the sources and the practical opening line in the demo.

### Reply: explain the standard

Cognism starts with its own principle library. When coverage is missing, its source policy sets boundaries for academic evidence and asks the agent to disclose gaps.

Research findings, practitioner frameworks and personal judgment should be labelled separately.

### Reply: invite useful feedback

What conversation would you use it for first?

Try the guide or connect the MCP server, then tell me what was missing. I want the next version shaped by real situations.

## Demo and release checks

- Record one real workflow: open the site, find a principle, connect MCP, run the preparation prompt, and open the source behind the answer.
- Use sample workplace details. Do not include private colleague or client information.
- Publish only after checking the live website and MCP endpoint serve the intended revision.
- Check mobile navigation, search, evidence labels, copy buttons, reference links and social preview images.
- Confirm the source policy explains the difference between server validation and the connected agent following instructions.
- Test a covered situation, a coverage gap, a disallowed source and a citation with incomplete metadata.
- Track visits, successful connection attempts and feedback if measurement exists. Do not claim these are currently instrumented.
- Publish the post and follow-up replies only when Danny explicitly requests it. No reach or virality outcome is guaranteed.

## Plugin distribution recommendation

Recommendation: launch the website and MCP together, then add a plugin as another way to discover and install the same product. The website remains the shareable X destination and human field guide; MCP supplies the agent tools; a plugin packages access and, optionally, a reusable preparation workflow.

Verified against official OpenAI documentation on 24 October 2026:

- ChatGPT and Codex share a public plugin directory. A personal plugin can be created from an existing MCP server; custom UI is optional. [Plugin quickstart](https://developers.openai.com/plugins/quickstart)
- A distributable package can contain skills and remote MCP connections. A plugin does not replace the hosted service. [Package guide](https://developers.openai.com/plugins/build/plugins)
- Public publication requires a package, verified developer identity, server domain verification, automated checks and review. Approval precedes publication. Hosted MCP endpoints must be stable and publicly reachable over HTTPS. [Submission guide](https://developers.openai.com/plugins/deploy/submission)

Do not make an X launch depend on directory approval. First validate Cognism's live MCP with early users, then prepare a plugin submission using the same endpoint. Choose the enduring endpoint before submission: the current OpenAI guide says changes to a published MCP server URL require support.

No plugin package, submission or listing has been created as part of this cleanup. A listing is not a guarantee that the host will always call Cognism or follow its citation policy.
