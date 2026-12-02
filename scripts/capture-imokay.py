"""I'm Okay capture (Playwright, Pixel 9 viewport 412x915 @2x, dark theme + one light + elder mode).
Run the app first: apps/api on :4000 (NODE_ENV=development, local Postgres) and apps/web `next dev` on :3000,
seeded with scripts/seed-imokay-demo.cjs. Writes PNGs to OUT; export with scripts/export-shots.py."""
import asyncio
from playwright.async_api import async_playwright
BASE='http://localhost:3000'; OUT='raw-imokay'
HIDE="nextjs-portal{display:none!important}"
async def ctxp(b, ls=None, scheme='light'):
    ctx = await b.new_context(viewport={'width':412,'height':915}, device_scale_factor=2, is_mobile=True, has_touch=True, locale='en-IN', timezone_id='Asia/Kolkata', color_scheme=scheme)
    init = "document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='%s';document.head.appendChild(s)});" % HIDE
    for k,v in (ls or {}).items(): init += "try{localStorage.setItem(%r,%r)}catch(e){};" % (k,v)
    await ctx.add_init_script(init)
    p = await ctx.new_page(); return ctx, p
async def go(p, path, wait=4500):
    await p.goto(BASE+path, wait_until='load', timeout=120000); await p.wait_for_timeout(wait)
async def shot(p, name):
    import os
    try: await p.screenshot(path=f'{OUT}/{name}.png', timeout=45000)
    except Exception as e:
        print('retry frozen', name, flush=True); await p.screenshot(path=f'{OUT}/{name}.png', timeout=60000, animations='disabled')
    print('shot', name, flush=True)
async def main():
    import os; os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        import os
        ctx, p = await ctxp(b, {'imokay-theme':'dark'}, 'dark')
        await go(p,'/')
        if not os.path.exists(f'{OUT}/home.png'): await go(p,'/'); await shot(p,'home')
        if not os.path.exists(f'{OUT}/checkin-pending.png'): await p.click('#demo-checkin-btn'); await p.wait_for_timeout(1500); await shot(p,'checkin-pending')
        if not os.path.exists(f'{OUT}/sos-sheet.png'):
            await go(p,'/'); await p.get_by_text('SOS', exact=True).first.click(); await p.wait_for_timeout(1500); await shot(p,'sos-sheet')
        import os
        for path,name in [('/history/','history'),('/weekly-summary/','weekly'),('/report-card/','report-card'),('/reminders/','reminders'),('/settings/','settings'),('/pricing/','pricing'),('/support/','support'),('/onboarding/','onboarding-legal')]:
            if os.path.exists(f'{OUT}/{name}.png'): continue
            try: await go(p,path,6000); await shot(p,name)
            except Exception as e: print('FAIL', name, e, flush=True)
        await go(p,'/reminders/',5000)
        try:
            await p.get_by_text('Medicines').first.click(); await p.wait_for_timeout(2000); await shot(p,'reminders-meds')
        except Exception as e: print('meds tab', e)
        await go(p,'/support/',5000)
        try:
            await p.get_by_text('Ask Nora').first.click(); await p.wait_for_timeout(2500); await shot(p,'ask-nora')
        except Exception as e: print('nora', e)
        await ctx.close()
        ctx, p = await ctxp(b, {'imokay-theme':'light'}, 'light'); await go(p,'/',6000); await shot(p,'home-light'); await ctx.close()
        ctx, p = await ctxp(b, {'imokay-elder-mode':'true','imokay-theme':'dark'}, 'dark'); await go(p,'/',6000); await shot(p,'home-elder'); await ctx.close()
        await b.close()
asyncio.run(main())
