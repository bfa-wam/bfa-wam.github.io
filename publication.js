// Keep authors in manuscript order. Affiliation numbers are one-based.
// Set corresponding to true for a corresponding author. A homepage URL is optional.
// arxivId accepts the paper identifier or its arxiv.org/abs/ URL.
const publication = {
  title: "BFA-WAM: Bridging Future Motion and Robot Action Generation",
  year: 2026,
  citationKey: "liu2026bfawam",
  authors: [
    { name: "Fengyuan Liu", affiliations: [1] },
    { name: "Fu Rong", affiliations: [1] },
    { name: "Shaoyu Chen", affiliations: [2] },
    { name: "Hui Sun", affiliations: [2] },
    { name: "Qian Zhang", affiliations: [2] },
    { name: "Lefei Zhang", affiliations: [1], corresponding: true }
  ],
  affiliations: [
    "School of Computer Science, Wuhan University",
    "Horizon Robotics"
  ],
  arxivId: "2611.38496",
  codeUrl: ""
};
