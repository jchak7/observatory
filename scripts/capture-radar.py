"""Render the downloaded YC Hiring Radar artifact and capture real views.

Usage: python3 -I radar_shoot.py <radar.html> <outdir> [step...]
Google Fonts requests are answered from locally installed @fontsource files,
so the page renders in its real typefaces without network access.
"""
import sys, pathlib, json
from playwright.sync_api import sync_playwright

SRC = pathlib.Path(sys.argv[1]).resolve()
OUT = pathlib.Path(sys.argv[2]); OUT.mkdir(parents=True, exist_ok=True)
STEPS = sys.argv[3:] or ['probe']
F = pathlib.Path('/home/claude/fonts-npm/node_modules')
FILES = {
    'brico.woff2': F / '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2',
    'is400.woff2': F / '@fontsource/instrument-sans/files/instrument-sans-latin-400-normal.woff2',
    'is400i.woff2': F / '@fontsource/instrument-sans/files/instrument-sans-latin-400-italic.woff2',
    'is500.woff2': F / '@fontsource/instrument-sans/files/instrument-sans-latin-500-normal.woff2',
    'is600.woff2': F / '@fontsource/instrument-sans/files/instrument-sans-latin-600-normal.woff2',
    'jb400.woff2': F / '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2',
    'jb600.woff2': F / '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-600-normal.woff2',
}
CSS = """
@font-face{font-family:'Bricolage Grotesque';font-weight:200 800;src:url(https://localfonts.test/brico.woff2) format('woff2')}
@font-face{font-family:'Instrument Sans';font-weight:400;src:url(https://localfonts.test/is400.woff2) format('woff2')}
@font-face{font-family:'Instrument Sans';font-weight:400;font-style:italic;src:url(https://localfonts.test/is400i.woff2) format('woff2')}
@font-face{font-family:'Instrument Sans';font-weight:500;src:url(https://localfonts.test/is500.woff2) format('woff2')}
@font-face{font-family:'Instrument Sans';font-weight:600;src:url(https://localfonts.test/is600.woff2) format('woff2')}
@font-face{font-family:'JetBrains Mono';font-weight:400;src:url(https://localfonts.test/jb400.woff2) format('woff2')}
@font-face{font-family:'JetBrains Mono';font-weight:600;src:url(https://localfonts.test/jb600.woff2) format('woff2')}
"""

def route(r):
    u = r.request.url
    if 'fonts.googleapis.com' in u:
        return r.fulfill(status=200, content_type='text/css', body=CSS)
    if 'localfonts.test' in u:
        name = u.rsplit('/', 1)[1]
        return r.fulfill(status=200, content_type='font/woff2', body=FILES[name].read_bytes(),
                         headers={'access-control-allow-origin': '*'})
    if u.startswith('file:'):
        return r.continue_()
    return r.abort()

def chip(pg, text):
    pg.locator('button.chip', has_text=text).first.click(); pg.wait_for_timeout(500)

def to(pg, sel, nth=0, off=None):
    el = pg.locator(sel).nth(nth)
    el.scroll_into_view_if_needed()
    y = el.evaluate('e => e.getBoundingClientRect().top + scrollY')
    if off is None: off = pg.evaluate("document.querySelector('.toolbar').offsetHeight") + 18
    pg.evaluate(f'scrollTo(0, {y} - {off})'); pg.wait_for_timeout(400)

def do(pg, step):
    if step == 'overview':
        pass
    elif step == 'card':          # a company with an APPLY NOW role
        pg.fill('input[type=search]', 'MixRank'); pg.wait_for_timeout(600); to(pg, '.co')
    elif step == 'roles':
        pg.fill('input[type=search]', 'Instacart'); pg.wait_for_timeout(600); to(pg, '.co .jobs')
    elif step == 'oss':
        chip(pg, 'can contribute a PR'); to(pg, '.co', 3)
    elif step == 'relocate':
        pg.select_option('select >> nth=0', 'D'); pg.wait_for_timeout(600); to(pg, '.co')
    elif step == 'lane':
        chip(pg, 'QA/SDET'); to(pg, '.co')
    elif step == 'filters':
        chip(pg, 'fits me'); chip(pg, 'has GitHub'); chip(pg, 'AI/LLM')
        pg.evaluate('scrollTo(0, 120)')
    elif step == 'status':
        pg.fill('input[type=search]', 'MixRank'); pg.wait_for_timeout(600); to(pg, '.statusrow', off=420)
    elif step == 'coverage':
        to(pg, '.foot', off=0)
    elif step == 'all':
        pg.select_option('select >> nth=0', 'all'); pg.wait_for_timeout(800)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for step in STEPS:
        theme = 'light' if step.endswith('-light') else 'dark'
        ctx = b.new_context(viewport={'width': 1440, 'height': 900}, device_scale_factor=2, color_scheme=theme)
        pg = ctx.new_page(); pg.route('**/*', route)
        pg.goto(SRC.as_uri(), wait_until='load'); pg.wait_for_timeout(1200)
        pg.evaluate('document.fonts.ready')
        if step == 'probe':
            info = pg.evaluate("""() => ({
              buttons:[...document.querySelectorAll('.toolbar button, .toolbar select, .chip, button')].slice(0,80).map(e=>e.tagName+':'+(e.textContent||'').trim().slice(0,40)+':'+(e.className||'')),
              selects:[...document.querySelectorAll('select')].map(s=>[...s.options].map(o=>o.value+'='+o.text)),
              cards:document.querySelectorAll('article, .card, .co').length,
              h:document.body.scrollHeight})""")
            print(json.dumps(info, indent=1))
        else:
            do(pg, step.removesuffix('-light'))
        pg.screenshot(path=str(OUT / f'{step}.png'))
        ctx.close()
    b.close()
