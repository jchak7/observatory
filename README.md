# Observatory — design portfolio

A single-page, motion-driven design portfolio for eleven products: **Hawkeye**, **HALO**, **Umbra**, **Pulse** — four internal Amazon Appstore & Fire TV tools — and seven independent products built outside Amazon: **Cue** (in build, Stages A/B/C merged, shown from the running app on labelled fixture data), **Patchbay** and **Glassbox** (both open source on github.com/jchak7), **Elyxis** and **I’m Okay** (the two shipped mobile apps), the **LeadShala** website and **YC Hiring Radar** (a personal job-search dashboard). Every card and chapter carries a classification chip — "Amazon internal" or "Independent" — driven by `kind: 'independent'` in `data.js`.
Static site, no build step, no framework. Works offline (fonts and libraries are vendored).

## Open it

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File "c:\ASQS_Updates\portfolio\start-portfolio.ps1"
```

That serves `http://127.0.0.1:8787/index.html` and opens it. `-Stop` stops the server.
Double-clicking `index.html` also works (file://), but a server is safer for fonts and the WebGL shader.

Keyboard: `1`–`9` chapters · `J` / `K` next / previous section · `T` top · `?` shortcuts.

The **Index** shelf (the eleven product cards) is a plain horizontal gallery: the page scrolls past it normally, and the cards move only when asked — the ‹ › paddles under the cards, a mouse drag, a swipe, Shift + wheel (or a sideways trackpad gesture), or ← → while a card has focus. A counter (`01–03 / 10`), a progress line and edge fades say where you are; the paddles disable at either end. It used to be a pinned section that turned vertical scrolling into sideways motion; that read as a broken page (Nov 27 2026), so it was removed.

## Files

| File | What it is |
|---|---|
| `index.html` | Shell: hero, index shelf, principles, chapters container, process, colophon |
| `data.js` | **All the content** — products, scenes, palettes, motion ledger, decisions. Edit this to change words |
| `app.js` | Renders `data.js` into the DOM and runs the choreography (GSAP + ScrollTrigger + SplitText, Lenis) |
| `aurora.js` | WebGL fbm aurora behind the glass; tints follow the current chapter; CSS fallback |
| `css/base.css` | Fonts, tokens, reset, glass, chips, nav, boot, shortcuts |
| `css/hero.css` | Hero, orbit, shelf cards, marquee |
| `css/chapter.css` | Opener, liquid-glass window frame, design-system specimen, section tour, ledger, lightbox |
| `css/demos.css` | Live CSS re-creations: radar, floater, KPI card, Pulse card |
| `css/tail.css` | Process, colophon, reveals, responsive, reduced motion, print |
| `assets/shots/<product>/` | Real product screenshots (progressive JPEG; Hawkeye, Cue, Patchbay and Glassbox 2400 px from a 2× capture, others at native size); `cue/` holds real captures of the merged Cue app running on labelled fixture data (the `FIXTURE DATA` tag is in every image) |
| `scripts/capture-patchbay-2x.js`, `scripts/capture-glassbox-2x.js`, `scripts/glassbox-scripted-server.py`, `scripts/export-2x.py` | Capture tooling for the two GitHub products (see Regenerating) |
| `notes/github-review-2026-11-27.md` | Review findings for Patchbay and Glassbox (design + code), written while capturing them |
| `concepts/cue.html` | The six Cue Modern concept boards (1600×1000 each). No longer shown in the portfolio, but kept: it is the normative stylesheet and layout spec for the Cue repo (Cue decision D25) |
| `assets/fonts/` | Inter, JetBrains Mono, Outfit (variable), Space Grotesk — woff2 |
| `assets/vendor/` | gsap 3.15, ScrollTrigger, SplitText, Flip, lenis 1.3 |

## Adding a screen to a chapter

In `data.js`, append to the product's `scenes` array:

```js
{ title: 'Settings — schedules', img: 'assets/shots/hawkeye/settings-schedules.jpg',
  what: 'One sentence: what the screen does.',
  design: ['Decision one.', 'Decision two.'], tall: false }
```

`tall: true` makes a full-page capture pan slowly inside the window; `frame: 'pill'` uses the floater frame.

Phone products (Elyxis, I’m Okay) set `device: 'phone'` and a `deviceHint` on the product. Their captures are shown whole on a
stage inside the same window — the HALO floater's approach — instead of being cropped to 16:10, and the shelf card shows the
screen whole as well. A scene can override the stage with `frame: 'page'` (a document, e.g. the Elyxis clinical PDF), a
`hint` (the mono line top-left, e.g. which device and data the capture came from) and an optional `note`.

With more than about ten chapters the nav's link row scrolls inside the pill: the edge with more links fades, and the active
chapter's link is kept in view. Number keys reach chapters 1–9.

## Regenerating the screens

- `scripts/capture-hawkeye-2x.js` — Playwright snippet (run through the Playwright MCP `browser_run_code_unsafe` with `filename`): opens a 1600×1000 context at **2× device scale**, walks every Hawkeye view with the sign-in banner hidden and writes PNGs to `assets/shots/hawkeye/raw2x/`. Hawkeye must be running on `127.0.0.1:8000`.
- `scripts/reexport-shots.py` — `python scripts\reexport-shots.py`: converts the raw Hawkeye PNGs (→ 2400 px wide) and the HALO / Umbra / Pulse originals into progressive JPEGs at quality 90 with no chroma subsampling. Delete `raw2x/` afterwards.
- Cue: run the merged app from `c:\ASQS_Updates\cue` on Stage A's ports with `CUE_FIXTURES=1` (run-book: `c:\ASQS_Updates\cue\.agents\tasks\cue-stages-abc\merge\findings.md` §7 — Finch project `cue-stage-a`, then `merge\start-system.ps1 -Worktree c:\ASQS_Updates\cue`), then `node c:\ASQS_Updates\cue\.agents\tasks\cue-stages-abc\portfolio\capture-cue-2x.mjs` (Playwright, 1600×1000 at 2×, the same six views as `apps/web/tests/e2e/parity.spec.ts`: `/dev/overlay`, `/dashboard/sessions`, the New session wizard on step 2, `/dashboard/documents`, `/dashboard/mock-interviews/<fixture id>` at Q3, `/dev/states/sessions`) and `python c:\ASQS_Updates\cue\.agents\tasks\cue-stages-abc\portfolio\export-cue-shots.py` (same JPEG recipe, writes over the six filenames and removes `raw2x/`).
- Patchbay: clone `github.com/jchak7/patchbay` to `c:\ASQS_Updates\patchbay`; backend `.venv` + `uvicorn main:app --port 8001`, frontend `REACT_APP_API_BASE=http://localhost:8001 npm start` (:3000); then run `scripts/capture-patchbay-2x.js` through the Playwright MCP — it builds a real 7-node pipeline through the UI (synthetic drops with the toolbar's own dataTransfer payload, real mouse drags between handles), submits to the real backend for both verdicts, and writes `assets/shots/patchbay/raw2x/`. Export with `python scripts\export-2x.py patchbay`.
- Glassbox: clone `github.com/jchak7/glassbox` to `c:\ASQS_Updates\glassbox`; backend `.venv` with `playwright install chromium`; `cd frontend && npm run build` (outputs to `backend/static`); then `backend\.venv\Scripts\python.exe scripts\glassbox-scripted-server.py` serves the REAL app on :8010 with a **scripted planner** in place of the model (no API key, no vendor call; the planner replays the verified invoice run by reading the same distilled page inventory the model would). Run `scripts/capture-glassbox-2x.js` through the Playwright MCP — it drives the UI like an operator (preset → Approve each step → approve, steer, flip to Autopilot → result) — and export with `python scripts\export-2x.py glassbox`. The chapter text says the captures are scripted-planner runs; keep that sentence if you recapture.
- Every framed screen opens full-size in a lightbox on click (← → to step through a product, Esc to close). A product or scene with `concept: true` in `data.js` gets a `Concept` chip in the window bar; nothing is flagged that way today.

## Where the screenshots came from

- Elyxis: the app repo's own fidelity captures (`docs/render/`). Thirteen are the iOS bring-up walk on the iOS simulator with the fixture account (Aisha K.); the two report screens are an Android device against the live service (`shakedown-4`); the clinical PDF is page one of the built report on fixture data. Composite canvas-versus-build side-by-sides were deliberately not used — only single captures of the build.
- I’m Okay: captured Dec 2 2026 from the app running locally — `apps/api` (Express, local Postgres, `NODE_ENV=development`) and `apps/web` (the Next.js build the Android and iOS shells load) — at the Pixel 9 viewport, 412 × 915 at 2×, dark theme, with one light capture. Data is a seeded demo household from `scripts/seed-imokay-demo.cjs` (fictional people, fake numbers, example.com emails); no real account was used. The Next.js dev badge is hidden in the capture script. Run `scripts/capture-imokay.py`, then export with `scripts/export-shots.py`.
- LeadShala: captured Dec 2 2026 from the production build (`next build && next start`) at 1600 × 1000 at 2×, Chrome with SwiftShader so the WebGL scenes render headless (`scripts/capture-leadshala-home.py`, `scripts/capture-leadshala-pages.py`). The reviews page (reviewers' personal photos) and the case-study pages are left out on purpose.
- YC Hiring Radar: the claude.ai artifact exported as one HTML file (data as of the 20 Sep 2026 scrape) and rendered locally with Playwright at 1440 × 900 at 2× (`scripts/capture-radar.py`); Google Fonts requests are served from local `@fontsource` files so the page renders in its own typefaces. The per-company status store is empty in the export, so the page reads “0 contacted”. Gmail drafts were not opened.

- Hawkeye: captured live from the running app on `127.0.0.1:8000` (sign-in banner hidden), Nov 24 2026.
- HALO: `halo/.agents/screenshots/` (screenshot-mode captures, v0.2.0).
- Umbra: `umbra/.agents/screenshots/` (Oct 4 2026).
- Pulse: the source repo's `.playwright-mcp/` captures (Sep–Oct 2026), now in `assets/shots/pulse/`. (The product was called Kestrel while it was being built; the portfolio uses only the shipped name, Pulse.)
- Patchbay: captured Nov 27 2026 from the app running locally (commit `a52c349`), a pipeline built through the real UI; the two verdict panels are real backend responses.
- Glassbox: captured Nov 27 2026 from the app running locally (commit `93a47ea`) with the test suite's scripted planner — real server, real websocket stream, real headless Chromium, real sandbox portal; no model connected, token counter therefore reads 0. The public Railway deployment named in the repo's docs was returning 404 that day, which is why it was run locally.
- Cue: captured from the merged app (branch `S4-E18-T2`, Stages A/B/C merged) running locally on Nov 26 2026 with `CUE_FIXTURES=1` — every screen shows the mono `FIXTURE DATA` tag bottom-left; no live STT/LLM vendor was connected. The overlay view is the web build's `/dev/overlay` fixture page beside a stand-in call grid; the desktop overlay is Electron (D32) and renders the same pane. The accent "Ember" #f08a6a was proposed on the boards and is the locked palette (D37). The original concept boards are kept at `c:\ASQS_Updates\cue\.agents\tasks\cue-stages-abc\portfolio\concept-boards-backup\`.

Screens contain real catalogue data, vendor names, device serials and colleague names. Check the audience before sharing outside the team. The written content (`data.js`, `index.html`) deliberately names no internal systems, teams or sites — only public product names (Amazon Appstore, Fire TV, Fire OS, ASIN) and the tools' own codenames; keep it that way when editing. `scripts/capture-hawkeye-2x.js` is build tooling, not part of the page: it carries the sign-in banner's CSS class and one real ASIN, so leave it out of any published copy.

## Motion rules used

ease-out `cubic-bezier(.23,1,.32,1)` for every entrance, `linear` for ambient loops (orbit, marquee, radar), nothing over 300 ms on a control; `prefers-reduced-motion` turns off the boot, Lenis, parallax, sweeps and the shader's motion (and makes the shelf paddles jump instead of glide) while keeping every state visible. Nothing pins or hijacks the scroll.
