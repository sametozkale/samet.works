# AGENTS.md

Instructions for AI coding agents working in the samet.works repository.

## What this repo is

The personal site of Samet Özkale, a product builder and design engineer. Express serves HTML from the repository root and static assets from `public/`. Markdown copies of those pages live in `agent-surface.js`.

## How to work

- Run the site with `PORT=4173 npm start` if port 3000 is taken. The start script is `node server.js`.
- Keep human pages in the existing HTML files. Register new HTML routes next to the other page routes in `server.js`.
- Do not add a developer portal, OpenAPI catalog, MCP server, OAuth metadata, pricing page, or CLI. This is not a product with an API business.
- The Yalp conversion modal is intentionally off (`ENABLED = false` in `public/conversion-modal.js`). Leave the code in place.
- Do not commit secrets, `.env`, or Google service-account keys.
