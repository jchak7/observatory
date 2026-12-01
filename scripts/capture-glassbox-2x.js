// Capture Glassbox (c:\ASQS_Updates\glassbox) at 2x device scale for the Observatory portfolio.
// Run through the Playwright MCP `browser_run_code_unsafe` with `filename`.
// Needs scripts/glassbox-scripted-server.py serving on :8010 (real server, real UI, real headless
// browser, real sandbox portal — scripted planner, no model). Drives the UI like an operator:
// preset → Approve each step → Run → approve the first steps → Steer → Autopilot → result.
async (page0) => {
  const out = 'c:/ASQS_Updates/portfolio/assets/shots/glassbox/raw2x/';
  const ctx = await page0.context().browser().newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  const log = [];
  const shot = async (file, ms = 400) => { await page.waitForTimeout(ms); await page.screenshot({ path: out + file + '.png', type: 'png', scale: 'device' }); log.push(file); };
  const text = () => page.evaluate(() => document.body.innerText);
  const waitText = async (re, timeout = 30000) => { const t0 = Date.now(); while (Date.now() - t0 < timeout) { if (re.test(await text())) return true; await page.waitForTimeout(250); } return false; };
  try {
    await page.goto('http://localhost:8010/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    await shot('home');

    // choose the deterministic preset, approve-each-step, run
    await page.click('button:has-text("Reconcile messy invoices")');
    await page.waitForTimeout(300);
    await page.click('button:has-text("Approve each step")');
    await page.waitForTimeout(300);
    await shot('goal-ready');
    await page.click('button:has-text("Run agent")');

    // first approval gate (navigate)
    const gate1 = await waitText(/approve|Approve this|Reject/i, 30000); log.push('gate1 ' + gate1);
    await page.waitForTimeout(600);
    await shot('approval-gate');
    const approve = async () => { const b = page.locator('button', { hasText: /^Approve$|^Approve step$|Approve this step|Approve/ }).first(); await b.click(); };
    await approve();

    // second step proposed (type username) → the feed now has one completed step with its screenshot
    await waitText(/meridian2026|username/i, 30000);
    const gate2 = await waitText(/Approve/i, 30000); log.push('gate2 ' + gate2);
    await page.waitForTimeout(800);
    await shot('feed-step-2');
    await approve();

    // steer mid-run, then switch to autopilot and let it finish
    await waitText(/Approve/i, 30000);
    const steer = page.locator('textarea, input[type=text]').filter({ hasNot: page.locator('[disabled]') }).last();
    const steerCount = await page.locator('textarea, input').count(); log.push('inputs ' + steerCount);
    const steerBox = page.locator('input[placeholder*="teer" i], textarea[placeholder*="teer" i], input[placeholder*="nstruct" i], textarea[placeholder*="nstruct" i]').first();
    if (await steerBox.count()) { await steerBox.fill('also note which vendor has the highest total amount across all invoices'); await page.keyboard.press('Enter'); log.push('steered'); await page.waitForTimeout(600); }
    await shot('approval-with-steer');
    await page.click('button:has-text("Autopilot")');
    await page.waitForTimeout(400);

    // mid-run autopilot: the invoices list in the agent's browser
    await waitText(/page 2|Page 2|Moving on|page=2/i, 40000);
    await page.waitForTimeout(700);
    await shot('autopilot-live');

    // finished: result table + notes + CSV
    const done = await waitText(/success|Download CSV|anomal/i, 60000); log.push('done ' + done);
    await page.waitForTimeout(1200);
    await shot('result');
    // scroll the result pane to the notes if it scrolls
    await page.evaluate(() => { const scrollers = [...document.querySelectorAll('*')].filter((e) => e.scrollHeight > e.clientHeight + 40 && getComputedStyle(e).overflowY !== 'visible'); scrollers.forEach((e) => { e.scrollTop = e.scrollHeight; }); });
    await shot('result-notes', 800);

    // the sandbox portal itself (what the agent was reading), straight from the server
    await page.goto('http://localhost:8010/sandbox', { waitUntil: 'networkidle' });
    await shot('sandbox-signin');
    await page.fill('input[name=username]', 'demo'); await page.fill('input[name=password]', 'meridian2026'); await page.click('button[type=submit]');
    await page.waitForLoadState('networkidle'); await shot('sandbox-invoices');

    const finalText = (await text()).slice(0, 300);
    return JSON.stringify({ ok: true, log, finalText });
  } catch (e) {
    await page.screenshot({ path: out + '_error.png' }).catch(() => {});
    return JSON.stringify({ ok: false, error: e.message, log, text: (await text().catch(() => '')).slice(0, 1500) });
  } finally { await ctx.close(); }
}
