// Capture Patchbay (c:\ASQS_Updates\patchbay) at 2x device scale for the Observatory portfolio.
// Run through the Playwright MCP `browser_run_code_unsafe` with `filename`.
// Needs the frontend on :3000 (REACT_APP_API_BASE=http://localhost:8001) and the backend on :8001.
// Builds a real pipeline through the UI: drops registry nodes onto the canvas (same payload the
// toolbar's drag puts on dataTransfer), wires the ports with real mouse drags, types a prompt with
// {{variables}} into the Text node, and submits to the real backend for the DAG verdict.
async (page0) => {
  const out = 'c:/ASQS_Updates/portfolio/assets/shots/patchbay/raw2x/';
  const ctx = await page0.context().browser().newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const log = [];
  try {
    await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.react-flow__pane', { timeout: 20000 });
    await page.waitForTimeout(800);
    const shot = async (file) => { await page.waitForTimeout(500); await page.screenshot({ path: out + file + '.png', type: 'png', scale: 'device' }); log.push(file); };

    // 1. empty canvas with the palette
    await shot('empty');

    // helpers --------------------------------------------------------------
    const drop = async (type, x, y) => {
      await page.evaluate(({ type, x, y }) => {
        const pane = document.querySelector('.react-flow__pane');
        const dt = new DataTransfer();
        dt.setData('application/reactflow', JSON.stringify({ nodeType: type }));
        const over = new DragEvent('dragover', { bubbles: true, cancelable: true, clientX: x, clientY: y, dataTransfer: dt });
        pane.dispatchEvent(over);
        const ev = new DragEvent('drop', { bubbles: true, cancelable: true, clientX: x, clientY: y, dataTransfer: dt });
        pane.dispatchEvent(ev);
      }, { type, x, y });
      await page.waitForTimeout(250);
    };
    const nodeIds = async () => page.$$eval('.react-flow__node', (ns) => ns.map((n) => ({ id: n.getAttribute('data-id'), type: n.className.match(/react-flow__node-([\w-]+)/)?.[1] })));
    const handleCenter = async (nodeId, kind, handleId) => {
      const sel = `.react-flow__node[data-id="${nodeId}"] .react-flow__handle.${kind}` + (handleId ? `[data-handleid="${handleId}"]` : '');
      const el = await page.$(sel); if (!el) throw new Error('no handle ' + sel);
      const b = await el.boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
    };
    const connect = async (srcId, srcHandle, dstId, dstHandle) => {
      const a = await handleCenter(srcId, 'source', srcHandle); const b = await handleCenter(dstId, 'target', dstHandle);
      await page.mouse.move(a.x, a.y); await page.mouse.down();
      const steps = 12; for (let i = 1; i <= steps; i++) { await page.mouse.move(a.x + (b.x - a.x) * i / steps, a.y + (b.y - a.y) * i / steps); await page.waitForTimeout(16); }
      await page.mouse.up(); await page.waitForTimeout(250);
    };

    // 2. build: Input → Text (template with two variables) → LLM → Filter → Output / Delay
    //    (drop point = the node's top-left; cards are ~180 px wide, the Text node grows with its longest line)
    //    cards are ~230 px wide at zoom 1 (the Text node ~365 with this template). Zoom the canvas out first so the
    //    whole graph — and every handle we need to drag between — sits inside the viewport while wiring.
    await page.mouse.move(900, 520);
    for (let i = 0; i < 3; i++) { await page.mouse.wheel(0, 240); await page.waitForTimeout(120); }
    await page.waitForTimeout(300);
    const z = await page.evaluate(() => parseFloat((document.querySelector('.react-flow__viewport').style.transform.match(/scale\(([\d.]+)\)/) || [0, 1])[1]));
    log.push('zoom ' + z);
    const X0 = 300, Y0 = 300;
    const at = (col, row) => [Math.round(X0 + col * z), Math.round(Y0 + row * z)];
    await drop('customInput', ...at(0, 80));
    await drop('text', ...at(330, 0));
    await drop('llm', ...at(820, 80));
    await drop('filter', ...at(1150, 80));
    await drop('customOutput', ...at(1480, -120));
    await drop('delay', ...at(1480, 360));
    await drop('note', ...at(0, 520));
    const ids = await nodeIds(); log.push(JSON.stringify(ids));
    const byType = (t) => ids.find((n) => n.type === t)?.id;

    // type the template into the Text node (it grows, and {{variables}} become input ports)
    const textNode = byType('text');
    const ta = await page.$(`.react-flow__node[data-id="${textNode}"] textarea`);
    if (ta) {
      await ta.click(); await page.keyboard.press('Control+A');
      await page.keyboard.type('Summarise {{document}} for {{audience}}.\nThree sentences, every number exact.', { delay: 4 });
      await page.waitForTimeout(400);
    }
    // a note with real content
    const noteNode = byType('note');
    const noteTa = await page.$(`.react-flow__node[data-id="${noteNode}"] textarea`);
    if (noteTa) { await noteTa.click(); await page.keyboard.type('Draft v2 — the filter drops answers under 40 words.', { delay: 4 }); }
    // click empty canvas to drop focus
    await page.mouse.click(300, 900); await page.waitForTimeout(300);

    const handlesOf = async (nodeId) => page.$$eval(`.react-flow__node[data-id="${nodeId}"] .react-flow__handle`, (hs) => hs.map((h) => ({ id: h.getAttribute('data-handleid'), kind: h.classList.contains('source') ? 'source' : 'target' })));
    const textHandles = await handlesOf(textNode); log.push('text handles: ' + JSON.stringify(textHandles));
    const llmHandles = await handlesOf(byType('llm')); log.push('llm handles: ' + JSON.stringify(llmHandles));
    const filterHandles = await handlesOf(byType('filter')); log.push('filter handles: ' + JSON.stringify(filterHandles));

    const firstTarget = (hs) => hs.find((h) => h.kind === 'target')?.id;
    const firstSource = (hs) => hs.find((h) => h.kind === 'source')?.id;
    const inputH = await handlesOf(byType('customInput'));
    try { await connect(byType('customInput'), firstSource(inputH), textNode, textHandles.find((h) => h.kind === 'target' && /document/.test(h.id || ''))?.id || firstTarget(textHandles)); } catch (e) { log.push('c1 ' + e.message); }
    try { await connect(textNode, firstSource(textHandles), byType('llm'), llmHandles.filter((h) => h.kind === 'target').slice(-1)[0]?.id); } catch (e) { log.push('c2 ' + e.message); }
    try { await connect(byType('llm'), firstSource(llmHandles), byType('filter'), firstTarget(filterHandles)); } catch (e) { log.push('c3 ' + e.message); }
    const filterSources = filterHandles.filter((h) => h.kind === 'source');
    const outH = await handlesOf(byType('customOutput')); const delayH = await handlesOf(byType('delay'));
    try { await connect(byType('filter'), filterSources[0]?.id, byType('customOutput'), firstTarget(outH)); } catch (e) { log.push('c4 ' + e.message); }
    try { await connect(byType('filter'), filterSources[1]?.id, byType('delay'), firstTarget(delayH)); } catch (e) { log.push('c5 ' + e.message); }
    await page.mouse.click(300, 900); await page.waitForTimeout(400);
    const edgeCount = await page.$$eval('.react-flow__edge', (es) => es.length); log.push('edges: ' + edgeCount);
    // fit the whole graph in view (ReactFlow's own control), then shoot
    await page.click('.react-flow__controls-fitview'); await page.waitForTimeout(600);
    await shot('pipeline');

    // 3. hover a node to reveal the remove control
    const llmBox = await (await page.$(`.react-flow__node[data-id="${byType('llm')}"]`)).boundingBox();
    await page.mouse.move(llmBox.x + llmBox.width / 2, llmBox.y + 14); await page.waitForTimeout(400);
    await shot('node-hover');
    await page.mouse.move(300, 900);

    // 4. submit → "Pipeline looks valid"
    await page.click('button:has-text("Submit")'); await page.waitForSelector('.vs-dialog', { timeout: 10000 }); await page.waitForTimeout(300);
    await shot('valid');
    await page.click('.vs-dialog .vs-button'); await page.waitForTimeout(300);

    // 5. make a cycle (Delay → Input? Input has no target; wire Delay → LLM instead) and submit → "This pipeline has a cycle"
    try { await connect(byType('delay'), firstSource(delayH), byType('llm'), llmHandles.filter((h) => h.kind === 'target')[0]?.id); } catch (e) { log.push('c6 ' + e.message); }
    await page.mouse.click(300, 900); await page.waitForTimeout(300);
    await page.click('button:has-text("Submit")'); await page.waitForSelector('.vs-dialog', { timeout: 10000 }); await page.waitForTimeout(300);
    await shot('cycle');
    await page.click('.vs-dialog .vs-button'); await page.waitForTimeout(300);

    // 6. the text node close up: zoom the canvas on it
    const tb = await (await page.$(`.react-flow__node[data-id="${textNode}"]`)).boundingBox();
    await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2);
    for (let i = 0; i < 4; i++) { await page.mouse.wheel(0, -120); await page.waitForTimeout(80); }
    await page.waitForTimeout(500);
    await shot('text-node-zoom');
    return JSON.stringify({ ok: true, log });
  } catch (e) {
    return JSON.stringify({ ok: false, error: e.message, log });
  } finally { await ctx.close(); }
}
