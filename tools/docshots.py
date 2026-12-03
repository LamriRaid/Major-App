# Screenshots for the README (docs/screenshots). Uses made-up sample data.
import asyncio, sys, datetime
sys.path.insert(0,'tools'); from harness import *
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for lang in ['en','ar']:
            ctx=await b.new_context(viewport={'width':390,'height':844}, device_scale_factor=2); pg=await ctx.new_page()
            calls=[]; await route_aladhan(pg, calls)
            await pg.clock.set_fixed_time(datetime.datetime(2026,9,18,7,30))
            await pg.goto(U+'?lang='+lang); await pg.wait_for_timeout(300)
            if lang=='en': await pg.screenshot(path='docs/screenshots/welcome.png')
            S=lambda o: pg.evaluate('o=>window.__majorApp.setState(o)', o)
            days=[(datetime.date(2026,9,18)-datetime.timedelta(days=i)).isoformat() for i in range(12)]
            await S({'screen':'dash','name':'Yacine','weight':'72','height':'178','birth':'1999-04-02',
              'prayerCfg':{'city':'Algiers','country':'Algeria','lat':'','lon':'','useCoords':False,'method':19,'school':0},
              'quests':[{'id':10,'title':'Call the bank','cat':'work','when':'today','xp':25,'done':True,'doneOn':'2026-09-18','doneAt':'2026-09-18T08:00'},
                        {'id':11,'title':'Read 20 pages of tafsir','cat':'spirit','when':'today','xp':25,'done':False},
                        {'id':12,'title':'Run 5 km','cat':'body','when':'today','xp':25,'done':False}],
              'workouts':[{'id':30,'name':'Bench press','min':45,'date':d} for d in days[1:6]],
              'books':[{'id':60,'title':'Atomic Habits','author':'James Clear','page':184,'pages':320,'done':False,'stars':0,'added':'2026-09-01','finishedOn':None}],
              'studyLog':[{'id':40,'name':'Arabic grammar','min':60,'date':'2026-09-16'}],
              'workLog':[{'id':50,'name':'Site visit','hours':6,'date':'2026-09-15'},{'id':51,'name':'Reports','hours':4.5,'date':'2026-09-16'}],
              'prayers':{d:{'fajr':1,'dhuhr':1,'asr':1,'maghrib':1,'isha':1} for d in days[1:]} | {'2026-09-18':{'fajr':1}},
              'xpLog':{d:{'spirit':75,'body':50,'work':25} for d in days},
              'xp':{'body':1350,'mind':620,'spirit':2100,'work':1480},
              'accounts':[{'id':'a1','nick':'Everyday','num':'4821','bal':48500,'c':'#1B2A4A'},{'id':'a2','nick':'Savings','num':'0917','bal':250000,'c':'#0E5E56'}],'acct':'a1',
              'txns':[{'id':70,'acct':'a1','label':'Groceries','amt':-2500,'date':'2026-09-17'},{'id':71,'acct':'a1','label':'Salary','amt':85000,'date':'2026-09-15'}],
              'planned':[{'id':80,'name':'Rent','amt':35000,'due':'2026-09-25','acct':'a1'}]})
            await pg.evaluate('window.__majorApp.ensurePrayerTimes && window.__majorApp.ensurePrayerTimes(true)'); await pg.wait_for_timeout(600)
            shots=[('dash',{'screen':'dash'}),('character',{'screen':'character'}),('week',{'screen':'trackers','tab':'week'}),('money',{'screen':'money'}),('settings',{'screen':'settings'})]
            if lang=='ar': shots=[('dash',{'screen':'dash'}),('character',{'screen':'character'})]
            for n,o in shots:
                await S(o); await pg.wait_for_timeout(250); await pg.screenshot(path=f'docs/screenshots/{n}{"-ar" if lang=="ar" else ""}.png')
            if lang=='en':
                await pg.set_viewport_size({'width':844,'height':390}); await S({'layout':'landscape','screen':'dash'}); await pg.wait_for_timeout(300)
                await pg.screenshot(path='docs/screenshots/landscape.png')
            await ctx.close()
        await b.close()
asyncio.run(main())
