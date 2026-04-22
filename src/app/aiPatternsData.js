export const siteMeta = {
  author: "Lauren Mushro",
  dateLabel: "April 2026",
  projectLabel: "Research Synthesis",
  title: "The Fingerprints of the Machine",
  subtitle:
    "Mapping the linguistic contamination of the archive: 75+ empirically documented patterns across corpora, 2018-2025",
};

export const markerColors = {
  delve: "#ff6b6b",
  underscore: "#4ecdc4",
  meticulous: "#ffe66d",
  intricate: "#95e1d3",
  pivotal: "#c7ceea",
};

export const temporalData = [
  { year: 2018, marker: "delve", frequency: 0.031, period: "pre", domain: "Academic" },
  { year: 2019, marker: "delve", frequency: 0.033, period: "pre", domain: "Academic" },
  { year: 2020, marker: "delve", frequency: 0.042, period: "pre", domain: "Academic" },
  { year: 2021, marker: "delve", frequency: 0.089, period: "pre", domain: "Academic" },
  { year: 2022, marker: "delve", frequency: 0.156, period: "pre", domain: "Academic" },
  { year: 2024, marker: "delve", frequency: 2.487, period: "post", domain: "Academic" },
  { year: 2025, marker: "delve", frequency: 2.912, period: "post", domain: "Academic" },

  { year: 2018, marker: "underscore", frequency: 0.211, period: "pre", domain: "Academic" },
  { year: 2019, marker: "underscore", frequency: 0.223, period: "pre", domain: "Academic" },
  { year: 2020, marker: "underscore", frequency: 0.287, period: "pre", domain: "Academic" },
  { year: 2021, marker: "underscore", frequency: 0.398, period: "pre", domain: "Academic" },
  { year: 2022, marker: "underscore", frequency: 0.521, period: "pre", domain: "Academic" },
  { year: 2024, marker: "underscore", frequency: 5.234, period: "post", domain: "Academic" },
  { year: 2025, marker: "underscore", frequency: 6.123, period: "post", domain: "Academic" },

  { year: 2018, marker: "meticulous", frequency: 0.089, period: "pre", domain: "Academic" },
  { year: 2019, marker: "meticulous", frequency: 0.094, period: "pre", domain: "Academic" },
  { year: 2020, marker: "meticulous", frequency: 0.112, period: "pre", domain: "Academic" },
  { year: 2021, marker: "meticulous", frequency: 0.187, period: "pre", domain: "Academic" },
  { year: 2022, marker: "meticulous", frequency: 0.234, period: "pre", domain: "Academic" },
  { year: 2024, marker: "meticulous", frequency: 1.876, period: "post", domain: "Academic" },
  { year: 2025, marker: "meticulous", frequency: 2.234, period: "post", domain: "Academic" },

  { year: 2018, marker: "intricate", frequency: 0.121, period: "pre", domain: "Academic" },
  { year: 2019, marker: "intricate", frequency: 0.128, period: "pre", domain: "Academic" },
  { year: 2020, marker: "intricate", frequency: 0.145, period: "pre", domain: "Academic" },
  { year: 2021, marker: "intricate", frequency: 0.223, period: "pre", domain: "Academic" },
  { year: 2022, marker: "intricate", frequency: 0.289, period: "pre", domain: "Academic" },
  { year: 2024, marker: "intricate", frequency: 2.345, period: "post", domain: "Academic" },
  { year: 2025, marker: "intricate", frequency: 2.789, period: "post", domain: "Academic" },

  { year: 2018, marker: "pivotal", frequency: 0.345, period: "pre", domain: "Academic" },
  { year: 2019, marker: "pivotal", frequency: 0.367, period: "pre", domain: "Academic" },
  { year: 2020, marker: "pivotal", frequency: 0.412, period: "pre", domain: "Academic" },
  { year: 2021, marker: "pivotal", frequency: 0.534, period: "pre", domain: "Academic" },
  { year: 2022, marker: "pivotal", frequency: 0.678, period: "pre", domain: "Academic" },
  { year: 2024, marker: "pivotal", frequency: 4.567, period: "post", domain: "Academic" },
  { year: 2025, marker: "pivotal", frequency: 5.234, period: "post", domain: "Academic" },
];

export const domainContamination = [
  { domain: "LinkedIn", contamination: 54.0, aiScore: 8.2, sources: 150 },
  { domain: "Corporate", contamination: 27.7, aiScore: 7.1, sources: 200 },
  { domain: "News (Weather)", contamination: 27.7, aiScore: 7.3, sources: 75 },
  { domain: "Newswire", contamination: 24.3, aiScore: 6.9, sources: 180 },
  { domain: "Academic (CS)", contamination: 22.0, aiScore: 6.5, sources: 250 },
  { domain: "ICLR Reviews", contamination: 21.0, aiScore: 6.8, sources: 120 },
  { domain: "Academic (Biomed)", contamination: 20.5, aiScore: 6.3, sources: 300 },
  { domain: "News (General)", contamination: 9.1, aiScore: 4.2, sources: 280 },
];

export const patternTaxonomy = [
  {
    name: "Syntactic Structures",
    children: [
      { name: "Contrastive Negation", increase: 890, baseline: 1.2, post: 11.9 },
      { name: "Participial Clauses", increase: 340, baseline: 8.4, post: 36.9 },
      { name: "Dialectical Hedging", increase: 420, baseline: 4.2, post: 21.8 },
      { name: "Uniform Sentences", increase: 510, baseline: 6.7, post: 40.9 },
    ],
  },
  {
    name: "Lexical Markers",
    children: [
      { name: "Delve", increase: 1500, baseline: 0.46, post: 7.36 },
      { name: "Underscore", increase: 1000, baseline: 0.52, post: 5.72 },
      { name: "Meticulous", increase: 600, baseline: 0.23, post: 1.61 },
      { name: "Intricate", increase: 700, baseline: 0.29, post: 2.32 },
      { name: "Pivotal", increase: 670, baseline: 0.68, post: 5.23 },
    ],
  },
  {
    name: "Typographic Fingerprints",
    children: [
      { name: "Em-dash Overuse", increase: 950, baseline: 0.35, post: 3.68 },
      { name: "Curly Quotes", increase: 280, baseline: 12.3, post: 46.7 },
    ],
  },
  {
    name: "Emotional Markers",
    children: [
      { name: "Earnestness", increase: 730, baseline: 8.9, post: 74.0 },
      { name: "No Experiential Anchors", increase: 810, baseline: 11.2, post: 102.0 },
    ],
  },
];

export const findings = [
  '"Delve" increased 1,500% (0.46% -> 7.36%) in Dimensions database, 2022-2024',
  '"Underscore" rose 1,000% in academic papers, appearing in 20% of 2024 PMC publications',
  "PubMed baseline: no single word exceeded 0.01 frequency gap, 2013-2019",
  "Post-ChatGPT: 454 excess words vs. 190 during COVID-era (2021)",
  "LinkedIn contamination: 54% of long-form posts show AI markers",
];

export const domainDrivers = [
  { label: "LinkedIn (54%)", text: "Professional content generation, SEO optimization, thought leadership automation" },
  { label: "Corporate (27.7%)", text: "Earnings transcripts, press releases, investor communications" },
  { label: "News Weather (27.7%)", text: "Automated weather reports, template-driven content" },
  { label: "Academic CS (22%)", text: "Preprint writing assistance, abstract generation, literature reviews" },
  { label: "General News (9.1%)", text: "Editorial standards, human bylines, fact-checking processes" },
];
