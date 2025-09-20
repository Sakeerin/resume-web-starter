# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

Project overview
- Stack: Pure static site (HTML/CSS/vanilla JS). No package manager, build, lint, or test tooling configured.
- Entrypoint: index.html with styles.css and script.js.
- Goal: Edit content to produce a print-friendly, accessible résumé and optionally export as PDF.

Common commands (Windows PowerShell)
- Preview in your default browser (no server):
```powershell path=null start=null
Start-Process .\index.html
```
- Serve locally (if Python is installed) to avoid file:// CORS quirks and to test OG tags:
```powershell path=null start=null
# Start a simple HTTP server from repo root
py -m http.server 8000
# In a new tab, open the site
Start-Process http://localhost:8000/
```
- Export to PDF from the CLI (optional, if Edge is installed):
```powershell path=null start=null
$edge = "$env:ProgramFiles (x86)\Microsoft\Edge\Application\msedge.exe"
$in   = (Resolve-Path .\index.html).Path -replace "\\","/"
$out  = Join-Path $pwd "resume.pdf"
& $edge --headless=new --disable-gpu --print-to-pdf="$out" "file:///$in"
```
- Export to PDF with Chrome (optional, if Chrome is installed):
```powershell path=null start=null
$chrome = Join-Path ${env:ProgramFiles(x86)} "Google/Chrome/Application/chrome.exe"
$in     = (Resolve-Path .\index.html).Path -replace "\\","/"
$out    = Join-Path $pwd "resume.pdf"
& $chrome --headless=new --disable-gpu --print-to-pdf="$out" "file:///$in"
```

Notes on build/lint/tests
- Build: Not applicable—there is no build step.
- Lint/format: No ESLint/Prettier config present.
- Tests: No test framework is configured; there are no test files.

High-level architecture and structure
- index.html
  - Semantic, accessible layout with clear landmarks: header (role="banner"), main (role="main"), footer (role="contentinfo").
  - Skip link for keyboard users: <a class="skip-link" href="#content">.
  - SEO/Sharing: basic meta description; Open Graph tags prepared (og:title, og:description, og:type, og:url).
  - Header contains name, role, contact list with accessible links (mailto, tel, external links marked with rel attributes) and a Download PDF button (#printBtn).
  - Main content sections with IDs and aria-labelledby: Summary, Experience (article items with titles and meta), Projects, Skills (two-column list on wide screens), Education.
  - Footer shows © year and “Last updated” time; both populated by script.js.
  - script.js loaded at the end of body to avoid blocking rendering.
- styles.css
  - Design tokens via CSS custom properties: --bg, --fg, --muted, --accent, --border, --card.
  - Responsive container with max-width and padding; typography set to system UI stack.
  - Focused accessibility touches (skip-link visible on focus; high-contrast hover underlines for contact links).
  - Components: .site-header (bordered card), .btn, .section, .item, .meta, .stack.
  - Skills section becomes two columns using column-count at widths >700px.
  - Print stylesheet (@media print): tuned margins (@page), hides non-print affordances (buttons, skip-link), and simplifies borders for a clean PDF export.
- script.js
  - Self-invoking function for minimal, scoped enhancements.
  - Populates the current year (#year) and a human-readable last updated date (#updated).
  - Binds the Download PDF button to window.print().

Important points from README.md
- Getting started: open index.html directly to preview; the Download PDF button triggers a print-friendly layout.
- Customize by editing index.html (content), styles.css (look and layout), and optionally adding assets under assets/.
- Deploy (optional):
  - GitHub Pages: Settings → Pages → Deploy from a branch → main → /(root).
  - Any static host (Netlify, Vercel, Cloudflare Pages) works without changes.

Operational guidance for Warp
- Index the entire repository; there are no large or generated directories to exclude.
- Prefer Windows PowerShell-friendly commands (this repository is typically edited on Windows). If serving locally, default to Python’s http.server when available.
- When asked for “build”, “lint”, or “test” commands, explicitly note that none are configured and offer to scaffold them only upon request.
