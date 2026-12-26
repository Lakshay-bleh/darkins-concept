"""is every name, note and ingredient on this page still on the shop's page? python tools/shopcheck.py PAGES.json  (text saved from a real browser view)"""
import json,re,subprocess,sys
n=lambda s:re.sub(r'[^a-z0-9%é]+',' ',s.lower()).strip()
P={}
for f in sys.argv[1:]:P.update(json.load(open(f)))
B=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import{BARS}from'./src/data.js';console.log(JSON.stringify(BARS))"]))
bad=0
for b in B:
    t=n(P['/products/'+b['slug']]['text'].split('CUSTOMER REVIEWS')[0])
    for k in(b['name'],b.get('notes'),b.get('from'),b.get('roast'),b['made'],*b['labels']):
        if k and n(k) not in t:bad+=1;print('NOT ON PAGE',b['slug'],'|',k)
print(len(B),'bars checked,',bad,'differences')
