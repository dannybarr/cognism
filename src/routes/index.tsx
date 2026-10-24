import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { Principle, Phase } from "@/data/principles";
import { decks, totalPrinciples } from "@/data/decks";
import { evidenceFor, evidenceLevels } from "@/data/evidence";
import { referencesFor } from "@/data/references";
import brainEngraving from "@/assets/brain-engraving.png.asset.json";
import iconLightbulb from "@/assets/icon-lightbulb.png.asset.json";
import iconOwl from "@/assets/icon-owl.png.asset.json";
import iconChessKnight from "@/assets/icon-chess-knight.png.asset.json";
import iconCompass from "@/assets/icon-compass.png.asset.json";
import iconEye from "@/assets/icon-eye.png.asset.json";
import iconHourglass from "@/assets/icon-hourglass.png.asset.json";
import iconQuill from "@/assets/icon-quill.png.asset.json";
import iconMagnifier from "@/assets/icon-magnifier.png.asset.json";
import iconKey from "@/assets/icon-key.png.asset.json";
import iconTelescope from "@/assets/icon-telescope.png.asset.json";

const TITLE = "Cognism | Better judgment when it matters";
const DESCRIPTION =
  "A pocket guide to difficult conversations, business decisions and professional life. Explore curated principles, or connect your AI to the same library with source details and evidence labels.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://cognism.lovable.app/social-card.png" },
      {
        property: "og:image:alt",
        content: "Cognism. Better judgment when it matters. Principles for you and your AI.",
      },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://cognism.lovable.app/social-card.png" },
      {
        name: "twitter:image:alt",
        content: "Cognism. Better judgment when it matters. Principles for you and your AI.",
      },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: Schematic,
});

const backdropItems: { src: string; className: string }[] = [
  { src: brainEngraving.url, className: "bd-brain" },
  { src: iconCompass.url, className: "bd-compass" },
  { src: iconLightbulb.url, className: "bd-lightbulb" },
  { src: iconEye.url, className: "bd-eye" },
  { src: iconOwl.url, className: "bd-owl" },
  { src: iconChessKnight.url, className: "bd-chess" },
  { src: iconHourglass.url, className: "bd-hourglass" },
  { src: iconQuill.url, className: "bd-quill" },
  { src: iconMagnifier.url, className: "bd-magnifier" },
  { src: iconKey.url, className: "bd-key" },
  { src: iconTelescope.url, className: "bd-telescope" },
];

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

function PrincipleList({
  principles,
  activeId,
  onSelect,
  twoCol = false,
}: {
  principles: Principle[];
  activeId: string;
  onSelect: (p: Principle) => void;
  twoCol?: boolean;
}) {
  return (
    <div className={twoCol ? "principle-twocol" : ""}>
      {principles.map((p) => {
        const active = p.id === activeId;
        return (
          <button
            key={p.id}
            type="button"
            aria-pressed={active}
            className={`principle-item mono ${active ? "active" : ""}`}
            onClick={() => onSelect(p)}
          >
            <span className="principle-code">{p.code}</span>
            <span
              className={`principle-name ${twoCol ? "truncate" : ""}`}
              title={twoCol ? p.name : undefined}
            >
              {p.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function PhaseGroup({
  phase,
  activeId,
  onSelect,
  twoCol = false,
  className = "",
}: {
  phase: Phase;
  activeId: string;
  onSelect: (p: Principle) => void;
  twoCol?: boolean;
  className?: string;
}) {
  return (
    <section className={`phase-group ${className}`} aria-label={phase.name}>
      <h2 className="phase-title serif">
        <span>{phase.name}</span>
        <span className="phase-number mono">{phase.code}</span>
      </h2>
      <div className="phase-content">
        <div className="phase-scroll">
          <PrincipleList
            principles={phase.principles}
            activeId={activeId}
            onSelect={onSelect}
            twoCol={twoCol}
          />
        </div>
      </div>
    </section>
  );
}

const EVIDENCE_LABEL: Record<string, string> = {
  "meta-analysis": "Meta-analysis",
  experimental: "Experimental",
  observational: "Observational",
  practitioner: "Practitioner",
  classical: "Classical",
};

function DossierContent({ selected }: { selected: Principle }) {
  const evidence = evidenceFor(selected.id);
  const refs = referencesFor(selected.id);
  return (
    <>
      <div className="dossier-header">
        <span className="dossier-code mono">{selected.code}</span>
        <h2 className="dossier-title serif">{selected.name}</h2>
        <div className="dossier-tagline serif">"{selected.tagline}"</div>
      </div>
      <PrincipleShare selected={selected} />

      <div className="dossier-section">
        <div className="dossier-section-title mono">Source</div>
        <div className="dossier-text serif">{selected.source}</div>
      </div>

      {evidence && (
        <div className="dossier-section">
          <div className="dossier-section-title mono">Evidence</div>
          <div className="dossier-text serif">
            <span className={`evidence-stamp mono evidence-${evidence.level}`}>
              {EVIDENCE_LABEL[evidence.level]}
            </span>{" "}
            {evidenceLevels[evidence.level]}
            {evidence.note && <span className="evidence-note"> {evidence.note}</span>}
          </div>
        </div>
      )}

      <div className="dossier-section">
        <div className="dossier-section-title mono">Why it may help</div>
        <div className="dossier-text serif">{selected.science}</div>
      </div>

      <div className="dossier-section">
        <div className="dossier-section-title mono">Deployment</div>
        <ul className="dossier-list serif">
          {selected.deployment.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="dossier-section">
        <div className="dossier-section-title mono">Field Examples</div>
        <ul className="dossier-list serif">
          {selected.examples.map((item, i) => (
            <li key={i}>"{item}"</li>
          ))}
        </ul>
      </div>

      {refs.length === 0 && (
        <p className="reference-status serif">
          No reference linked yet. The source attribution above is not a verified academic citation.
        </p>
      )}
      {refs.length > 0 && (
        <div className="dossier-section">
          <div className="dossier-section-title mono">References</div>
          <ul className="dossier-refs serif">
            {refs.map((r) => (
              <li key={r.citation}>
                {r.url ? (
                  <a href={r.url} target="_blank" rel="noopener noreferrer">
                    {r.citation}
                  </a>
                ) : (
                  r.citation
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {selected.caution && (
        <div className="dossier-section">
          <div className="dossier-section-title mono caution">Caution</div>
          <div className="dossier-text serif caution">{selected.caution}</div>
        </div>
      )}
    </>
  );
}

const setupTabs = (
  mcpUrl: string,
): { id: string; label: string; steps: string; code?: string }[] => [
  {
    id: "claude",
    label: "Claude",
    steps:
      "In Claude (web or desktop), open Settings, then Connectors, then Add custom connector. Name it Cognism and paste the server address.",
  },
  {
    id: "claude-code",
    label: "Claude Code",
    steps: "Run this once in your terminal:",
    code: `claude mcp add --transport http cognism ${mcpUrl}`,
  },
  {
    id: "cursor",
    label: "Cursor",
    steps: "Add this to ~/.cursor/mcp.json:",
    code: `{ "mcpServers": { "cognism": { "url": "${mcpUrl}" } } }`,
  },
  {
    id: "vscode",
    label: "VS Code",
    steps: "Add this to .vscode/mcp.json in your project:",
    code: `{ "servers": { "cognism": { "type": "http", "url": "${mcpUrl}" } } }`,
  },
  {
    id: "other",
    label: "Other",
    steps:
      "Any AI app that supports remote MCP servers over HTTP can connect. Add a new server and paste the address. No account or API key is needed.",
  },
];

function CopyButton({ text, label = "COPY" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setFailed(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
      setFailed(true);
    }
  };
  return (
    <button type="button" className="connect-copy mono" onClick={copy} aria-live="polite">
      {copied ? "COPIED" : failed ? "COPY FAILED: TRY AGAIN" : label}
    </button>
  );
}

function principleUrl(code: string) {
  const url = new URL(window.location.href);
  url.search = "";
  url.searchParams.set("principle", code);
  url.hash = "";
  return url.toString();
}

function PrincipleShare({ selected }: { selected: Principle }) {
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(principleUrl(selected.code)), [selected.code]);
  if (!url) return null;
  return (
    <div className="principle-share mono">
      <CopyButton text={url} label="COPY LINK" />
      <a
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`${selected.name}: ${selected.tagline}`)}&url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Share on X
      </a>
    </div>
  );
}

function SourceStandard({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);
  return (
    <dialog
      className="source-dialog"
      ref={dialog}
      onCancel={onClose}
      aria-labelledby="source-title"
    >
      <div className="connect-bar">
        <span className="mono">SOURCE STANDARD</span>
        <button type="button" className="dossier-sheet-close mono" onClick={onClose}>
          CLOSE
        </button>
      </div>
      <div className="connect-body">
        <h2 id="source-title" className="dossier-title serif">
          Useful principles. Visible limits.
        </h2>
        <p className="dossier-text serif">
          Cognism combines research, practitioner frameworks and classical ideas. Inclusion is not
          proof that a principle works in every situation. Evidence labels describe the kind of
          support, not a guarantee of quality or fit.
        </p>
        {Object.entries(evidenceLevels).map(([level, description]) => (
          <div key={level} className="dossier-section">
            <h3 className="dossier-section-title mono">{EVIDENCE_LABEL[level]}</h3>
            <p className="dossier-text serif">{description}</p>
          </div>
        ))}
        <div className="dossier-section">
          <h3 className="dossier-section-title mono">Library first</h3>
          <p className="dossier-text serif">
            Connected agents receive a policy to use relevant library principles first, cite their
            code and name, disclose evidence strength, and include cautions. An attributed source
            without a linked reference is not an independently verified academic citation.
          </p>
        </div>
        <div className="dossier-section">
          <h3 className="dossier-section-title mono">When the library falls short</h3>
          <p className="dossier-text serif">
            For uncovered parts of a question, the policy permits only approved scholarly catalogue
            records returned by the MCP server. Agents must keep this fallback evidence separate
            from library principles, cite the supplied source and explain its limits. An
            academic-looking link found elsewhere does not qualify. If no approved record covers the
            gap, the agent should withhold that claim or request a source review.
          </p>
        </div>
        <div className="dossier-section">
          <h3 className="dossier-section-title mono">What a connection can do</h3>
          <p className="dossier-text serif">
            The MCP server provides principles and citation instructions. It cannot control every
            answer from another AI app, verify everything that app finds, or guarantee that the app
            follows the policy. Check important claims before acting.
          </p>
        </div>
      </div>
    </dialog>
  );
}

function MobileDossier({
  selected,
  open,
  onClose,
}: {
  selected: Principle;
  open: boolean;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (!open) {
      element.close();
      return;
    }
    const previous = document.activeElement as HTMLElement | null;
    element.showModal();
    return () => {
      element.close();
      if (previous?.isConnected) previous.focus();
    };
  }, [open]);
  return (
    <dialog
      ref={dialog}
      className={`dossier-sheet ${open ? "open" : ""}`}
      aria-label={`Dossier: ${selected.name}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dossier-sheet-bar">
        <span className="mono dossier-sheet-label">DOSSIER</span>
        <button type="button" className="dossier-sheet-close mono" onClick={onClose} autoFocus>
          CLOSE ✕
        </button>
      </div>
      <div className="dossier-sheet-body">
        <DossierContent selected={selected} />
      </div>
    </dialog>
  );
}

function ConnectPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const [mcpUrl, setMcpUrl] = useState("/mcp");
  const [tab, setTab] = useState("claude");
  const tabs = setupTabs(mcpUrl);
  const active = tabs.find((t) => t.id === tab)!;
  useEffect(() => setMcpUrl(new URL("/mcp", window.location.origin).toString()), []);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      const focusable = panel.current?.querySelectorAll<HTMLElement>(
        'button, a[href], input, [tabindex="0"]',
      );
      const first = focusable?.[0];
      const last = focusable?.[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      }
      if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <>
      <div className="connect-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        ref={panel}
        className="connect-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="connect-title"
      >
        <div className="connect-bar">
          <span className="mono connect-label">MCP SERVER</span>
          <button type="button" className="dossier-sheet-close mono" onClick={onClose} autoFocus>
            CLOSE ✕
          </button>
        </div>
        <div className="connect-body">
          <h2 id="connect-title" className="dossier-title serif">
            Connect your AI
          </h2>
          <p className="dossier-tagline serif">
            Give your AI a curated starting point for difficult conversations and decisions:{" "}
            {totalPrinciples} principles, source details, evidence labels and practical cautions.
          </p>

          <div className="dossier-section connect-section">
            <div className="dossier-section-title mono">Server address</div>
            <div className="connect-url">
              <code className="mono">{mcpUrl}</code>
              <CopyButton text={mcpUrl} />
            </div>
            <div className="connect-note mono">Free · read-only · no account or API key</div>
          </div>

          <div className="dossier-section">
            <div className="dossier-section-title mono">Set it up</div>
            <div className="connect-tabs mono" role="tablist" aria-label="AI app">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={t.id === tab}
                  className={`connect-tab ${t.id === tab ? "active" : ""}`}
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="connect-steps" role="tabpanel">
              <p className="dossier-text serif">{active.steps}</p>
              {active.code && (
                <div className="connect-code">
                  <code className="mono">{active.code}</code>
                  <CopyButton text={active.code} />
                </div>
              )}
            </div>
          </div>

          <div className="dossier-section">
            <div className="dossier-section-title mono">What changes</div>
            <ul className="dossier-list serif">
              <li>
                The server offers principles for negotiations, difficult conversations, pitches and
                career moves.
              </li>
              <li>
                It instructs your AI to name each principle, describe the evidence and include
                relevant cautions.
              </li>
              <li>
                For uncovered questions, it limits fallback citations to an approved scholarly
                catalogue, or asks your AI to disclose the gap.
              </li>
            </ul>
            <p className="connect-note serif">
              Your AI app decides when to call tools and how to use their results. Connecting a
              server does not guarantee compliance with its instructions.
            </p>
          </div>

          <p className="connect-disclaimer serif">
            Cognism covers communication, influence and professional conduct. It is not a substitute
            for medical, legal, financial or mental-health advice.
          </p>
        </div>
      </div>
    </>
  );
}

function Schematic() {
  const [deckIndex, setDeckIndex] = useState(0);
  const deck = decks[deckIndex]!;
  const [selected, setSelected] = useState<Principle>(decks[0]!.phases[0]!.principles[3]!);
  const isSmall = useMediaQuery("(max-width: 899px)");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [connectOpen, setConnectOpen] = useState(false);
  const [sourceOpen, setSourceOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(new Date().toISOString().split("T")[0]!);
    const restoreSelection = () => {
      const code = new URLSearchParams(window.location.search).get("principle");
      const index = decks.findIndex((d) =>
        d.phases.some((phase) => phase.principles.some((p) => p.code === code)),
      );
      if (index < 0) {
        setDeckIndex(0);
        setSelected(decks[0]!.phases[0]!.principles[3]!);
        setSheetOpen(false);
        return;
      }
      const principle = decks[index]!.phases.flatMap((phase) => phase.principles).find(
        (p) => p.code === code,
      )!;
      setDeckIndex(index);
      setSelected(principle);
      setQuery("");
      setSheetOpen(window.matchMedia("(max-width: 899px)").matches);
    };
    restoreSelection();
    window.addEventListener("popstate", restoreSelection);
    return () => window.removeEventListener("popstate", restoreSelection);
  }, []);

  const writeSelection = (p: Principle) => {
    window.history.pushState(null, "", principleUrl(p.code));
  };
  const switchDeck = (i: number) => {
    if (i === deckIndex) return;
    setDeckIndex(i);
    setSelected(decks[i]!.phases[0]!.principles[0]!);
    setQuery("");
    writeSelection(decks[i]!.phases[0]!.principles[0]!);
  };

  const handleSelect = (p: Principle) => {
    const index = decks.findIndex((d) =>
      d.phases.some((phase) => phase.principles.some((entry) => entry.id === p.id)),
    );
    if (index >= 0) setDeckIndex(index);
    setSelected(p);
    writeSelection(p);
    if (isSmall) setSheetOpen(true);
  };

  useEffect(() => {
    if (!window.matchMedia("(max-width: 899px)").matches) setSheetOpen(false);
  }, [isSmall]);

  const phases = deck.phases;
  const search = query.trim().toLowerCase();
  const results = search
    ? decks
        .flatMap((d) => d.phases.flatMap((phase) => phase.principles))
        .filter((p) =>
          [p.name, p.code, p.tagline, p.source, ...p.deployment]
            .join(" ")
            .toLowerCase()
            .includes(search),
        )
    : [];

  return (
    <div className="blueprint-light">
      <div className="engraving-backdrop" aria-hidden="true">
        {backdropItems.map((item) => (
          <img key={item.className} src={item.src} alt="" className={`bd ${item.className}`} />
        ))}
      </div>
      <header className="blueprint-header">
        <div className="blueprint-heading">
          <h1 className="blueprint-title serif">Cognism</h1>
          <div className="blueprint-subtitle mono">
            FIG {deckIndex + 1}. COMMUNICATION TERMINAL / {deck.name.toUpperCase()} —{" "}
            {totalPrinciples} PRINCIPLES ON FILE
          </div>
        </div>
        <nav className="deck-switcher mono" aria-label="Sheet selection">
          {decks.map((d, i) => (
            <button
              key={d.id}
              type="button"
              className={`deck-tab ${i === deckIndex ? "active" : ""}`}
              aria-pressed={i === deckIndex}
              onClick={() => switchDeck(i)}
            >
              <span className="deck-tab-code">{d.code}</span>
              <span>{d.name}</span>
            </button>
          ))}
        </nav>
        <button
          type="button"
          className="connect-trigger mono"
          onClick={() => setConnectOpen(true)}
          aria-haspopup="dialog"
        >
          <span className="connect-trigger-code">MCP</span>
          <span>Connect your AI</span>
        </button>
        <div className="blueprint-meta mono">
          <div>REV: 3.0.0</div>
          <div>SCALE: 1:1</div>
          <div>DATE: {today}</div>
        </div>
      </header>
      <section className="launch-intro" aria-label="About Cognism">
        <div>
          <h2 className="serif">Better judgment when it matters.</h2>
          <p className="serif">
            A pocket guide to difficult conversations, business decisions and professional life. Use
            the principles yourself, or connect your AI to the same library.
          </p>
          <div className="launch-actions mono">
            <button
              type="button"
              onClick={() => document.getElementById("principle-search")?.focus()}
            >
              Explore principles
            </button>
            <button type="button" onClick={() => setConnectOpen(true)} aria-haspopup="dialog">
              Connect your AI
            </button>
          </div>
        </div>
        <button type="button" className="source-trigger mono" onClick={() => setSourceOpen(true)}>
          Our source standard
        </button>
      </section>
      <div className="library-search">
        <label className="mono" htmlFor="principle-search">
          FIND A PRINCIPLE
        </label>
        <input
          id="principle-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try negotiation, feedback or a principle code"
        />
        {search && (
          <span className="mono" role="status">
            {results.length} results
          </span>
        )}
      </div>
      <div className="blueprint-grid">
        {/* Left: all principles as an evenly-balanced matrix of phase cells */}
        <div className={search ? "search-results" : `principles-field phases-${phases.length}`}>
          {search ? (
            results.length ? (
              <PrincipleList principles={results} activeId={selected.id} onSelect={handleSelect} />
            ) : (
              <p className="serif empty-search">
                No principles found. Try a broader term, such as conflict, leadership or decisions.
              </p>
            )
          ) : (
            phases.map((phase) => (
              <PhaseGroup
                key={phase.code}
                phase={phase}
                activeId={selected.id}
                onSelect={handleSelect}
              />
            ))
          )}
        </div>

        {/* Right: Dossier (side panel on wide screens) */}
        {!isSmall && (
          <aside className="dossier-aside">
            <div className="dossier-panel" aria-live="polite">
              <DossierContent selected={selected} />
            </div>
          </aside>
        )}
      </div>
      {/* Small screens: dossier as bottom sheet */}
      {isSmall && (
        <>
          <button type="button" className="dossier-fab mono" onClick={() => setSheetOpen(true)}>
            <span className="dossier-fab-code">{selected.code}</span>
            <span>VIEW DOSSIER</span>
          </button>
          <MobileDossier selected={selected} open={sheetOpen} onClose={() => setSheetOpen(false)} />
        </>
      )}
      <ConnectPanel open={connectOpen} onClose={() => setConnectOpen(false)} />
      <SourceStandard open={sourceOpen} onClose={() => setSourceOpen(false)} />
    </div>
  );
}
