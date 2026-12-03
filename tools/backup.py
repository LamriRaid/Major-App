# Backup round trip: export everything from one phone, restore it on a fresh one.
import asyncio, sys, json, datetime
sys.path.insert(0,'tools'); from harness import *
from playwright.async_api import async_playwright
res=[]
def ok(l,c,x=''): res.append(c); print(('PASS ' if c else 'FAIL ')+l+(('  ['+str(x)[:300]+']') if x and not c else ''))
KEEP=['name','birth','weight','height','xp','xpLog','prayers','pagesLog','quests','workouts','books','workLog','studyLog','accounts','txns','planned','rates','notif','prayerCfg','accent']
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        a=await b.new_context(viewport={'width':390,'height':844}, accept_downloads=True); pg=await a.new_page()
        errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
        calls=[]; await route_aladhan(pg, calls)
        await pg.clock.set_fixed_time(datetime.datetime(2026,9,18,12,0))
        await pg.goto(U+'?lang=en'); await pg.wait_for_timeout(300)
        await pg.get_by_role('button',name='Create your character').click(); await pg.fill('#f-name','Yacine'); await pg.fill('#f-weight','72')
        await pg.get_by_role('button',name='Begin the ascent').click(); await pg.wait_for_timeout(200)
        await pg.get_by_label('Mark Fajr as done').click(); await pg.get_by_role('button',name='Mark as done').click()
        await pg.get_by_role('button',name='QUESTS',exact=True).last.click(); await pg.fill('#nq-title','مراجعة الدرس'); await pg.get_by_role('button',name='Add',exact=True).click()
        await pg.get_by_role('button',name='MONEY',exact=True).last.click(); await pg.get_by_role('button',name='Add account').first.click()
        await pg.fill('#na-nick','Everyday'); await pg.fill('#na-bal','50000'); await pg.get_by_role('button',name='Add account').last.click()
        await pg.fill('#tx-label','Groceries'); await pg.fill('#tx-amt','2500'); await pg.get_by_role('button',name='Add transaction').click()
        await pg.evaluate("window.__majorApp.setState({lang:'ar'})"); await pg.wait_for_timeout(1500)
        src=await pg.evaluate("window.__majorApp.state")
        await pg.evaluate("window.__majorApp.setState({screen:'settings'})"); await pg.wait_for_timeout(150)
        async with pg.expect_download() as dl: await pg.get_by_role('link',name='تصدير').click()
        d=await dl.value; f='/tmp/claude-0/-home-claude/3f37499d-6f09-5632-8453-f2465be6191c/scratchpad/'+d.suggested_filename; await d.save_as(f)
        doc=json.load(open(f,encoding='utf8'))
        ok('backup file named by date ('+d.suggested_filename+')', d.suggested_filename=='major-data-2026-09-18.json')
        ok('backup is a Major export', doc.get('app')=='Major' and doc.get('version',0)>=2, list(doc)[:5])
        ok('Arabic text kept intact in the file', any(q['title']=='مراجعة الدرس' for q in doc['data']['quests']))
        # fresh phone, French
        c=await b.new_context(viewport={'width':390,'height':844}, locale='fr-FR'); p2=await c.new_page(); p2.on('pageerror',lambda e: errs.append(str(e)))
        await p2.clock.set_fixed_time(datetime.datetime(2026,9,20,9,0))
        await p2.goto(U); await p2.wait_for_timeout(300)
        await p2.get_by_role('button',name='Créer votre personnage').click(); await p2.fill('#f-name','X')
        await p2.get_by_role('button',name="Commencer l'ascension").click(); await p2.wait_for_timeout(200)
        await p2.evaluate("window.__majorApp.setState({screen:'settings'})"); await p2.wait_for_timeout(150)
        await p2.locator('input[type=file][accept*="json"]').set_input_files(f); await p2.wait_for_timeout(500)
        dst=await p2.evaluate("window.__majorApp.state")
        diff=[k for k in KEEP if json.dumps(src.get(k),sort_keys=True)!=json.dumps(dst.get(k),sort_keys=True)]
        ok('every record restored on the new phone', not diff, diff)
        ok('restore confirmed in French', 'Données importées' in await p2.evaluate('document.body.innerText'))
        await p2.reload(); await p2.wait_for_timeout(400)
        dst2=await p2.evaluate("window.__majorApp.state")
        ok('restored data survives a restart', all(json.dumps(src.get(k),sort_keys=True)==json.dumps(dst2.get(k),sort_keys=True) for k in KEEP))
        # a wrong file is refused and nothing is lost
        open('/tmp/claude-0/-home-claude/3f37499d-6f09-5632-8453-f2465be6191c/scratchpad/bad.json','w').write('{"hello":1}')
        await p2.evaluate("window.__majorApp.setState({screen:'settings'})"); await p2.wait_for_timeout(150)
        await p2.locator('input[type=file][accept*="json"]').set_input_files('/tmp/claude-0/-home-claude/3f37499d-6f09-5632-8453-f2465be6191c/scratchpad/bad.json'); await p2.wait_for_timeout(400)
        dst3=await p2.evaluate("window.__majorApp.state")
        tx=await p2.evaluate('document.body.innerText'); ok('a file that is not a backup is refused', "n'est pas une sauvegarde Major" in tx, tx[-300:])
        ok('refused file changes nothing', all(json.dumps(dst2.get(k),sort_keys=True)==json.dumps(dst3.get(k),sort_keys=True) for k in KEEP))
        ok('no page errors', not errs, errs)
        print(f'{sum(res)}/{len(res)} passed'); await b.close()
asyncio.run(main())
