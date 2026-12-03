import asyncio, sys, datetime
sys.path.insert(0,'tools'); from harness import *
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for layout,vp in [('portrait',(390,844)),('landscape',(844,390))]:
            ctx=await b.new_context(viewport={'width':vp[0],'height':vp[1]}); pg=await ctx.new_page()
            errs=[]; pg.on('pageerror',lambda e: errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and errs.append(m.text))
            await pg.clock.set_fixed_time(datetime.datetime(2026,9,18,12,0))
            calls=[]; await route_aladhan(pg, calls)
            await pg.goto(f'{U}?layout={layout}'); await pg.wait_for_timeout(250)
            await pg.screenshot(path=f'/home/claude/shots/s4-{layout}-welcome.png', full_page=(layout=='portrait'))
            await pg.get_by_role('button',name='Create your character').click(); await pg.get_by_role('button',name='Begin the ascent').click()
            for s in ['dash','calendar','character','quests','trackers','money','settings']:
                await pg.goto(f'{U}?start={s}&layout={layout}'); await pg.wait_for_timeout(250)
                await pg.screenshot(path=f'/home/claude/shots/s4-{layout}-{s}.png', full_page=(layout=='portrait'))
            print(layout,'errors:',errs[:5]); await ctx.close()
        await b.close()
asyncio.run(main())
