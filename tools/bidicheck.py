# Arabic layout check: every number on screen must read in the same order it was written
# (e.g. '90 / 500 XP' must not appear as '500 / 90').
import asyncio, sys, re, datetime
sys.path.insert(0,'tools'); from harness import *
from playwright.async_api import async_playwright
JS=r'''()=>{const res=[]; const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); let t;
 while((t=w.nextNode())){ const nums=t.data.match(/\d+/g); if(!nums||nums.length<2) continue; const chars=[];
  for(let i=0;i<t.length;i++){const r=document.createRange(); r.setStart(t,i); r.setEnd(t,i+1); const b=r.getBoundingClientRect(); if(!b.width) continue; chars.push({c:t.data[i],i,x:b.x,y:Math.round(b.y)});}
  if(!chars.length) continue;
  const lines={}; chars.forEach(c=>{(lines[c.y]=lines[c.y]||[]).push(c)});
  for(const y in lines){ const L=lines[y]; const logical=L.slice().sort((a,b)=>a.i-b.i); 
    // group digits into numbers by logical adjacency
    const groups=[]; let cur=null; logical.forEach(c=>{ if(/\d/.test(c.c)){ if(cur&&cur.last===c.i-1){cur.items.push(c);cur.last=c.i;} else {cur={items:[c],last:c.i};groups.push(cur);} } });
    if(groups.length<2) continue;
    const xs=groups.map(g=>Math.min(...g.items.map(c=>c.x)));
    const inc=xs.every((x,k)=>k==0||x>xs[k-1]), dec=xs.every((x,k)=>k==0||x<xs[k-1]);
    const hasAr=/[؀-ۿ]/.test(t.data);
    // numbers joined only by Latin/symbols must read left to right
    if(!hasAr && !inc) res.push(JSON.stringify(t.data));
    if(hasAr){ // within one digit group order must be left to right
    }
    groups.forEach(g=>{ const s=g.items.slice().sort((a,b)=>a.x-b.x).map(c=>c.c).join(''); const l=g.items.map(c=>c.c).join(''); if(s!==l) res.push('DIGITS '+JSON.stringify(t.data)); });
  } } return res;}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); bad=set()
        for vp,layout in [({'width':390,'height':844},'portrait'),({'width':844,'height':390},'landscape')]:
            pg=await b.new_page(viewport=vp); await route_aladhan(pg, [])
            await pg.clock.set_fixed_time(datetime.datetime(2026,9,18,12,0))
            await pg.goto(U+'?lang=ar'); await pg.wait_for_timeout(300)
            S=lambda o: pg.evaluate('o=>window.__majorApp.setState(o)', o)
            await S({'layout':layout,'name':'Y','xp':{'body':90,'mind':1200,'spirit':40,'work':3},'books':[{'id':60,'title':'Dune','author':'F','page':120,'pages':600,'done':False,'stars':0}],
                     'accounts':[{'id':'a1','nick':'E','num':'4821','bal':48500,'c':'#1B2A4A'}],'acct':'a1','txns':[{'id':70,'acct':'a1','label':'G','amt':-2500,'date':'2026-09-17'}],
                     'planned':[{'id':80,'name':'Rent','amt':35000,'due':'2026-09-25','acct':'a1'}],'workLog':[{'id':50,'name':'S','hours':6.5,'date':'2026-09-15'}]})
            for scr,o in [('dash',{}),('calendar',{}),('character',{}),('quests',{}),('money',{}),('settings',{})]+[('trackers',{'tab':t}) for t in ['workouts','books','work','study','prayers','week']]:
                o=dict(o); o['screen']=scr; await S(o); await pg.wait_for_timeout(150)
                for r in await pg.evaluate(JS): bad.add(layout+' '+scr+' '+r)
        print('\n'.join(sorted(bad)) or 'all numbers read in order'); await b.close()
asyncio.run(main())
