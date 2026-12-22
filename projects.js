// This is the only file you need to edit to change the site.
//
// To add a project: copy the { ... } block below, paste it at the top of the
// list, change the text, and put its pictures in the images folder.
// The first project in the list gets the large spot on the home page.

const SITE = {
  title: "Projects",           // your name works well here
  intro: "Things I've built.", // one short line under the title
  email: "",                   // optional: shown in the footer, and public
  links: [                     // optional: { label: "GitHub", url: "https://github.com/you" }
  ],
};

const PROJECTS = [
  {
    id: "act34",               // used in the page address: project.html?p=act34
    name: "Act34",
    year: "2026",
    status: "Live",            // e.g. "Live", "In development", "Archived"
    accent: "#1f6b52",
    summary: "A faster way to search and read SEC filings, with links that open on the exact passage or table.",
    url: "https://act34.onrender.com", // the public address
    code: "",                  // optional link to the source code
    images: [
      { src: "images/act34-search.jpg", caption: "Searching the text of every Apple filing for “tariffs”." },
      { src: "images/act34-merge.jpg", caption: "One income statement assembled from nine separate filings." },
    ],
    about: [
      "Public companies disclose a huge amount through the SEC, but finding one sentence or lining up one table across several years of filings is slow work. Act34 is built to make both quick.",
      "Search looks inside the filings themselves. When you find what you need, you can copy a link that takes someone else straight to the same highlighted passage.",
    ],
    features: [
      "Full-text search across filings since 2001",
      "Links to a passage, a search hit or a table",
      "Excel export for any table",
      "The same table merged across past filings",
    ],
    builtWith: "Node.js and plain JavaScript, using public data from SEC EDGAR",
    note: "Act34 is independent and not affiliated with the SEC. It does not provide investment advice. If it hasn't been used for a while, it can take about a minute to load.",
  },
];
