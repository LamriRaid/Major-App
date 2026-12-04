import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
H=functools.partial(http.server.SimpleHTTPRequestHandler, directory='.')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8799),H); threading.Thread(target=srv.serve_forever,daemon=True).start()
jobs=[('icon',1024,'assets/icon-only.png',False),('fg',1024,'assets/icon-foreground.png',True),('bg',1024,'assets/icon-background.png',False),
      ('splash',2732,'assets/splash.png',False),('splash',2732,'assets/splash-dark.png',False)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for k,s,out,transparent in jobs:
            pg=await b.new_page(viewport={'width':s,'height':s})
            await pg.goto(f'http://127.0.0.1:8799/tools/brand/art.html?k={k}&s={s}'); await pg.wait_for_timeout(400)
            await pg.evaluate('document.fonts.ready')
            await pg.screenshot(path=out, omit_background=transparent); await pg.close(); print('wrote',out)
        await b.close()
asyncio.run(main()); srv.shutdown()
