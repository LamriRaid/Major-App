# Builds the weekly PDF in en, fr and ar and renders its pages to PNG for review.
import asyncio, sys, json, datetime, subprocess, os
sys.path.insert(0,'tools'); from harness import *
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':390,'height':844}, accept_downloads=True)
        pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.clock.set_fixed_time(datetime.datetime(2026,9,18,12,0))
        await pg.goto(U+'?lang=en'); await pg.wait_for_timeout(300)
        S=lambda o: pg.evaluate('o=>window.__majorApp.setState(o)', o)
        quests=[{'id':10+i,'title':t,'cat':c,'when':'today','xp':25,'done':True,'doneOn':'2026-09-1'+str(5+i%3),'doneAt':'2026-09-15T10:00'} for i,(t,c) in enumerate([('Call the bank','work'),('Read tafsir','spirit'),('مراجعة سورة البقرة','spirit'),('Run 5 km','body'),('Prepare the presentation for the quarterly review with the whole team','work')])]
        await S({'screen':'trackers','tab':'week','name':'Yacine','quests':quests,
          'workouts':[{'id':30,'name':'Bench press','min':45,'date':'2026-09-16'},{'id':31,'name':'','min':30,'date':'2026-09-17'}],
          'studyLog':[{'id':40,'name':'النحو العربي','min':60,'date':'2026-09-16'}],
          'workLog':[{'id':50,'name':'Site visit','hours':3.5,'date':'2026-09-15'}],
          'books':[{'id':60,'title':'Dune','author':'Frank Herbert','page':120,'pages':600,'done':False,'stars':0},{'id':61,'title':'مقدمة ابن خلدون','author':'ابن خلدون','page':500,'pages':500,'done':True,'stars':5}],
          'prayers':{'2026-09-15':{'fajr':1,'dhuhr':1},'2026-09-16':{'fajr':1}},
          'xp':{'body':300,'mind':120,'spirit':90,'work':600}})
        await pg.wait_for_timeout(200)
        for lang in ['en','fr','ar']:
            await S({'lang':lang}); await pg.wait_for_timeout(200)
            async with pg.expect_download() as dl:
                await pg.locator('a[download], a').filter(has_text=await pg.evaluate("window.__majorApp.state.lang==='ar'?'تصدير PDF':window.__majorApp.state.lang==='fr'?'Exporter en PDF':'Export PDF'")).first.click()
            d=await dl.value; f=f'shots/report-{lang}.pdf'; await d.save_as(f)
            print(lang, d.suggested_filename, os.path.getsize(f), 'bytes')
            print(subprocess.run(['pdfinfo',f],capture_output=True,text=True).stdout.split('Pages:')[1].split('\n')[0].strip(),'pages', subprocess.run(['pdfinfo',f],capture_output=True,text=True).stderr[:200])
            subprocess.run(['pdftoppm','-r','70','-png',f,f'shots/report-{lang}'])
        print('errors',errs); await b.close()
asyncio.run(main())
