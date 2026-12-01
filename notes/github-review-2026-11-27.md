# Patchbay and Glassbox — review notes (27 Nov 2026)

Both repos were cloned into `c:\ASQS_Updates\patchbay` and `c:\ASQS_Updates\glassbox`, installed, run
locally and driven through their real UIs to capture the portfolio screens. Findings below are from running
them and reading the code; anything I did not reproduce says so.

## What is good (and is now in the portfolio chapters)

**Patchbay** — the node-as-data abstraction (`nodes/registry.js` → `createNode.js` → `BaseNode.js`) is the real
work and it holds up: one object per node type, the palette / canvas / styling all read from it, and ports
can be functions of the node's values (the Text node grows a port per `{{variable}}` without the abstraction
knowing about templates). The backend's `is_dag` handles the browser's messy payloads (empty graph, self-loop,
duplicate edges, edges to deleted nodes) and the result panel says the outcome in words first. The dark design
system is one hand-written token file with documented contrast ratios. All of this was confirmed live: I built
a 7-node / 5-edge pipeline through the UI, got "Pipeline looks valid", added a Delay → LLM back-edge and got
"This pipeline has a cycle" (7 nodes, 6 edges, DAG: No).

**Glassbox** — the control layer is genuinely the product: one action per turn, the approval gate with the
command in both machine form and plain words, steer messages folded into the model's context, Stop/Pause live,
errors in the feed as recovering/fatal, the result as a real table + CSV + flagged notes, hard timeouts on every
awaited call, a self-hosted deterministic demo target, and 118 assertions across four suites run in CI. The
loop ran end to end here with the test suite's scripted planner (no model): sign-in → three pages → 14 rows →
5 flags, 7 steps, 38.9 s.

## Findings — Glassbox

1. **The live link is dead.** `https://glassbox-production-d5f7.up.railway.app` returns Railway's 404 ("The
   train has not arrived at the station"). README.md and USING-GLASSBOX.md both open with it, so the first
   thing a reader tries fails. Either redeploy (the Dockerfile and `railway.json` are there) or replace the
   link with "run it locally" instructions at the top. *(Reproduced: 27 Nov 2026, `/api/health` → 404.)*
2. **A dropped websocket is a silent failure** — the one outcome the product promises never to produce.
   `frontend/src/useAgentSocket.ts`: `ws.onclose` only nulls the ref; nothing is dispatched to the reducer, so
   if the server restarts or the connection drops mid-run the feed simply stops and the status pill stays on
   "working". Dispatch an `error` event (`recoverable: false`, "Connection to the server was lost; the run may
   still be executing") from `onclose` when a run is in flight. *(From code reading; not reproduced.)*
3. **No reduced-motion or focus styles.** `styles.css` has a single media query (layout at 900 px). The
   status dot, the "acting…" step and the feed append animate regardless of `prefers-reduced-motion`, and
   keyboard focus relies on browser defaults. Small fix; both are in every other product of yours.
4. **Prompt-injection defence is prompt-level.** The system prompt frames page content as observation and
   the adversarial suite proves it holds for the two tested payloads. That is the right first layer; worth
   stating in LIMITATIONS.md that it is the only layer (no allow-list of domains, no output filtering of
   URLs), so a reader does not assume more than is there.
5. **Token counter reads "0.0k tokens" when usage is zero** (seen with the scripted planner). Cosmetic: show
   "—" until the first usage event arrives.
6. **Repo hygiene, minor:** `frontend/tsconfig.tsbuildinfo` is committed (build artefact); the frontend
   dev server proxies to `:8000` while `PORT` can move the backend — document `VITE` proxy target or read it
   from the same variable.

## Findings — Patchbay

1. **Create React App is unmaintained.** `react-scripts 5.0.1` prints a Babel plugin warning on every start
   and will not get fixes. The app is 15 files; moving to Vite is an hour and removes 1,400 of the 1,574
   installed packages. *(Reproduced: warning on `npm start`.)*
2. **No tests.** Testing-library packages are installed but unused, and the backend `is_dag` — whose docstring
   lists five edge cases it survives — has no test locking them. A 20-line `pytest` file (empty graph, self-loop,
   duplicate edge, dangling edge, disconnected subgraphs) would turn the docstring into a guarantee.
3. **Mouse-only.** Palette items are `<div draggable>`; there is no keyboard way to add a node. A click (or
   Enter) on a palette item that drops the node at the canvas centre would fix it and also help trackpad users
   who find HTML5 drag-and-drop fiddly. The remove control and the result dialog already have correct ARIA.
4. **Default port collides.** Backend and frontend both assume `:8000`, the most common local dev port (I had to
   run it on 8001 with `REACT_APP_API_BASE`). Consider 8765 or similar, and print the chosen API base in the
   action bar's error state (it already does — good — but only after a failed submit).
5. **Text-node width uses a constant 7.4 px per character.** Correct for JetBrains Mono at the current size;
   it will drift if the mono font or size changes. Measuring with a canvas `measureText` once at mount removes
   the dependency.
6. **Minor:** `allow_credentials=True` in CORS is unnecessary (no cookies are used) and widens the surface for
   no gain; `MarkerType.Arrow` edges are animated on every edge, which gets busy above ~30 edges — consider
   animating only selected/hovered edges past a threshold.

## What I changed outside the portfolio while doing this

- `c:\ASQS_Updates\tsconfig.json` was a stray file (a Vitest test source misnamed as tsconfig, dated 25 Nov,
  almost certainly a Cue build artefact written to the wrong folder). Vite walked up to it and failed the
  Glassbox build. Renamed to `c:\ASQS_Updates\stray-tsconfig.json.2026-11-25.vitest-source.txt`; delete when
  convenient.
- Nothing in either cloned repo was modified or committed. The scripted-planner launcher lives in the
  portfolio (`scripts/glassbox-scripted-server.py`), not in the Glassbox repo.
