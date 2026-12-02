"""LeadShala home scroll capture: production build (`next build && next start -p 3100`), 1600x1000 @2x,
SwiftShader WebGL so the particle scenes render headless. Writes home-hero.png and home-NN.png every 900 px."""
import asyncio, sys
from playwright.async_api import async_playwright
OUT='raw-leadshala'
async def main():
    import os; os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width':1600,'height':1000}, device_scale_factor=2, locale='en-US')
        p = await ctx.new_page()
        await p.goto('http://localhost:3100/', wait_until='load'); await p.wait_for_timeout(5000)
        await p.screenshot(path=f'{OUT}/home-hero.png', timeout=60000); print('hero', flush=True)
        H = await p.evaluate('document.documentElement.scrollHeight'); print('height', H)
        y=0; k=0
        while y < H - 1000 and k < 14:
            y += 900; k += 1
            await p.mouse.wheel(0, 900); await p.wait_for_timeout(1800)
            await p.screenshot(path=f'{OUT}/home-{k:02d}.png', timeout=60000)
        print('scrolled', k, flush=True)
        await b.close()
asyncio.run(main())
