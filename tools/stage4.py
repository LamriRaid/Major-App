import asyncio, sys, json, datetime, subprocess
sys.path.insert(0,'tools'); from harness import *
from playwright.async_api import async_playwright
DT=datetime.datetime
results=[]
def ok(label,c,extra=''):
    results.append(c); print(('PASS ' if c else 'FAIL ')+label+(('  ['+str(extra)+']') if extra and not c else ''))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':390,'height':844}, accept_downloads=True)
        pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
        calls=[]; mode={'m':'ok'}
        async def handler(route):
            url=route.request.url; calls.append(url)
            q=parse_qs(urlparse(url).query)
            if mode['m']=='offline': return await route.abort()
            if q.get('city',[''])[0].lower()=='atlantis':
                return await route.fulfill(status=400, content_type='application/json', body=json.dumps({'code':400,'status':'BAD_REQUEST','data':'Unable to find a location'}))
            await route.fulfill(status=200, content_type='application/json', body=json.dumps(aladhan_month(int(q['year'][0]),int(q['month'][0]))))
        await pg.route('https://api.aladhan.com/**', handler)
        T=lambda: pg.evaluate('document.body.innerText')
        store=lambda: pg.evaluate("JSON.parse(localStorage.getItem('major.data')).data")
        async def nav(n): await pg.get_by_role('button',name=n,exact=True).last.click(); await pg.wait_for_timeout(120)
        async def set_time(dt):
            await pg.clock.set_fixed_time(dt); await pg.evaluate("document.dispatchEvent(new Event('visibilitychange'))"); await pg.wait_for_timeout(250)
        async def tab(n): await pg.get_by_role('button',name=n,exact=True).first.click(); await pg.wait_for_timeout(100)

        await pg.clock.set_fixed_time(DT(2026,9,18,12,0))
        await pg.goto(U); await pg.wait_for_timeout(300)
        await pg.get_by_role('button',name='Create your character').click(); await pg.fill('#f-name','Yacine')
        await pg.get_by_role('button',name='Begin the ascent').click(); await pg.wait_for_timeout(200)
        t=await T()
        ok('first run is empty: level 1, 0 XP', 'LEVEL\n1' in t or '1\nNovice' in t, t[:200])
        ok('real date on Home (FRI 18 SEP 2026)', 'FRI · 18 SEP 2026' in t)
        ok('prayer card asks for a location', 'SET LOCATION' in t)
        ok('no request before a location is set', len(calls)==0)

        # ---- prayer times
        await nav('SETTINGS')
        await pg.fill('#pc-city','Algiers'); await pg.fill('#pc-country','Algeria')
        await pg.get_by_role('button',name='Update times').click(); await pg.wait_for_timeout(400)
        ok('fetches with Algeria method 19, standard school, this month', calls and 'method=19' in calls[-1] and 'school=0' in calls[-1] and 'month=9' in calls[-1] and 'year=2026' in calls[-1], calls[-1:] )
        ok('status confirms the city', 'Times for Algiers' in await T())
        await nav('HOME'); t=await T()
        ok('dashboard shows real times for today (Fajr 05:16)', '05:16' in t, t[t.find('PRAYERS'):t.find('PRAYERS')+150])
        ok('place label is the city', 'ALGIERS · 18 SEP' in t)
        await nav('SETTINGS'); await pg.get_by_role('button',name='Hanafi').click()
        ok('changing madhab asks to update', 'Tap Update times' in await T())
        await pg.get_by_role('button',name='Update times').click(); await pg.wait_for_timeout(400)
        ok('Hanafi sends school=1', 'school=1' in calls[-1])
        await pg.fill('#pc-city','Atlantis'); await pg.get_by_role('button',name='Update times').click(); await pg.wait_for_timeout(400)
        ok('unknown city explained', 'Location not found' in await T())
        await pg.fill('#pc-city','Algiers'); mode['m']='offline'
        await pg.get_by_role('button',name='Update times').click(); await pg.wait_for_timeout(400)
        ok('offline explained', 'No connection' in await T())
        await nav('HOME'); ok('cached times still shown offline', '05:16' in await T() or ':' in (await T()).split('PRAYERS')[1][:120])
        mode['m']='ok'; await nav('SETTINGS'); await pg.get_by_role('button',name='Standard').click(); await pg.get_by_role('button',name='Update times').click(); await pg.wait_for_timeout(400)

        # ---- logging on real dates
        await nav('HOME')
        await pg.get_by_label('Mark Fajr as done').click(); await pg.wait_for_timeout(100)
        await pg.get_by_role('button',name='Mark as done').click(); await pg.wait_for_timeout(500)
        d=await store()
        ok('prayer stored under the real date', d['prayers'].get('2026-09-18',{}).get('fajr')==1, d['prayers'])
        ok('workout stored with date 2026-09-18', d['workouts'] and d['workouts'][0]['date']=='2026-09-18')
        ok('XP ledger for the day (15 + 50)', sum(d['xpLog']['2026-09-18'].values())==65, d['xpLog'])
        await nav('QUESTS'); await pg.fill('#nq-title','Call the bank'); await pg.get_by_role('button',name='Add',exact=True).click()
        await pg.fill('#nq-title','Read tafsir'); await pg.get_by_role('button',name='Add',exact=True).click()
        await pg.get_by_role('button',name='Call the bank').first.click(); await pg.wait_for_timeout(400)
        q=[x for x in (await store())['quests'] if x['title']=='Call the bank'][0]
        ok('quest stamped when ticked', q['done'] and q['doneOn']=='2026-09-18' and q['doneAt'].startswith('2026-09-18'), q)
        await nav('TRACKERS'); await tab('Prayers')
        ok('future prayer cells cannot be ticked', await pg.get_by_label('Fajr on Saturday (not yet)').is_disabled())
        await nav('CALENDAR'); t=await T()
        ok('calendar detail lists what happened today', 'Workout, 30 min' in t and '1 of 5 prayers kept' in t and 'Quest: Call the bank' in t, t[t.find('TODAY'):t.find('TODAY')+300])

        # ---- midnight
        await set_time(DT(2026,9,19,0,1)); await nav('HOME'); t=await T()
        ok('rolls over at midnight: SAT 19 SEP', 'SAT · 19 SEP 2026' in t)
        ok('new day starts with 0/5 prayers', '0 / 5 COMPLETED' in t)
        ok('streak carries from yesterday (day 1)', 'DAY 1 OF STREAK' in t)
        ok('workout button reset for the new day', 'Mark as done' in t)
        await pg.get_by_label('Mark Dhuhr as done').click(); await pg.wait_for_timeout(200)
        ok('logging today extends the streak (day 2)', 'DAY 2 OF STREAK' in await T())
        await nav('CALENDAR'); await pg.locator('button[aria-label^="18 September,"]').click(); await pg.wait_for_timeout(100)
        t=await T(); ok('yesterday keeps its history on the calendar', 'FRIDAY' in t and 'Workout, 30 min' in t and '90' in t, t[t.find('FRIDAY'):t.find('FRIDAY')+200])

        # ---- skip a day: streak breaks
        await set_time(DT(2026,9,21,9,0)); await nav('HOME'); t=await T()
        ok('missed day breaks the streak', 'LOG ANYTHING TO START A STREAK' in t)
        await nav('TRACKERS'); await tab('Week'); t=await T()
        ok('new week: range 21-27 SEP 2026', '21-27 SEP 2026' in t)
        ok('last week quest not counted this week', '0\nQST' in t, t[t.find('WEEK IN REVIEW'):t.find('WEEK IN REVIEW')+120])
        await tab('Prayers'); t=await T()
        ok('prayer grid is the new week (0% so far)', '0% COMPLETION' in t)

        # PDF for previous week content check: go back to 18th week by setting clock
        await set_time(DT(2026,9,19,20,0)); await nav('TRACKERS'); await tab('Week')
        async with pg.expect_download() as dl: await pg.get_by_role('link',name='Export PDF').click()
        f=await (await dl.value).path(); name=(await dl.value).suggested_filename
        info=subprocess.run(['pdfinfo',f],capture_output=True,text=True)
        ok('PDF file named by ISO week ('+name+')', name=='major-2026-week-38.pdf')
        ok('PDF opens: A4 pages', 'Pages:' in info.stdout and '595 x 842' in info.stdout, info.stdout+info.stderr)
        rep=json.dumps(await pg.evaluate('window.__majorApp.weekReport()'))
        ok('report covers 14-20 SEP 2026 with real entries', '14-20 SEP 2026' in rep and 'Call the bank' in rep and 'Workout' in rep and '2 of 35' in rep, rep[:600])

        # ---- money
        await nav('MONEY'); ok('money starts with no accounts', 'Add an account to record' in await T())
        await pg.get_by_role('button',name='Add account').first.click()
        await pg.fill('#na-nick','Everyday'); await pg.fill('#na-num','4821'); await pg.fill('#na-bal','50000')
        await pg.get_by_label('Card colour 2').click()
        t=await T(); ok('live preview of the new card', '•••• •••• •••• 4821' in t and '50 000 DA' in t)
        await pg.get_by_role('button',name='Add account').last.click(); await pg.wait_for_timeout(150)
        t=await T(); ok('account created, balance in dinars', 'Everyday' in t and '50 000 DA' in t)
        await pg.fill('#tx-label','Groceries'); await pg.fill('#tx-amt','2500'); await pg.get_by_role('button',name='Add transaction').click(); await pg.wait_for_timeout(100)
        ok('expense updates balance (47 500 DA)', '47 500 DA' in await T())
        await pg.fill('#pp-name','Rent'); await pg.fill('#pp-amt','35000'); await pg.fill('#pp-due','2026-09-25'); await pg.get_by_role('button',name='Schedule payment').click()
        await nav('SETTINGS'); await pg.get_by_label('Turn on Planned payments').click(); await nav('MONEY'); await pg.wait_for_timeout(700)
        sched=await pg.evaluate('(window.__majorScheduled||[]).map(n=>({k:n.kind,at:new Date(n.at).toString(),t:n.title,b:n.body}))')
        pay=[n for n in sched if n['k']=='payment']
        ok('payment reminder 2 days before, 09:00', pay and 'Wed Sep 23 2026 09:00' in pay[0]['at'] and 'Rent due 25 SEP' in pay[0]['t'], pay)
        for n in ['Savings','Travel']:
            await pg.get_by_role('button',name='Add account').first.click(); await pg.fill('#na-nick',n); await pg.get_by_role('button',name='Add account').last.click(); await pg.wait_for_timeout(100)
        ok('limit of three accounts (add hidden)', await pg.get_by_role('button',name='Add account').count()==0)
        ok('net worth sums accounts', '47 500 DA' in (await T()).split('NET WORTH')[1][:30])
        await nav('CALENDAR'); ok('planned payment shows on the calendar', await pg.get_by_label('25 September, 1 logged').count()==1)

        # ---- reminder plan
        await set_time(DT(2026,9,19,14,0)); await pg.wait_for_timeout(800)
        sched=await pg.evaluate('(window.__majorScheduled||[]).map(n=>({k:n.kind,at:new Date(n.at).toString(),t:n.title}))')
        kinds={n['k'] for n in sched}
        ok('reminders planned: prayers, quests, payment', {'prayer','quest','payment'} <= kinds, kinds)
        ok('no reminder for a prayer already ticked (Dhuhr today)', not any(n['t'].startswith('Dhuhr') and 'Sep 19' in n['at'] for n in sched))
        ok('quest reminder at 19:00 today', any(n['k']=='quest' and 'Sep 19 2026 19:00' in n['at'] for n in sched))
        await nav('SETTINGS'); await pg.get_by_label('Turn off Prayer times').click(); await pg.wait_for_timeout(800)
        sched=await pg.evaluate('(window.__majorScheduled||[]).map(n=>n.kind)')
        ok('turning prayer toggle off removes prayer reminders', 'prayer' not in sched)
        ids=await pg.evaluate('(window.__majorScheduled||[]).map(n=>n.id)')
        ok('reminder ids are valid 32-bit and unique', all(0<i<2**31 for i in ids) and len(ids)==len(set(ids)))

        # ---- persistence of the new model
        await pg.reload(); await pg.wait_for_timeout(400); await nav('MONEY'); t=await T()
        ok('accounts + planned survive restart', 'Everyday' in t and 'Rent' in t)
        await nav('HOME'); ok('prayer times cached across restart', '05:16' in await T() or 'ALGIERS' in await T())

        # ---- badges from history, via import
        days=[(datetime.date(2026,9,19)-datetime.timedelta(days=i)).isoformat() for i in range(31)]
        doc={'app':'Major','version':2,'data':{'xp':{'body':0,'mind':0,'spirit':465,'work':0},
             'xpLog':{d:{'spirit':15} for d in days},'prayers':{d:{'fajr':1} for d in days}}}
        open('/tmp/hist.json','w').write(json.dumps(doc))
        await nav('SETTINGS'); await pg.locator('input[type=file][accept*="json"]').set_input_files('/tmp/hist.json'); await pg.wait_for_timeout(300)
        await nav('CHARACTER'); t=await T()
        ok('30 Fajr unlocks First Light, 31-day run unlocks Unbroken', '2 OF 8 BADGES' in t, t[:120])

        # ---- migration from the stage-3 format
        await pg.goto(U+'x404'); await pg.evaluate("""localStorage.setItem('major.data', JSON.stringify({version:1,onboarded:true,data:{name:'Old',xp:{body:1980,mind:1,spirit:1,work:1},prayerWeek:{},accent:'teal'}}))""")
        await pg.goto(U); await pg.wait_for_timeout(400); t=await T()
        ok('v1 save migrates: profile + accent kept, demo XP dropped', 'Old' in t and 'LEVEL\n1' in t or ('Old' in t and '0 / 500 XP' in t), t[:160])

        # ---- landscape
        await pg.set_viewport_size({'width':844,'height':390}); await nav('SETTINGS'); await pg.get_by_role('button',name='Landscape').click(); await pg.wait_for_timeout(300)
        await pg.get_by_role('button',name='PRAYER TIMES',exact=True).click(); await pg.wait_for_timeout(150)
        ok('landscape settings show prayer panel', await pg.locator('#pc-city').count()==1)
        await pg.screenshot(path='/home/claude/shots/s4-land-settings.png')
        await nav('MONEY'); await pg.get_by_role('button',name='Add account').first.click(); await pg.wait_for_timeout(100)
        await pg.fill('#na-nick','Wallet'); await pg.get_by_role('button',name='Add account').last.click(); await pg.wait_for_timeout(150)
        ok('landscape add-account works', 'Wallet' in await T())
        await pg.screenshot(path='/home/claude/shots/s4-land-money.png')
        await nav('HOME'); await pg.screenshot(path='/home/claude/shots/s4-land-dash.png')
        print('page errors:', errs)
        print(f'{sum(results)}/{len(results)} passed')
        await b.close()
asyncio.run(main())
