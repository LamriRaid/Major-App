# Visits every screen, tab and form state in fr and ar, portrait and landscape,
# and lists text that has no translation. Screenshots go to shots/.
import asyncio, sys, json, datetime
sys.path.insert(0,'tools'); from harness import *
from playwright.async_api import async_playwright
DT=datetime.datetime
SHOTS='--shots' in sys.argv
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':390,'height':844})
        pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
        calls=[]; await route_aladhan(pg, calls)
        await pg.clock.set_fixed_time(DT(2026,9,18,12,0))
        await pg.goto(U+'?lang=en'); await pg.wait_for_timeout(300)
        S=lambda o: pg.evaluate('o=>window.__majorApp.setState(o)', o)
        async def nav(n): await pg.get_by_role('button',name=n,exact=True).last.click(); await pg.wait_for_timeout(120)
        # welcome + onboarding pages in every language first
        missing=set()
        async def collect(lang):
            for k in await pg.evaluate('window.__i18nMissing()'): missing.add((lang,k))
        await pg.get_by_role('button',name='Create your character').click(); await pg.fill('#f-name','Yacine')
        await pg.get_by_role('button',name='Begin the ascent').click(); await pg.wait_for_timeout(200)
        await nav('SETTINGS'); await pg.fill('#pc-city','Algiers'); await pg.fill('#pc-country','Algeria')
        await pg.get_by_role('button',name='Update times').click(); await pg.wait_for_timeout(400)
        await nav('HOME'); await pg.get_by_label('Mark Fajr as done').click(); await pg.get_by_role('button',name='Mark as done').click()
        await nav('QUESTS'); await pg.fill('#nq-title','Call the bank'); await pg.get_by_role('button',name='Add',exact=True).click()
        await pg.fill('#nq-title','Read tafsir'); await pg.get_by_role('button',name='Add',exact=True).click()
        await pg.get_by_role('button',name='Call the bank').first.click()
        await nav('TRACKERS')
        await S({'tab':'books','bTitle':'The Road','bAuthor':'','bPages':'300'}); await pg.evaluate('window.__majorApp.addBook()')
        await S({'bTitle':'Dune','bAuthor':'Frank Herbert','bPages':'20'}); await pg.evaluate('window.__majorApp.addBook()')
        await pg.wait_for_timeout(100)
        await nav('MONEY'); await pg.get_by_role('button',name='Add account').first.click()
        await pg.fill('#na-nick','Everyday'); await pg.fill('#na-bal','50000'); await pg.get_by_role('button',name='Add account').last.click()
        await pg.fill('#tx-label','Groceries'); await pg.fill('#tx-amt','2500'); await pg.get_by_role('button',name='Add transaction').click()
        await pg.fill('#pp-name','Rent'); await pg.fill('#pp-amt','35000'); await pg.fill('#pp-due','2026-09-25'); await pg.get_by_role('button',name='Schedule payment').click()
        await pg.wait_for_timeout(200)
        states=[('dash',{}),('quests',{'filter':'all'}),('quests',{'filter':'body'}),('calendar',{}),('character',{}),
                ('money',{'naOpen':False}),('money',{'naOpen':True}),('settings',{'setCol':'rates'}),('settings',{'setCol':'prayer'}),('settings',{'resetArm':True})]
        for tb in ['workouts','books','work','study','prayers','week']: states.append(('trackers',{'tab':tb}))
        for lang in ['fr','ar']:
            for layout in ['portrait','landscape']:
                if layout=='landscape': await pg.set_viewport_size({'width':844,'height':390})
                else: await pg.set_viewport_size({'width':390,'height':844})
                await S({'lang':lang,'layout':layout,'resetArm':False}); await pg.wait_for_timeout(150)
                for i,(scr,extra) in enumerate(states):
                    o=dict(extra); o['screen']=scr; await S(o); await pg.wait_for_timeout(120)
                    if SHOTS and lang=='ar': await pg.screenshot(path=f'shots/{lang}-{layout}-{i:02d}-{scr}.png')
                await S({'screen':'welcome','onbStep':1}); await pg.wait_for_timeout(100)
                if SHOTS and lang=='ar': await pg.screenshot(path=f'shots/{lang}-{layout}-welcome1.png')
                await S({'onbStep':2}); await pg.wait_for_timeout(100)
                if SHOTS and lang=='ar': await pg.screenshot(path=f'shots/{lang}-{layout}-welcome2.png')
                await S({'screen':'dash','resetArm':False})
            await collect(lang)
        out=sorted(k for l,k in missing)
        uniq=sorted(set(out))
        json.dump(uniq, open('tools/missing.json','w'), ensure_ascii=False, indent=0)
        print('missing keys:',len(uniq)); print('page errors:',errs)
        await b.close()
asyncio.run(main())
