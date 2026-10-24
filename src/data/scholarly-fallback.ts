/**
 * Small, editorially reviewed supplement, separate from the principle library.
 * Metadata and the bounded claims below were checked against these publisher
 * pages on the review date. This is not a live search or retraction-monitoring service.
 * Additions require review of publication status, claim scope and limitations.
 */
export interface ScholarlySource {
  id: string;
  topic: string;
  aliases: string[];
  libraryQuery: string;
  citation: string;
  doi: string;
  url: string;
  publicationType: "peer-reviewed research article";
  evidence: "experimental" | "observational";
  claim: { id: string; text: string };
  limitations: string[];
  provenance: {
    reviewedOn: string;
    checkedAgainst: string;
    scope: string;
    publicationStatus: string;
  };
}

export const scholarlyFallback: readonly ScholarlySource[] = [
  {
    id: "SF-REMOTE-NETWORKS",
    topic: "remote-work collaboration networks",
    aliases: [
      "remote work collaboration networks",
      "remote work silos",
      "remote team coordination",
    ],
    libraryQuery: "remote work collaboration networks",
    citation:
      "Yang, L., Holtz, D., Jaffe, S. et al. (2022). The effects of remote work on collaboration among information workers. Nature Human Behaviour, 6, 43–54. Published online 2021.",
    doi: "10.1038/s41562-021-01196-4",
    url: "https://www.nature.com/articles/s41562-021-01196-4",
    publicationType: "peer-reviewed research article",
    evidence: "observational",
    claim: {
      id: "remote-network-silos",
      text: "A natural-experiment analysis of Microsoft employees during the initial pandemic shift estimated more siloed and static collaboration networks under firm-wide remote work.",
    },
    limitations: [
      "One employer and an early-pandemic setting; do not generalize to every remote or hybrid team.",
      "This is a quasi-experimental estimate, not a randomized trial or proof that remote work universally reduces productivity.",
      "Most authors were Microsoft employees with financial interests; a publisher correction fixed a figure-key label, not the approved claim.",
    ],
    provenance: {
      reviewedOn: "2026-10-24",
      checkedAgainst: "https://www.nature.com/articles/s41562-021-01196-4",
      scope:
        "Publisher abstract, bibliographic record, peer-review information and correction notice; full paywalled article not independently audited.",
      publicationStatus:
        "Published version; figure-key correction checked at https://www.nature.com/articles/s41562-021-01228-z. Not continuously monitored.",
    },
  },
  {
    id: "SF-HYBRID-RETENTION",
    topic: "hybrid-work retention and performance",
    aliases: [
      "hybrid work retention and performance",
      "hybrid work retention",
      "hybrid working performance",
    ],
    libraryQuery: "hybrid work retention performance",
    citation:
      "Bloom, N., Han, R. & Liang, J. (2024). Hybrid working from home improves retention without damaging performance. Nature, 630, 920–925.",
    doi: "10.1038/s41586-024-07500-2",
    url: "https://www.nature.com/articles/s41586-024-07500-2",
    publicationType: "peer-reviewed research article",
    evidence: "experimental",
    claim: {
      id: "hybrid-retention-trial",
      text: "A randomized trial at Trip.com found that eligibility for two home-working days per week reduced employee attrition, without a detected performance-review penalty in that setting.",
    },
    limitations: [
      "One Chinese technology company and a specific hybrid schedule; this does not establish the effects of fully remote work or other schedules.",
      "Measured performance reviews and selected output measures do not establish that every kind of performance is unaffected.",
      "One author was Trip.com's co-founder and chairman with equity holdings; the trial was registered after it began.",
    ],
    provenance: {
      reviewedOn: "2026-10-24",
      checkedAgainst: "https://www.nature.com/articles/s41586-024-07500-2",
      scope:
        "Publisher article, methods, bibliographic record, peer-review information and competing-interest declaration.",
      publicationStatus: "Published version of record; not continuously monitored.",
    },
  },
  {
    id: "SF-VIDEO-OVERLOAD",
    topic: "videoconference communication overload",
    aliases: [
      "videoconference communication overload",
      "videoconference fatigue",
      "video meeting overload",
    ],
    libraryQuery: "videoconference communication overload",
    citation:
      "Li, B. J., Zhang, H. & Montag, C. (2024). Too much to process? Exploring the relationships between communication and information overload and videoconference fatigue. PLOS ONE, 19(12), e0312376.",
    doi: "10.1371/journal.pone.0312376",
    url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0312376",
    publicationType: "peer-reviewed research article",
    evidence: "observational",
    claim: {
      id: "video-overload-association",
      text: "Surveys of students and professional videoconference users found associations between meeting frequency, perceived communication overload and videoconference fatigue.",
    },
    limitations: [
      "Survey associations do not establish causation or an optimal number or length of meetings.",
      "Self-reported experiences and selected populations limit generalization; this is not a clinical diagnosis or treatment recommendation.",
    ],
    provenance: {
      reviewedOn: "2026-10-24",
      checkedAgainst: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0312376",
      scope: "Publisher article, abstract, bibliographic record and peer-reviewed article label.",
      publicationStatus: "Published version of record; not continuously monitored.",
    },
  },
];
