"""uses the page like a shopper, on the real clock: python tools/play.py URL OUTDIR WxH   (SOFT=1 for a machine with no graphics card)"""
import sys,os,time
from playwright.sync_api import sync_playwright
url,out,wh=sys.argv[1:];SOFT=os.environ.get('SOFT');w,h=map(int,wh.split('x'));m=min(w,h)<500
args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'] if SOFT else ['--use-angle=gl-egl','--ignore-gpu-blocklist']
env={**os.environ,**({} if SOFT else {'__EGL_VENDOR_LIBRARY_FILENAMES':'/usr/share/glvnd/egl_vendor.d/10_nvidia.json'})};E=[];res=[]
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=args,env=env);c=b.new_context(viewport={'width':w,'height':h},has_touch=m,is_mobile=m,device_scale_factor=2 if m else 1);c.set_default_timeout(9000);g=c.new_page()
    g.on('console',lambda x:E.append(x.text[:300]) if x.type in('error','warning','info') else None);g.on('pageerror',lambda e:E.append(str(e)[:400]))
    J=g.evaluate;now=lambda:J('__n.now')
    def say(n,ok):res.append((n,bool(ok)));ok or print('  FAILED',n,flush=True)
    def until(f,s):
        t=time.time()
        while time.time()-t<s:
            if f():return time.time()-t+.01
            g.wait_for_timeout(40)
    tap=lambda q:g.locator(q).first.tap() if m else g.locator(q).first.click()
    pt=lambda x,y:g.touchscreen.tap(x,y) if m else g.mouse.click(x,y)
    inside=lambda q:J("q=>{const r=document.querySelector(q).getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight+1&&r.left>=0&&r.right<=innerWidth+1&&r.height>=43.5}",q)
    spot=lambda d:J("d=>{const a=__n.live.spots()[d],o=document.querySelector('#gl').getBoundingClientRect();return[(a[0]+a[2])/2+o.left,(a[1]+a[3])/2+o.top]}",d)
    g.goto(url+'?dev&3d');g.wait_for_function('!!window.__n',timeout=30000);t=until(lambda:J('__n.live.info.born')>13,30);say('opening ends by itself',t);print('opening',t and round(t,1),'s')
    say('all ten tastes in view, big enough',J("[...document.querySelectorAll('#tastes button')].every(e=>{const r=e.getBoundingClientRect();return r.bottom<=innerHeight&&r.right<=innerWidth&&r.width>=43.5&&r.height>=43.5})"))
    say('whole bar in view',J("__n.live.spots().every(s=>s[0]>=0&&s[2]<=innerWidth&&s[1]>=0&&s[3]<=document.querySelector('.band').offsetTop)"))
    first=['mylk-chocolate-classic','55-single-origin-dark-chocolate-tamil-nadu','63-artisanal-dark-chocolate-with-orange','65-dark-chocolate-with-coffee','70-single-origin-dark-chocolate-andhra-pradesh','80-single-origin-dark-chocolate-karnataka','95-single-origin-dark-chocolate-andhra-pradesh-copy']
    for d in(4,0,6,2):
        t0=time.time();pt(*spot(d));t=until(lambda:now()==first[d],6);say(f'tap piece {d}',t);d==4 and print('tap to shop link',round(time.time()-t0,2),'s')
        g.wait_for_timeout(1200);say(f'shop link in view {d}',inside('.shop') and g.locator('.shop').get_attribute('href').endswith(first[d]));say(f'strip in view {d}',inside('.strip button'))
        if d==2:g.screenshot(path=f'{out}/p-{wh}.png')
        tap('#back');say('put back',until(lambda:not now(),2));g.wait_for_timeout(1100)
    n=g.locator('#tastes button').count()
    for i in range(n):
        s=g.locator('#tastes button').nth(i).get_attribute('data-b');tap(f'#tastes button:nth-child({i+1})');say(f'taste {s}',until(lambda:now()==s,6));tap('#back');g.wait_for_timeout(250)
    tap('#tastes button');until(lambda:now(),6);g.wait_for_timeout(300);seen=set()
    for d in range(7):
        J("d=>document.querySelector(`.strip [data-d='${d}']`).click()",d);say(f'strip {d}',until(lambda:J("document.querySelector('.strip [aria-current]').dataset.d")==str(d),6));seen.add(now())
        while True:
            n=[x for x in J("[...document.querySelectorAll('.more button')].map(e=>e.dataset.b)") if x not in seen]
            if not n:break
            J("s=>document.querySelector(`.more [data-b='${s}']`).click()",n[0]);say('chip '+n[0],until(lambda:now()==n[0],6));seen.add(n[0]);g.wait_for_timeout(120)
    say(f'all 18 bars reachable from the card ({len(seen)})',len(seen)==18)
    if not m:
        g.keyboard.press('Escape');g.wait_for_timeout(1200);x,y=spot(3);g.mouse.move(x,y);g.mouse.down();g.mouse.move(x,y+16,steps=3);g.mouse.move(x,y+60,steps=5);say('pull a piece to snap it',until(lambda:now()==first[3],4));g.mouse.up()
        g.keyboard.press('Escape');g.wait_for_timeout(500);J("document.querySelector('#pieces button').focus()");g.keyboard.press('ArrowRight');g.keyboard.press('ArrowRight');g.keyboard.press('Enter');say('keyboard: arrows and Enter',until(lambda:now()==first[2],4));g.wait_for_timeout(200);say('focus lands on the shop link',J("document.activeElement.className")=='shop')
    tap('#back') if now() else None;g.wait_for_timeout(300);tap('#snd');say('mute',g.locator('#snd').inner_text()=='Sound off')
    J("scrollTo(0,9e4)");g.wait_for_timeout(400);say('18 links in the list',g.locator('#all a').count()==18);say('no side scroll',J('document.documentElement.scrollWidth<=innerWidth'))
    g.goto(url+'?dev&3d#70-dark-chocolate-with-blueberries');g.reload();g.wait_for_function('!!window.__n',timeout=30000);say('link to one bar opens it',until(lambda:now()=='70-dark-chocolate-with-blueberries',4))
    b.close()
print(wh,'soft' if SOFT else 'gpu',sum(o for _,o in res),'of',len(res),'passed; errors:',list(dict.fromkeys(E))[:3])
