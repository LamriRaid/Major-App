# Switching language keeps every piece of data and is remembered after restart.
import asyncio, sys, json, datetime
sys.path.insert(0,'tools'); from harness import *
from playwright.async_api import async_playwright
res=[]
def ok(l,c,x=''): res.append(c); print(('PASS ' if c else 'FAIL ')+l+(('  ['+str(x)+']') if x and not c else ''))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        ctx=await b.new_context(viewport={'width':390,'height':844}, locale='fr-FR')
        pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.clock.set_fixed_time(datetime.datetime(2026,9,18,12,0))
        await pg.goto(U); await pg.wait_for_timeout(300)
        t=await pg.evaluate('document.body.innerText')
        ok('first launch follows a French phone', 'Créer votre personnage' in t, t[:200])
        await pg.get_by_role('button',name='Créer votre personnage').click(); await pg.fill('#f-name','Yacine')
        await pg.get_by_role('button',name="Commencer l'ascension").click(); await pg.wait_for_timeout(200)
        await pg.get_by_label('Marquer Fajr comme accomplie').click(); await pg.wait_for_timeout(1500)
        before=await pg.evaluate("JSON.parse(localStorage.getItem('major.data')).data")
        await pg.get_by_role('button',name='RÉGLAGES',exact=True).last.click(); await pg.wait_for_timeout(100)
        await pg.get_by_role('button',name='العربية').first.click(); await pg.wait_for_timeout(300)
        ok('Arabic turns the layout right-to-left', await pg.evaluate('document.documentElement.dir')=='rtl')
        ok('Arabic labels shown', 'الإعدادات' in await pg.evaluate('document.body.innerText'))
        await pg.get_by_role('button',name='English').first.click(); await pg.wait_for_timeout(300)
        ok('English back to left-to-right', await pg.evaluate('document.documentElement.dir')=='ltr')
        await pg.get_by_role('button',name='العربية').first.click(); await pg.wait_for_timeout(1500)
        after=await pg.evaluate("JSON.parse(localStorage.getItem('major.data')).data")
        strip=lambda d: {k:v for k,v in d.items() if k!='lang'}
        ok('no data changed by switching', strip(before)==strip(after), [k for k in before if before.get(k)!=after.get(k)])
        ok('choice saved', after.get('lang')=='ar', after.get('lang'))
        await pg.reload(); await pg.wait_for_timeout(400)
        ok('Arabic kept after restart', await pg.evaluate('document.documentElement.dir')=='rtl' and 'Yacine' in await pg.evaluate('document.body.innerText'))
        ok('no page errors', not errs, errs)
        print(f'{sum(res)}/{len(res)} passed'); await b.close()
asyncio.run(main())
