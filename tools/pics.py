"""draws the button pictures and the plain version's pictures from the 3D: python tools/pics.py DEV_URL [thumbs|bars]"""
import sys,os,base64
from playwright.sync_api import sync_playwright
out=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'src/pics');what=sys.argv[2:]or['thumbs','bars']
W="async u=>{const i=new Image;i.src='data:image/png;base64,'+u;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;c.getContext('2d').drawImage(i,0,0);return c.toDataURL('image/webp',.7)}"
save=lambda n,o:open(f'{out}/{n}.webp','wb').write(base64.b64decode(o.split(',')[1]))
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--use-angle=gl-egl','--ignore-gpu-blocklist'],env={**os.environ,'__EGL_VENDOR_LIBRARY_FILENAMES':'/usr/share/glvnd/egl_vendor.d/10_nvidia.json'})
    g=b.new_page(viewport={'width':1300,'height':760});g.goto(sys.argv[1]);g.wait_for_function('!!(window.__n&&window.__thumb)')
    if 'thumbs' in what:
        L={k:g.evaluate(f"__thumb('{k}')") for k in('almond','blueberry','orange','coffee','cranberry','paan','mint','crisp','pineapple','nuts')}
        for k,v in L.items():save(k,v)
    if 'bars' in what:
        g.wait_for_timeout(3000);g.add_style_tag(content='#snd,#card{opacity:0}');g.evaluate("document.querySelector('#tastes button').click()");S={}
        for s in g.evaluate("[...document.querySelectorAll('#all a')].map(a=>a.href.split('/').pop())"):
            g.evaluate("async s=>{const{BARS}=await import('./data.js');__n.live.pick(BARS.find(b=>b.slug==s))}",s);g.wait_for_timeout(2500)
            S[s]=g.evaluate(W,base64.b64encode(g.screenshot(clip={'x':140,'y':66,'width':620,'height':660})).decode())
        for s,o in S.items():save(s,o)
    b.close()
