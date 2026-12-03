import asyncio, sys, json, datetime, base64, re
sys.path.insert(0,'tools'); from harness import *
from playwright.async_api import async_playwright
res=[]
def ok(l,c,x=''): res.append(bool(c)); print(('PASS ' if c else 'FAIL ')+l+(('  ['+str(x)[:300]+']') if x and not c else ''))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':390,'height':844})
        await ctx.add_init_script(path='tools/nativemock.js')
        pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
        await route_aladhan(pg, [])
        await pg.clock.set_fixed_time(datetime.datetime(2026,9,18,10,0))
        C=lambda: pg.evaluate('window.__calls')
        calls_of=lambda cs,p,m: [c for c in cs if c['p']==p and c['m']==m]
        nav=lambda n: pg.get_by_role('button',name=n,exact=True).last.click()
        await pg.goto(U); await pg.wait_for_timeout(500); cs=await C()
        ok('splash screen hidden after first render', calls_of(cs,'SplashScreen','hide'))
        ok('orientation locked to portrait', any(c['a'].get('orientation')=='portrait' for c in calls_of(cs,'ScreenOrientation','lock')))
        ok('nav bar icons light over the dark onboarding panel', any(c['a']=={'bar':'NavigationBar','style':'DARK'} for c in calls_of(cs,'SystemBars','setStyle')))
        ok('back button handled by the app', any(c['a'].get('ev')=='backButton' for c in calls_of(cs,'App','addListener')))
        await pg.get_by_role('button',name='Create your character').click(); await pg.fill('#f-name','Yacine'); await pg.get_by_role('button',name='Begin the ascent').click(); await pg.wait_for_timeout(500)
        ok('data saved to Android Preferences, not localStorage', await pg.evaluate("!!localStorage.getItem('mockprefs:major.data') && !localStorage.getItem('major.data')"))
        cs=await C(); ok('nav bar back to dark icons after onboarding', calls_of(cs,'SystemBars','setStyle')[-1]['a']['style']=='LIGHT')

        await nav('SETTINGS'); await pg.fill('#pc-city','Algiers'); await pg.fill('#pc-country','Algeria'); await pg.get_by_role('button',name='Update times').click(); await pg.wait_for_timeout(1200)
        cs=await C()
        ok('notification permission requested once there is something to remind', calls_of(cs,'LocalNotifications','requestPermissions'))
        ok('two channels created (prayer, reminders)', {c['a']['id'] for c in calls_of(cs,'LocalNotifications','createChannel')}=={'prayer','reminders'})
        sch=calls_of(cs,'LocalNotifications','schedule')
        ok('prayer reminders scheduled natively', sch and any(n['channelId']=='prayer' for n in sch[-1]['a']['notifications']))
        n0=sch[-1]['a']['notifications'][0] if sch else {}
        ok('time sent in the exact format Android parses (UTC ISO)', bool(re.fullmatch(r'\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z', n0.get('schedule',{}).get('at',''))), n0)
        ok('exact alarm not requested when Android has not allowed it', all(n['isExactNotification'] is False for n in sch[-1]['a']['notifications']))
        ok('custom status-bar icon used', n0.get('smallIcon')=='ic_stat_major')
        await nav('HOME'); await pg.get_by_label('Mark Dhuhr as done').click(); await pg.wait_for_timeout(1000)
        cs=await C()
        pend=json.loads(await pg.evaluate("localStorage.getItem('mockln')")); ok('ticking a prayer cancels its reminder', calls_of(cs,'LocalNotifications','cancel') and not any(n['title'].startswith('Dhuhr') and n['schedule']['at'].startswith('2026-09-18') for n in pend), [(n['title'],n['schedule']['at']) for n in pend if n['title'].startswith('Dhuhr')])

        await pg.get_by_text('Background').first.click(); await pg.wait_for_timeout(500); cs=await C()
        ok('Background opens the Android photo picker', calls_of(cs,'Camera','chooseFromGallery'))
        ok('photo stored as a private file, not in Preferences', await pg.evaluate("!!localStorage.getItem('mockfs:DATA:photos/bg.txt')"))

        await nav('SETTINGS'); await pg.get_by_role('link',name='Export').click(); await pg.wait_for_timeout(500); cs=await C()
        docw=[c for c in calls_of(cs,'Filesystem','writeFile') if c['a'].get('directory')=='DOCUMENTS']
        ok('export saved to Documents/Major', docw and docw[-1]['a']['path'].startswith('Major/major-data-2026-09-18'), docw[-1:] )
        exported=json.loads(base64.b64decode(docw[-1]['a']['data']).decode()) if docw else {}
        ok('exported file is the full data document', exported.get('app')=='Major' and 'xpLog' in exported.get('data',{}))
        ok('share sheet offered with the file', calls_of(cs,'Share','share') and calls_of(cs,'Share','share')[-1]['a']['files'][0].startswith('file:///mock/CACHE/'))
        ok('toast says where it went', 'Saved to Documents/Major/' in await pg.evaluate('document.body.innerText'))
        await nav('TRACKERS'); await pg.get_by_role('button',name='Week',exact=True).first.click(); await pg.get_by_role('link',name='Export PDF').click(); await pg.wait_for_timeout(500); cs=await C()
        pdfw=[c for c in calls_of(cs,'Filesystem','writeFile') if c['a'].get('directory')=='DOCUMENTS' and c['a']['path'].endswith('.pdf')]
        ok('weekly PDF saved as a real PDF', pdfw and base64.b64decode(pdfw[-1]['a']['data'])[:8]==b'%PDF-1.4')

        await nav('QUESTS'); await pg.evaluate('window.__back()'); await pg.wait_for_timeout(150)
        ok('back from a screen returns to Home', 'Good morning' in await pg.evaluate('document.body.innerText'))
        await pg.evaluate('window.__back()'); await pg.wait_for_timeout(150); cs=await C()
        ok('back on Home leaves the app', calls_of(cs,'App','exitApp'))

        await nav('SETTINGS'); await pg.get_by_role('button',name='Landscape').click(); await pg.wait_for_timeout(300); cs=await C()
        ok('Landscape layout rotates and locks the screen', calls_of(cs,'ScreenOrientation','lock')[-1]['a']['orientation']=='landscape')

        await pg.reload(); await pg.wait_for_timeout(600); t=await pg.evaluate('document.body.innerText')
        ok('restart restores from Preferences + photo file', 'Yacine' in t and await pg.locator('.land-frame').count()==1)
        print('page errors:', errs); print(f'{sum(res)}/{len(res)} passed'); await b.close()
asyncio.run(main())
