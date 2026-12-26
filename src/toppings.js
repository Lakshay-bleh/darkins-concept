/* what goes on the back of a bar: every nut, berry and seed is built here from scratch */
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const PI=Math.PI,GA=2.39996
let sd=1;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},rr=(a,b)=>a+(b-a)*rnd()
const mix=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),Math.min(1,Math.max(0,t)))
const hash=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)}
/* push the points about, give every point a colour, work the normals out again */
function make(g,move,col){const p=g.attributes.position,c=new Float32Array(p.count*3),v=new T.Vector3,k=new T.Color;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const o=v.clone();move&&move(v);p.setXYZ(i,v.x,v.y,v.z);k.set(typeof col=='string'?col:col(o,v));c.set([k.r,k.g,k.b],i*3)}
  g.deleteAttribute('uv');g.setAttribute('color',new T.BufferAttribute(c,3));if(!g.index){const f=g.clone();g=f}g.computeVertexNormals();return g}
const ball=(d,move,col)=>{const g=new T.SphereGeometry(1,d*8,d*5);return make(g,move,col)}
const wave=(v,f)=>Math.sin(v.x*f+1.3)*Math.sin(v.y*f*1.2+.7)*Math.sin(v.z*f*.9+2.1)
/* a rough broken lump with flat faces */
const shard=(s,a,b,k=.45)=>{const g=new T.DodecahedronGeometry(1,0),q=rnd()*99;return make(g,v=>{const n=1-k*hash(Math.round(v.x*50)+q,Math.round(v.y*50),Math.round(v.z*50));v.multiplyScalar(n).multiply(new T.Vector3(...s))},o=>mix(a,b,hash(Math.round(o.x*9),Math.round(o.y*9),Math.round(o.z*9))))}
const almond=(s=1)=>ball(4,v=>{const t=(v.x+1)/2;v.set(v.x*.17,v.y*.05*(1.25-t*.5),v.z*.1*Math.pow(Math.max(.0,1-t*.62),.6)).multiplyScalar(s)},o=>mix('#8a4a20','#b87238',.5+.5*Math.sin(Math.atan2(o.y,o.z)*11+o.x*2)))
/* a slice across a nut: brown skin round a pale middle */
const slice=(s,skin,pale)=>{const g=new T.CylinderGeometry(1,.96,.28,18,2);return make(g,v=>{const e=1+.12*Math.sin(Math.atan2(v.z,v.x)*2+1);v.set(v.x*.12*e*s,v.y*.12*s,v.z*.085*e*s)},o=>Math.hypot(o.x,o.z)>.97?skin:pale)}
/* a dried berry: long, a bit squashed, with folds running from end to end */
const berry=(s,a,b,f=5)=>{const q=rnd()*9,fold=(x,g)=>Math.pow(Math.abs(Math.sin(g*4+q+1.5*Math.sin(x*3.1+q)+.5*Math.sin(x*5+g))),.7);return ball(6,v=>{const g=Math.atan2(v.z,v.y),n=.87+.12*fold(v.x,g)+.12*wave(v,f*.6);v.set(v.x*1.18*s*(1+.08*Math.sin(g*2+q)),v.y*n*.6*s,v.z*n*.88*s+.12*s*Math.sin(v.x*2+q))},o=>mix(a,b,Math.pow(fold(o.x,Math.atan2(o.z,o.y)),2)))}
const leaf=(l,w,a,b)=>{const g=new T.PlaneGeometry(1,1,16,8).rotateX(-PI/2);return make(g,v=>{const t=v.x+.5,h=Math.pow(Math.sin(PI*Math.min(1,t*.97+.015)),.75)*(1+.07*Math.sin(t*75)),z=v.z*2;v.set((t-.5)*l,.035*l*Math.abs(z)*2+.03*l*Math.sin(t*PI)+.012*l*Math.sin(t*36-Math.abs(z)*7),z*w*.5*h)},o=>{const z=Math.abs(o.z*2),t=o.x+.5;return z<.07?mix(b,'#ffffff',.25):mix(a,b,.35+.4*Math.sin(t*36-z*7)+z*.2)})}
const peel=(l,c,p)=>{const g=new T.BoxGeometry(1,1,1,14,1,2);return make(g,v=>{const t=v.x,a=t*2.1;v.set(Math.sin(a)*l*.52,v.y*.034+Math.cos(a)*l*.16-l*.09,v.z*.06*(1-t*t*1.6)+t*t*.05)},o=>o.y>0?mix(c,'#ffb52e',hash(Math.round(o.x*14),1,Math.round(o.z*4))*.6):p)}
const puff=()=>ball(4,v=>{const n=1+.1*wave(v,7);v.set(v.x*.085*n,v.y*.042*n,v.z*.05*n*(1+.15*Math.sin(v.x*5)))},o=>mix('#d99a45','#fbe2a6',.55+wave(o,6)*1.4+o.y*.25))
const bean=()=>ball(5,v=>{const c=Math.max(0,1-Math.abs(v.z+.12*Math.sin(v.x*3))*7)*(v.y>0?1:0);v.set(v.x*.12,(v.y>0?v.y*.062:v.y*.04)-c*.03,v.z*.083)},o=>Math.abs(o.z+.12*Math.sin(o.x*3))<.1&&o.y>0?'#1a0c06':mix('#3a1c0d','#5c3218',.5+o.y*.4))
const cashew=()=>{const c=new T.QuadraticBezierCurve3(new T.Vector3(-.12,0,.05),new T.Vector3(0,0,-.12),new T.Vector3(.12,0,.05)),g=new T.TubeGeometry(c,18,1,12);const q=new T.Vector3;const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const t=u.getX(i);c.getPoint(t,q);const r=.052*Math.pow(Math.max(0,Math.sin(PI*(t*.96+.02))),.45)*(1.12-t*.3);p.setXYZ(i,q.x+(p.getX(i)-q.x)*r,(p.getY(i)-q.y)*r,q.z+(p.getZ(i)-q.z)*r)}return make(g,null,o=>mix('#e9c98e','#fff0cb',.5+o.y*9))}
const seed=(l,w,a,b)=>ball(3,v=>v.set(v.x*l,v.y*w*.8,v.z*w),o=>Math.sin(Math.atan2(o.y,o.z)*6)>.2?a:b)
const cube=(s,a,b)=>make(new T.BoxGeometry(s,s,s,1,1,1),v=>{v.multiplyScalar(rr(.85,1.12))},o=>mix(a,b,o.y+.5))
/* [shape, how many, how deep it sits (part of its height), how much it may tip over] in the order they land */
const MAKE={
 almond:()=>[[almond(),9,.02,.25],[slice(1,'#8f5226','#f6dfb4'),12,.012,.5],[shard([.05,.04,.045],'#f4d9a6','#c98e52'),40,.01,3],[shard([.024,.02,.022],'#f8e4ba','#b87840'),60,.004,3]],
 blueberry:()=>[[berry(.1,'#0b0d1e','#262f58'),17,.025,.6],[berry(.066,'#0c0d22','#2e3360',6),26,.015,3],[shard([.03,.022,.028],'#15163a','#43407e'),52,.004,3]],
 orange:()=>[[peel(.2,'#ff7d0a','#ffd9a0'),20,.0,.35],[shard([.045,.028,.04],'#ff8a14','#ffc04a'),44,.008,3],[shard([.02,.016,.02],'#ffa62e','#ffe08a'),60,.002,3]],
 coffee:()=>[[bean(),20,.02,.3],[shard([.04,.03,.035],'#2c140a','#7a4824'),46,.008,3],[shard([.018,.015,.018],'#3a1c0e','#9a6236'),80,.002,3]],
 cranberry:()=>[[berry(.09,'#7c0718','#d81f38'),19,.02,.6],[shard([.05,.03,.04],'#a30d22','#f0415a'),30,.01,3],[shard([.045,.008,.03],'#ff3a10','#c41408'),34,.004,.7],[cube(.026,'#ffc9c4','#fff1ee'),36,.004,3]],
 paan:()=>[[leaf(.26,.17,'#14642c','#3fa04a'),9,-.005,.25],[berry(.08,'#a00a22','#ee2c48',4),13,.02,.6],[seed(.05,.017,'#b9c46a','#7d8c3a'),44,.002,.3],[shard([.045,.006,.035],'#ff9fb8','#e8608c'),26,-.002,.5]],
 mint:()=>[[leaf(.42,.26,'#1f8f5a','#6fd68e'),7,-.012,.22],[leaf(.24,.15,'#2aa268','#8fe6a4'),8,-.008,.35]],
 crisp:()=>[[puff(),64,.018,.8],[puff().scale(.62,.62,.62),50,.008,1.4]],
 pineapple:()=>[[shard([.075,.05,.065],'#ffc91a','#fff0a0',.35),20,.015,3],[shard([.04,.03,.035],'#ffd83a','#fff4b8'),36,.008,3],[shard([.018,.012,.016],'#d8260c','#ff5a26'),80,.002,3],[cube(.022,'#ffffff','#f2f6f8'),24,.004,3]],
 nuts:()=>[[cashew(),8,.018,.3],[almond(.92),7,.018,.25],[berry(.085,'#3a160c','#7c3a1c',6),13,.018,.6],[slice(.85,'#8f5226','#f6dfb4'),8,.01,.5],[shard([.03,.024,.028],'#f6dfb4','#c98e52'),44,.004,3]]}
const shelf={}
const parts=k=>{if(!shelf[k]){sd=k.length*977+k.charCodeAt(1);shelf[k]=MAKE[k]()}return shelf[k]}
const mats={wet:new T.MeshPhysicalMaterial({vertexColors:true,roughness:.42,clearcoat:.35,clearcoatRoughness:.3,side:T.DoubleSide}),dry:new T.MeshStandardMaterial({vertexColors:true,roughness:.72,side:T.DoubleSide}),flat:new T.MeshStandardMaterial({vertexColors:true,roughness:.7,flatShading:true})}
const WET=new Set(['blueberry','cranberry','coffee','mint'])
/* scatter it over a w by d patch; returns a group with set(seconds since the pour) */
export function scatter(k,w,d){const G=new T.Group,O=new T.Object3D,all=[];const list=parts(k);sd=k.length*131+k.charCodeAt(0);const put=[]
  let t0=0;for(const[g,n,deep,tip]of list){const m=new T.InstancedMesh(g,/Dodeca|Box/.test(g.type)?mats.flat:WET.has(k)?mats.wet:mats.dry,n);m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;g.computeBoundingSphere();const r=g.boundingSphere.radius,h=(()=>{g.computeBoundingBox();return g.boundingBox.max.y})(),I=[]
    for(let i=0;i<n;i++){let best=null,bd=-1;for(let q=0;q<14;q++){const x=rr(-1,1)*(w/2-r*.8),z=rr(-1,1)*(d/2-r*.8);let m=9;for(const p of put){const e=Math.hypot(p[0]-x,p[1]-z)-(p[2]+r)*.8;if(e<m)m=e}if(m>bd){bd=m;best=[x,z,r]}}put.push(best)
      const s=rr(.82,1.15);I.push({x:best[0],z:best[1],y:h*s*.55-deep,rx:rr(-1,1)*tip*.5,ry:rr(0,6.3),rz:rr(-1,1)*tip*.5,s,t:t0+rnd()*.42,sp:rr(-5,5)})}
    t0+=.13;G.add(m);all.push([m,I])}
  G.userData.end=t0+.42+.4
  G.set=(t,gone=0)=>{for(const[m,I]of all){I.forEach((p,i)=>{const u=Math.min(1,Math.max(0,(t-p.t)/.38)),f=1-u*u,s=p.s*Math.min(1,u*4)*(1-gone);O.position.set(p.x,p.y+f*1.5-gone*.12,p.z);O.rotation.set(p.rx+f*p.sp,p.ry,p.rz+f*p.sp*.7);O.scale.setScalar(Math.max(1e-4,s));O.updateMatrix();m.setMatrixAt(i,O.matrix)});m.instanceMatrix.needsUpdate=true}}
  G.free=()=>all.forEach(([m])=>m.dispose());return G}
/* one small heap for the pictures on the buttons */
export const KINDS=Object.keys(MAKE)
