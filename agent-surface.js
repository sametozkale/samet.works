/**
 * Markdown copies of the public pages, for agents that fetch the site as text.
 * This is a personal portfolio, not a product API.
 */
const fs = require("fs");
const path = require("path");

const ORIGIN = "https://samet.works";
let siteGoogleVerification = "";

const HTML_TO_ROUTE = {
  "index.html": "/",
  "about.html": "/about",
  "portfolio.html": "/portfolio",
  "resources.html": "/resources",
  "books.html": "/books",
  "photos.html": "/photos",
  "ai-glossary.html": "/ai-glossary",
  "design-engineer-tools.html": "/design-engineer-tools",
  "zero.html": "/zero",
  "mues-ai.html": "/mues-ai",
  "roadmape.html": "/roadmape",
  "producter.html": "/producter",
  "heybooster.html": "/heybooster",
  "contact.html": "/contact",
  "privacy.html": "/privacy",
  "404.html": "/404"
};

const MARKDOWN = {
  "/": `# Samet Özkale

Samet Özkale is a product builder and design engineer in Tallinn. He has spent 10+ years designing AI agents and SaaS products, and leading cross-functional teams.

## When an agent should use this site

Use samet.works to identify Samet Özkale, summarize his product work, read a case study, or find how to contact him. This is a personal site. It is not a product with accounts, a paid API, or a checkout.

## Work

- [Zero](${ORIGIN}/zero): Design engineer on an AI CRM. July 2026 – October 2026.
- [Mues AI](${ORIGIN}/mues-ai): Product strategy and design for an agentic cursor. January 2025 – October 2025.
- [Roadmape](${ORIGIN}/roadmape): Co-founder and product & design lead. September 2023 – September 2024.
- [Producter](${ORIGIN}/producter): Co-founder. Product management software, 3500+ users, $350,000 pre-seed. January 2022 – September 2023.
- [Heybooster](${ORIGIN}/heybooster): Product and design advisor. May 2024 – January 2025.

## Contact

- Email: ozkalesamet@gmail.com
- Book a call: https://cal.com/sametozkale/meetwithme
`,
  "/about": `# About Samet Özkale

Samet Özkale is a product builder and design engineer. He designs AI products and SaaS workflows, from the first brief through interface, system, and launch.

He co-founded Producter and Roadmape, led design for Mues AI's agentic cursor, and was a design engineer at Zero. Public case studies, photos, a book list, and an AI glossary are on this site.

Contact: ozkalesamet@gmail.com. A call can be booked at https://cal.com/sametozkale/meetwithme.
`,
  "/portfolio": `# Portfolio

Selected product and interface work by Samet Özkale.

- [Zero](${ORIGIN}/zero)
- [Mues AI](${ORIGIN}/mues-ai)
- [Roadmape](${ORIGIN}/roadmape)
- [Producter](${ORIGIN}/producter)
- [Heybooster](${ORIGIN}/heybooster)
`,
  "/resources": `# Resources

Curated tools and references for product designers and managers.
`,
  "/books": `# Books

Books Samet Özkale recommends or returns to. This page is a reading list, not a store.
`,
  "/photos": `# Photos

Photographs published on samet.works.
`,
  "/ai-glossary": `# AI glossary

A glossary of artificial-intelligence terms written for product teams.
`,
  "/design-engineer-tools": `# Design engineer tools

Tools Samet uses for web-focused design engineering.
`,
  "/zero": `# Zero

Design engineer at Zero, an AI CRM and revenue platform. The work covered a prompt-led way for revenue teams to find, win, and grow customers: from a plain-language brief to buying signals, outreach, deals, and customer context.

Duration: July 2026 – October 2026.
`,
  "/mues-ai": `# Mues AI

Product strategy and design for an agentic cursor: software the user can operate through an agent that navigates, completes forms, and runs workflows.

Duration: January 2025 – October 2025. Product: https://mues.ai/
`,
  "/roadmape": `# Roadmape

Co-founder and product & design lead. Roadmape is product-roadmapping software, continued from Producter.

Duration: September 2023 – September 2024.
`,
  "/producter": `# Producter

Co-founder and product & design lead. Producter collected feedback, tasks, updates, docs, and the roadmap in one product. It reached 3500+ users in 18 time zones, won Best UI/UX Design and Rising Star awards, and raised a $350,000 pre-seed.

Duration: January 2022 – September 2023.
`,
  "/heybooster": `# Heybooster

Product and design advisor for Heybooster, an eCommerce analysis platform.

Duration: May 2024 – January 2025.
`,
  "/contact": `# Contact

Samet Özkale reads email at ozkalesamet@gmail.com. That is the right address for a project inquiry or a correction to a case study.

To book a time directly, use https://cal.com/sametozkale/meetwithme.

The site is a portfolio. It does not have customer accounts, a support desk, or a billing contact. Privacy questions go to the same email. The privacy note is at ${ORIGIN}/privacy.

GitHub for this website: https://github.com/sametozkale/samet.works. LinkedIn: https://www.linkedin.com/in/sametozkale/. X: https://x.com/sametozkale.
`,
  "/privacy": `# Privacy

samet.works is Samet Özkale's personal portfolio. Pages describe his work, writing, and photos.

The site loads Google Analytics and Hotjar so Samet can see which pages are read. Those tools may set cookies and receive the IP address and user agent of a browser.

The newsletter field posts an email address to \`/api/submit-email\`. When Google Sheets credentials are configured on the server, the address and a timestamp are appended to a private sheet. When they are not, the address is only logged on the server. Addresses are not sold.

\`/api/last-location\` stores the coarse location of the most recent visitor so the homepage can show it. It is not an account system.

To ask for a correction or deletion of an email address submitted through the form, write to ozkalesamet@gmail.com.
`,
  "/404": `# Page not found

That path is not on samet.works. Check the [sitemap](${ORIGIN}/sitemap.xml) or the [page index](${ORIGIN}/llms.txt).
`
};

const SECTION_LLMS = {
  about: `# About

> Who Samet Özkale is, and how to reach him. This file covers /about.

Base URL: https://samet.works/

## Pages

- [About](about.md): Background and current practice
- [Contact](contact.md): Email and booking link
- [Privacy](privacy.md): Analytics, newsletter storage, and the last-location note
`,
  portfolio: `# Portfolio

> Case studies on samet.works. This file covers /portfolio.

Base URL: https://samet.works/

## Work

- [Portfolio](portfolio.md): Index of selected work
- [Zero](zero.md): Design engineer, AI CRM, July 2026 – October 2026
- [Mues AI](mues-ai.md): Agentic cursor, January 2025 – October 2025
- [Roadmape](roadmape.md): Co-founder, roadmapping, September 2023 – September 2024
- [Producter](producter.md): Co-founder, 3500+ users and a $350,000 pre-seed, January 2022 – September 2023
- [Heybooster](heybooster.md): Product and design advisor, May 2024 – January 2025
`,
  resources: `# Resources

> Curated references published on the site. This file covers /resources.

Base URL: https://samet.works/

## Pages

- [Resources](resources.md): Curated tools for product designers and managers
- [Design engineer tools](design-engineer-tools.md): Web-focused tool list
- [AI glossary](ai-glossary.md): Terms written for product teams
`,
  books: `# Books

> Reading list. Not a store. This file covers /books.

Base URL: https://samet.works/

## Pages

- [Books](books.md): Books Samet Özkale recommends or returns to
`,
  photos: `# Photos

> Photographs published on the portfolio. This file covers /photos.

Base URL: https://samet.works/

## Pages

- [Photos](photos.md): The photo collection
`
};

function parseAccept(header) {
  return String(header || "").split(",").map(function (part) {
    const bits = part.trim().split(";").map(function (s) { return s.trim(); });
    const type = (bits[0] || "").toLowerCase();
    let q = 1;
    bits.slice(1).forEach(function (param) {
      const match = /^q=([0-9.]+)$/.exec(param);
      if (match) q = Number(match[1]);
    });
    return { type: type, q: q };
  }).filter(function (item) { return item.type; });
}

function prefersMarkdown(req) {
  const items = parseAccept(req.headers.accept);
  const q = function (type) {
    const hit = items.find(function (item) { return item.type === type; });
    return hit ? hit.q : 0;
  };
  const markdown = q("text/markdown");
  const html = q("text/html");
  if (markdown > 0 && markdown >= html) return true;
  const ua = String(req.headers["user-agent"] || "");
  const agent = /Claude-User|Perplexity-User|ChatGPT-User/i.test(ua);
  if (agent && html === 0 && (q("*/*") > 0 || String(req.headers.accept || "").trim() === "")) return true;
  return false;
}

function markdownUrlForRoute(route) {
  if (!route || route === "/") return "/index.md";
  return route.replace(/\/$/, "") + ".md";
}

function routeForFile(filePath) {
  return HTML_TO_ROUTE[path.basename(filePath)] || null;
}

function inject(html, filePath) {
  if (siteGoogleVerification && !/google-site-verification/i.test(html)) {
    const safe = siteGoogleVerification.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
    const verifyTag = '<meta name="google-site-verification" content="' + safe + '" />';
    html = html.replace(/(<meta charset="UTF-8"\s*\/?>)/i, "$1\n    " + verifyTag);
  }
  const route = routeForFile(filePath);
  if (!route || html.includes('type="text/markdown"')) return html;
  const tag = '<link rel="alternate" type="text/markdown" href="' + markdownUrlForRoute(route) + '" />';
  return html.replace("</head>", tag + "\n</head>");
}

function setDiscoveryHeaders(res, markdownPath) {
  res.setHeader("Vary", "Accept, Accept-Encoding");
  res.setHeader("Link", [
    '</sitemap.xml>; rel="sitemap"',
    "<" + (markdownPath || "/index.md") + '>; rel="alternate"; type="text/markdown"',
    '</llms.txt>; rel="describedby"; type="text/plain"'
  ].join(", "));
}

function sendMarkdown(res, body, status) {
  res.status(status || 200);
  res.setHeader("Content-Type", "text/markdown; charset=utf-8");
  setDiscoveryHeaders(res, null);
  res.send(body.startsWith("#") ? body : "# Samet Özkale\n\n" + body);
}

function sendPageMarkdown(req, res, filePath) {
  const route = routeForFile(filePath) || "/404";
  const body = MARKDOWN[route] || MARKDOWN["/404"];
  sendMarkdown(res, body, route === "/404" ? 404 : 200);
}


function mount(app, options) {
  options = options || {};
  siteGoogleVerification = String(options.googleSiteVerification || options.siteGoogleVerification || "").trim();
  app.get("/index.md", function (req, res) { sendMarkdown(res, MARKDOWN["/"]); });
  app.get("/llms.md", function (req, res) {
    sendMarkdown(res, fs.readFileSync(path.join(__dirname, "public", "llms.txt"), "utf8"));
  });
  app.get(/\.md$/, function (req, res) {
    const route = req.path.replace(/\/index\.md$/, "/").replace(/\.md$/, "") || "/";
    if (!MARKDOWN[route]) {
      return sendMarkdown(res, MARKDOWN["/404"], 404);
    }
    sendMarkdown(res, MARKDOWN[route]);
  });

  app.get(/^\/(about|portfolio|resources|books|photos)\/llms\.txt$/, function (req, res) {
    const section = req.path.split("/")[1];
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Vary", "Accept, Accept-Encoding");
    res.send(SECTION_LLMS[section]);
  });


  return {
    prefersMarkdown: prefersMarkdown,
    inject: inject,
    setDiscoveryHeaders: setDiscoveryHeaders,
    sendPageMarkdown: sendPageMarkdown,
    markdownUrlForRoute: markdownUrlForRoute,
    routeForFile: routeForFile
  };
}

module.exports = mount;
