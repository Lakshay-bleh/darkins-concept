import {BARS,DARK,IN,at} from './data.js'
import {wake,mute,rest,creak,crack,rustle,land} from './sound.js'
const root=document.documentElement,$=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],house=$('.house'),card=$('#card'),cv=$('#gl'),pieces=$('#pieces'),pic=$('#pic')
const PIC=import.meta.glob('./pics/*.webp',{eager:true,query:'?url',import:'default'}),img=k=>PIC[`./pics/${k}.webp`]||''
let live=null,now=null
const find=s=>BARS.find(b=>b.slug==s)
const chip=(b,t)=>`<button type="button" data-b="${b.slug}">${b.f=='plain'?'':`<img src="${img(b.f)}" alt="" width="40" height="40">`}<span>${t}</span></button>`
$('#tastes').innerHTML=Object.entries(IN).filter(([k])=>k!='plain').map(([k,t])=>chip(BARS.find(b=>b.f==k&&!b.sf),t)).join('')
pieces.innerHTML=DARK.map(([t,c],d)=>`<button type="button" data-d="${d}" style="--c:${c}" aria-label="${t}, ${at(d).length>1?at(d).length+' bars':'1 bar'}"><span>${t}</span></button>`).join('')
$('#all').innerHTML=DARK.map(([t,c],d)=>`<div style="--c:${c}"><h3>${t}</h3><ul>${at(d).map(b=>`<li><a href="${b.href}" target="_blank" rel="noopener">${b.name}</a></li>`).join('')}</ul></div>`).join('')

/* the shop's own words for one bar */
function show(b){now=b
  const near=at(b.d).filter(x=>x!=b),far=b.f=='plain'?[]:BARS.filter(x=>x.f==b.f&&x.d!=b.d),tag=x=>IN[x.f]+(x.sf?', sugarfree':'')
  house.style.setProperty('--foil',b.foil)
  card.innerHTML=`<h2>${b.name.replace(/- /,' <i>')+(/- /.test(b.name)?'</i>':'')}</h2>
  ${b.notes?`<p class="notes">Notes of ${b.notes}</p>`:''}
  <a class="shop" href="${b.href}" target="_blank" rel="noopener">See it on darkins.in</a>
  <p class="made"><b>Ingredients</b> ${b.made}</p>
  <p class="tags">${[b.from&&'Cacao from '+b.from,b.roast,...b.labels,'50 gm'].filter(Boolean).map(t=>`<span>${t}</span>`).join(' ')}</p>
  ${near.length+far.length?`<div class="more"><p>${near.length?`More from the ${DARK[b.d][0]} piece`:'Also with '+IN[b.f].toLowerCase()}</p><div>${near.map(x=>chip(x,tag(x))).join('')}${far.map(x=>chip(x,`${tag(x)}, ${DARK[x.d][0]}`)).join('')}</div></div>`:''}
  <div class="strip" role="group" aria-label="Snap another piece">${DARK.map(([t,c],d)=>`<button type="button" data-d="${d}" style="--c:${c}" ${d==b.d?'aria-current="true"':''}>${t}</button>`).join('')}</div>
  <button type="button" id="back">Put it back</button>`
  card.hidden=false;card.scrollTop=0;house.dataset.is='snapped';if(!live){pic.hidden=false;pic.src=img(b.slug);pic.alt=`Drawing of the ${DARK[b.d][0]} piece`}
  history.replaceState(null,'','#'+b.slug);inset()}
function go(b,ev){if(!b)return;const kb=ev&&ev.detail===0;wake();if(live){live.pick(b);if(now&&now.d==b.d){rustle();show(b)}}else{if(!now||now.d!=b.d)crack(b.d);show(b);if(kb)$('.shop').focus({preventScroll:true})}focusNext=kb}
let focusNext=false
function whole(){now=null;card.hidden=true;pic.hidden=true;house.dataset.is='whole';history.replaceState(null,'',location.pathname+location.search);live?.back();inset()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-b],[data-d],#back,#snd');if(!b)return
  if(b.id=='snd'){const on=b.getAttribute('aria-pressed')!='true';b.setAttribute('aria-pressed',on);b.textContent=on?'Sound on':'Sound off';wake();mute(!on)}
  else if(b.id=='back'){wake();rustle();whole();if(e.detail===0)pieces.children[0].focus()}
  else if(b.dataset.b)go(find(b.dataset.b),e);else{const d=+b.dataset.d;if(!now||now.d!=d)go(at(d)[0],e)}})
addEventListener('keydown',e=>{if(e.key=='Escape'&&now){whole();return}
  const step=e.key=='ArrowRight'||e.key=='ArrowDown'?1:e.key=='ArrowLeft'||e.key=='ArrowUp'?-1:0,b=document.activeElement?.closest?.('#pieces [data-d],.strip [data-d]');if(step&&b){e.preventDefault();const s=[...b.parentNode.children];s[(+b.dataset.d+step+7)%7].focus()}})
document.addEventListener('visibilitychange',()=>rest(document.hidden))

/* tell the camera which part of the picture nothing covers, and lay the keyboard buttons over the pieces */
function inset(){if(!live)return;const w=house.clientWidth,h=house.clientHeight,e=now?card:$('.band');if(now&&e.offsetWidth<w*.7)live.inset(16,16,e.offsetLeft-32,h-32);else live.inset(10,now?6:12,w-20,e.offsetTop-(now?12:24))}
function lay(){if(live&&!now)live.spots().forEach(([a,b,c,d],i)=>{const s=pieces.children[i].style;s.left=a+'px';s.top=b+'px';s.width=c-a+'px';s.height=d-b+'px'});setTimeout(lay,now?600:250)}
new ResizeObserver(inset).observe(house);new ResizeObserver(inset).observe($('.band'));new ResizeObserver(inset).observe(card)

if(import.meta.env.DEV)window.__thumb=async k=>(await import('./thumb.js')).thumb(k)
const first=find(decodeURIComponent(location.hash.slice(1)))
const dead=()=>{live=null;root.classList.remove('live','go');if(now)show(now)}
if(root.classList.contains('live'))(async()=>{try{const m=await import('./scene.js')
  live=await m.start(cv,{creak,dead,onSnap(b){crack(b.d);show(b);if(focusNext)$('.shop').focus({preventScroll:true})},onLand(b){land(b.f)}});inset();root.classList.add('go');lay();if(first)live.pick(first,true)
  /* finger or mouse: press and the bar bends, let go or pull and it snaps; drag a loose piece to turn it */
  let g=null;const far=e=>Math.hypot(e.clientX-g.x,e.clientY-g.y)
  cv.addEventListener('pointerdown',e=>{if(e.button)return;wake();const j=live.seg(e.clientX,e.clientY);g={x:e.clientX,y:e.clientY,j,spin:j==live.cur&&j>=0,lx:e.clientX,ly:e.clientY,t:e.timeStamp};if(j>=0){live.down(g.spin?-1:j);if(e.pointerType=='mouse')cv.setPointerCapture(e.pointerId)}})
  cv.addEventListener('pointermove',e=>{if(!g){if(e.pointerType=='mouse'){const j=live.seg(e.clientX,e.clientY);live.hover(j);cv.style.cursor=j<0?'':j==live.cur?'grab':'pointer'}return}
    if(g.spin){const dt=(e.timeStamp-g.t)/1000;live.spin((e.clientX-g.lx)*.011,(e.clientY-g.ly)*.006,dt);g.lx=e.clientX;g.ly=e.clientY;g.t=e.timeStamp}
    else if(g.j>=0&&e.pointerType=='mouse'&&far(e)>26){const j=g.j;live.up();g=null;go(at(j)[0])}})
  const up=e=>{if(!g)return;const q=g,d=far(e);g=null;live.up();if(e.type=='pointerup'&&q.j>=0&&!q.spin&&d<14)go(at(q.j)[0])}
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>live&&live.hover(-1))
  if(import.meta.env.DEV||/[?&]dev/.test(location.search))window.__n={live,get now(){return now?.slug}}
}catch(e){console.info('Showing the plain version:',e.message);dead();if(first&&!now)show(first)}})()
else if(first)show(first)
