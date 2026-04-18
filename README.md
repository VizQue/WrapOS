# WrapOS — Vehicle Wrap Shop Management App

A prototype web app for managing both internal operations and client-facing tools for a vehicle wrap shop.

## What's included

**Internal (Staff view)**
- Dashboard with live job metrics
- Job Management table
- Bay Scheduling grid
- Inventory Tracker with low-stock alerts
- Photo Documentation (before/after per job)

**Client view**
- Quote Calculator (working price engine)
- Order Tracker with pipeline stages
- Design Approval Portal

---

## Running it locally

No build step needed — it's plain HTML, CSS, and JS.

**Option 1 — Just open it:**
```
open index.html
```
Or double-click `index.html` in Finder / File Explorer.

**Option 2 — VS Code Live Server (recommended):**
1. Install [VS Code](https://code.visualstudio.com)
2. Install the **Live Server** extension
3. Right-click `index.html` → "Open with Live Server"
4. App auto-refreshes on every save

**Option 3 — Python simple server:**
```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

---

## Using Claude Code to build on this

Claude Code lets you work with me (Claude) directly in your project — I can read all your files, make edits, and run commands. No copy/paste required.

### Install Claude Code
```bash
npm install -g @anthropic/claude-code
```

### Start a session in this project
```bash
cd wrapos
claude
```

### Example things to ask Claude Code:
- "Convert this to a React app with components for each page"
- "Add a real database using SQLite so jobs actually save"
- "Build the new job intake form with validation"
- "Add authentication — staff login vs client login"
- "Set up a Node/Express backend for the API"
- "Deploy this to Vercel"

---

## Project structure

```
wrapos/
├── index.html          ← Main app shell + all page HTML
├── src/
│   ├── styles.css      ← All styles (standalone, no dependencies)
│   └── app.js          ← Navigation + quote calculator logic
└── README.md
```

## Next steps (roadmap)

- [ ] Convert to React + component-per-feature
- [ ] Add backend (Node/Express or Next.js API routes)
- [ ] Database: jobs, clients, inventory (SQLite → Postgres)
- [ ] Auth: staff vs client roles
- [ ] Wrap visualizer (upload vehicle photo)
- [ ] Real photo upload + storage
- [ ] Email notifications (job status updates)
- [ ] Mobile-responsive layout
