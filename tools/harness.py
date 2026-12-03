import json, calendar, re
from urllib.parse import urlparse, parse_qs
U='http://localhost:8765/'
def aladhan_month(y, m, city='Algiers', bad=False):
    days=[]
    for d in range(1, calendar.monthrange(y,m)[1]+1):
        f=(5*60+10+d//3); dh=12*60+55; a=16*60+22-d//4; mg=18*60+58-d; i=20*60+14-d
        t=lambda x: '%02d:%02d (CET)'%(x//60,x%60)
        days.append({'timings':{'Fajr':t(f),'Sunrise':t(f+80),'Dhuhr':t(dh),'Asr':t(a),'Sunset':t(mg),'Maghrib':t(mg),'Isha':t(i),'Imsak':t(f-10),'Midnight':t(0)},
                     'date':{'readable':'','timestamp':'0','gregorian':{'date':'%02d-%02d-%d'%(d,m,y),'format':'DD-MM-YYYY'}},
                     'meta':{'timezone':'Africa/Algiers','method':{'id':19}}})
    return {'code':200,'status':'OK','data':days}
async def route_aladhan(page, calls, mode='ok'):
    async def handler(route):
        url=route.request.url; calls.append(url)
        q=parse_qs(urlparse(url).query)
        if mode=='offline': return await route.abort()
        if mode=='notfound' or q.get('city',[''])[0].lower()=='atlantis':
            return await route.fulfill(status=400, content_type='application/json', body=json.dumps({'code':400,'status':'BAD_REQUEST','data':'Unable to find a location'}))
        y=int(q['year'][0]); m=int(q['month'][0])
        await route.fulfill(status=200, content_type='application/json', headers={'Access-Control-Allow-Origin':'*'}, body=json.dumps(aladhan_month(y,m)))
    await page.route('https://api.aladhan.com/**', handler)
