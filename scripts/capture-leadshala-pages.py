"""LeadShala inner pages: python capture-leadshala-pages.py /work=work /products=products ...
Same server and viewport as capture-leadshala-home.py; one shot at the top of each page and one 950 px down."""
import asyncio, sys
from playwright.async_api import async_playwright
OUT='raw-leadshala'
PAGES=[a.split('=') for a in sys.argv[1:]]
async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width':1600,'height':1000}, device_scale_factor=2, locale='en-US')
        p = await ctx.new_page()
        for path, name in PAGES:
            await p.goto('http://localhost:3100'+path, wait_until='load'); await p.wait_for_timeout(4500)
            await p.screenshot(path=f'{OUT}/{name}.png', timeout=60000)
            await p.mouse.wheel(0, 950); await p.wait_for_timeout(2200)
            await p.screenshot(path=f'{OUT}/{name}-2.png', timeout=60000); print('ok', name, flush=True)
        await b.close()
asyncio.run(main())
