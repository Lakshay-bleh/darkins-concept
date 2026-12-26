/* one long bar, seven pieces from light to dark, lying on foil. Any piece snaps off, turns over and gets its topping. */
import * as T from 'three'
import {DARK} from './data.js'
import {scatter} from './toppings.js'
const PI=Math.PI,N=7,W=1.7,H0=.25,H1=.43,FOV=26,V=(x,y,z)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)}
const hs=(a,b,c)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s)}
const vn=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),f=t=>t*t*(3-2*t),u=f(x-X),v=f(y-Y),w=f(z-Z),l=(a,b,t)=>a+(b-a)*t,q=(i,j,k)=>hs(X+i,Y+j,Z+k);return l(l(l(q(0,0,0),q(1,0,0),u),l(q(0,1,0),q(1,1,0),u),v),l(l(q(0,0,1),q(1,0,1),u),l(q(0,1,1),q(1,1,1),u),v),w)-.5}
/* the crack between piece j-1 and piece j. Both sides use the same line, so they fit. The two ends are moulded, not broken */
const crack=(j,y,z)=>j<1||j>=N?0:(vn(j*7.3,y*4,z*2.6)*.13+vn(j*3.1,y*11,z*9)*.045+vn(j*5.7,y*30,z*26)*.016)*(.55+.45*cl((.9-Math.abs(z))*6))
const top=(x,z)=>H0+(H1-H0)*ss(.015,.15,Math.min(.5-Math.abs(x),W/2-Math.abs(z)))
const pal=DARK.map(d=>new T.Color(d[1]))
function piece(j){const g=new T.BoxGeometry(1,1,1,48,7,76),p=g.attributes.position,n=g.attributes.normal,c=p.count,K=new Float32Array(c),G=new Float32Array(c),F=new Float32Array(c),C=new Float32Array(c*3),k=new T.Color,inner=new T.Color('#8a5a3a')
  for(let i=0;i<c;i++){const t=p.getY(i)+.5,ex=p.getX(i),nx=n.getX(i),ny=n.getY(i);let z=p.getZ(i)*W;const u=ex+.5
    let y=t*H0,x=(-.5+crack(j,y,z))*(1-u)+(.5+crack(j+1,y,z))*u;const h=top(cl(x,-.5,.5),z);y=t*h
    const end=(j==0&&u<.5)||(j==N-1&&u>.5);const dr=.05*t*t;z*=1-dr/W*1.6;if(end)x-=Math.sign(x)*dr*Math.abs(u-.5)*2
    const br=Math.abs(nx)>.5&&!end;K[i]=br?1:ny<-.5?.5:0;F[i]=t;G[i]=j+x+.5;p.setXYZ(i,x,y,z)
    const gx=cl(j+x,0,N-1),a=Math.floor(gx),f=ss(.32,.68,gx-a);k.copy(pal[a]).lerp(pal[Math.min(N-1,a+1)],f);if(br)k.lerp(inner,.16);C.set([k.r,k.g,k.b],i*3)}
  g.computeVertexNormals();g.setAttribute('color',new T.BufferAttribute(C,3));g.setAttribute('aK',new T.BufferAttribute(K,1));g.setAttribute('aG',new T.BufferAttribute(G,1));g.setAttribute('aT',new T.BufferAttribute(F,1));g.deleteAttribute('uv');g.clearGroups();return g}
/* numbers pressed into the mould: drawn, softened, then turned into slopes */
function stamp(tall){const w=256,h=436,out=new Uint8Array(w*N*h*4),cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d',{willReadFrequently:true}),font=s=>x.font=`${s}px Gasoek, sans-serif`
  const put=(s,cx,cy,mw,mh)=>{font(200);const m=x.measureText(s),a=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent,k=Math.min(mw/m.width,mh/a);x.save();x.translate(cx,cy);x.scale(k,k);x.textAlign='center';x.fillText(s,0,m.actualBoundingBoxAscent-a/2);x.restore()}
  let A=new Float32Array(w*h),B=new Float32Array(w*h);const blur=r=>{const d=2*r+1;for(let y=0;y<h;y++){let s=0;for(let i=-r;i<=r;i++)s+=A[y*w+cl(i,0,w-1)];for(let i=0;i<w;i++){B[y*w+i]=s/d;s+=A[y*w+Math.min(w-1,i+r+1)]-A[y*w+Math.max(0,i-r)]}}for(let i=0;i<w;i++){let s=0;for(let y=-r;y<=r;y++)s+=B[cl(y,0,h-1)*w+i];for(let y=0;y<h;y++){A[y*w+i]=s/d;s+=B[Math.min(h-1,y+r+1)*w+i]-B[Math.max(0,y-r)*w+i]}}}
  for(let j=0;j<N;j++){x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.translate(w/2,h/2);const t=DARK[j][0].toUpperCase()
    if(tall){x.rotate(-PI/2);put(t,0,0,296,128)}else if(j){put(t.slice(0,2),0,-46,158,150);put('%',0,84,110,72)}else{put('MY',0,-62,158,104);put('LK',0,62,158,104)}
    const d=x.getImageData(0,0,w,h).data;for(let i=0;i<w*h;i++)A[i]=d[i*4]/255;blur(3);blur(3);const S=A.slice();blur(9)
    for(let y=0;y<h;y++)for(let i=0;i<w;i++){const o=(y*w*N+j*w+i)*4,q=y*w+i,dx=S[y*w+Math.min(w-1,i+1)]-S[y*w+Math.max(0,i-1)],dy=S[Math.min(h-1,y+1)*w+i]-S[Math.max(0,y-1)*w+i];out[o]=128+cl(dx*3.4,-1,1)*127;out[o+1]=128+cl(dy*3.4,-1,1)*127;out[o+2]=cl(.5+(S[q]-A[q])*.9)*255;out[o+3]=S[q]*255}}
  const tx=new T.DataTexture(out,w*N,h,T.RGBAFormat);tx.magFilter=T.LinearFilter;tx.minFilter=T.LinearMipmapLinearFilter;tx.generateMipmaps=true;tx.anisotropy=8;tx.needsUpdate=true;return tx}
const NOISE=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`
function choc(j,U){const m=new T.MeshPhysicalMaterial({vertexColors:true,roughness:.4,clearcoat:.2,clearcoatRoughness:.22,specularIntensity:.7}),own={uWet:{value:0},uSeg:{value:j}}
  m.customProgramCacheKey=()=>'choc';m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,own)
    s.vertexShader='attribute float aK,aG,aT;uniform float uFront;varying float vK,vSet,vTop;varying vec3 vP,vX,vZ;\n'+s.vertexShader.replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
 float st=clamp((uFront-aG-1.6)/3.4,0.,1.);st=st*st*(3.-2.*st);vSet=st;vTop=step(aK,.25)*step(.35,normal.y);objectNormal=normalize(mix(mix(objectNormal,vec3(.09*sin(aG*2.+uFront),1.,.08*sin(position.z*3.-uFront*1.4)),vTop),objectNormal,st));`)
     .replace('#include <begin_vertex>',`#include <begin_vertex>
 vK=aK;vP=position;vX=normalize(normalMatrix*vec3(1,0,0));vZ=normalize(normalMatrix*vec3(0,0,1));
 float lv=clamp((uFront-aG)/.8,0.,1.);lv=sqrt(lv*(2.-lv));transformed.y=mix(aT*.33,position.y,vSet)*lv-(1.-lv)*.25;transformed.z*=mix(.55+.45*lv,1.,vSet);`)
    s.fragmentShader='uniform sampler2D uEmb;uniform float uWet,uSeg,uTime;varying float vK,vSet,vTop;varying vec3 vP,vX,vZ;\n'+NOISE+'\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float brk=smoothstep(.75,.95,vK),bck=smoothstep(.3,.45,vK)*(1.-brk);vec4 em=texture2D(uEmb,vec2((uSeg+clamp(vP.x+.5,.004,.996))/7.,vP.z/${W}+.5));float on=vTop*vSet;
 float cl0=n3(vP*vec3(5.,5.,5.)+uSeg*9.);diffuseColor.rgb*=1.+.10*(cl0-.5);diffuseColor.rgb*=mix(1.,(.55+.9*em.b)*(1.+em.a*(.12+.13*uSeg)),on);
 float gr=n3(vP*46.);diffuseColor.rgb*=mix(1.,.72+.62*gr,brk);`)
     .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 roughnessFactor=mix(.3+.17*n3(vP*vec3(7.,3.,4.)+3.),.86,brk);roughnessFactor=mix(.2,roughnessFactor,vSet);roughnessFactor=mix(roughnessFactor,.1,uWet*bck);`)
     .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 vec2 g=(em.xy*255.-128.)/127.*1.25*on;normal=normalize(normal-g.x*vX-g.y*vZ);
 if(vK>.3){vec3 q=vP*mix(9.,26.,brk);float a=n3(q),e=.35;vec3 d=vec3(n3(q+vec3(e,0,0)),n3(q+vec3(0,e,0)),n3(q+vec3(0,0,e)))-a;vec3 vY=normalize(cross(vZ,vX));float s=mix(mix(.12,.5*sin(uTime*3.)*.4+.3,uWet),1.5,brk);normal=normalize(normal-s*(d.x*vX+d.y*vY*brk+d.z*vZ));}`)
     .replace('#include <clearcoat_normal_fragment_begin>','vec3 clearcoatNormal=normal;')
     .replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
 material.clearcoat*=(1.-brk)*(1.-.8*bck*(1.-uWet));float dull=bck*(1.-uWet);material.specularF90*=1.-.85*dull;material.specularColor*=1.-.85*dull;`)};m.userData=own;return m}
/* crinkled foil: many small flat facets, baked once into a tile */
function crinkle(R){const rt=new T.WebGLRenderTarget(1536,1536,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,depthBuffer:false});rt.texture.anisotropy=8
  const m=new T.ShaderMaterial({vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 u;vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}
 float v(vec2 i,float n){return h2(mod(i,n)+n).x;}
 /* flat triangles that meet at their edges, like foil that was crushed and pulled flat again */
 vec2 f(vec2 p,float n){p*=n;vec2 i=floor(p),q=p-i;float flip=step(.5,h2(mod(i,n)+3.).y);float a=v(i,n),b=v(i+vec2(1,0),n),c=v(i+vec2(0,1),n),d=v(i+vec2(1,1),n);if(flip>.5)return q.x>q.y?vec2(b-a,d-b):vec2(d-c,c-a);return q.x+q.y<1.?vec2(b-a,c-a):vec2(d-c,d-b);}
 vec2 wp(vec2 u,float k){return u+.03*k*vec2(sin(6.2832*(u.y*2.+u.x))+.5*sin(6.2832*(u.y*5.-u.x*2.)),cos(6.2832*(u.x*2.-u.y))+.5*sin(6.2832*(u.x*4.+u.y*3.)));}
 void main(){vec2 n=vec2(0);for(int y=0;y<2;y++)for(int x=0;x<2;x++){vec2 w=u+(vec2(x,y)-.5)*.0005;vec2 s=vec2(w.x+w.y,w.y-w.x);n+=f(wp(w,1.),6.)*.5+f(wp(s,1.),9.)*.42+f(wp(w.yx,.8),19.)*.3+f(wp(s,.5),34.)*.2;}gl_FragColor=vec4(n*.25*.5+.5,1.,1.);}`})
  const q=new T.Mesh(new T.PlaneGeometry(2,2),m),s=new T.Scene;s.add(q);R.setRenderTarget(rt);R.render(s,new T.Camera);R.setRenderTarget(null);m.dispose();return rt.texture}
function studio(R){const s=new T.Scene,p=new T.PMREMGenerator(R),box=(x,y,z,w,h,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};s.background=new T.Color('#4c4a50')
  box(-3,7,-5,7,3,'#fff6ea',9);box(6,6,1,2,6,'#fff',6);box(-8,3,2,2,6,'#ffe2c4',5);box(1,9,4,5,1.2,'#eaf3ff',7);box(3,2.4,-9,9,1,'#fff',5);box(0,4,9,10,2,'#cfd8e6',1.6);box(0,-6,0,20,20,'#26201d',1)
  const t=p.fromScene(s,.02).texture;p.dispose();return t}
const FOIL=`uniform vec3 uA,uB;uniform float uWipe,uTall;uniform vec4 uR[3];varying vec3 vW;
float bx(float x,float a,float b,float s){s=max(s,.02);return smoothstep(a-s,a+s,x)*(1.-smoothstep(b-s,b+s,x));}
float one(vec2 p,vec4 r,float touch){vec2 o=vec2(.3,.42)*r.z;float k=1.-r.w*bx(p.x-o.x,r.x,r.y,r.z)*bx(p.y-o.y,-${W/2},${W/2},r.z);return k*(1.-touch*step(.001,r.w)*.5*bx(p.x,r.x,r.y,.07)*bx(p.y,-${W/2},${W/2},.07));}
float shade(){vec2 p=uTall>.5?vec2(vW.z,-vW.x):vW.xz;return one(p,uR[0],1.)*one(p,uR[1],1.)*one(p,uR[2],0.);}`

export function start(cv,{onSnap,onLand,creak,dead}){
  const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1.02;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap
  const S=new T.Scene,cam=new T.PerspectiveCamera(FOV,1,.1,80),root=new T.Group;S.add(root);S.environment=studio(R);S.background=new T.Color('#aeb6bb')
  const sun=new T.DirectionalLight('#fff3e2',1.9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0006;sun.shadow.normalBias=.012;sun.shadow.radius=3;S.add(sun,sun.target)
  const U={uEmb:{value:null},uFront:{value:-1},uTime:{value:0}},F={uA:{value:new T.Color('#dfe6ea')},uB:{value:new T.Color('#dfe6ea')},uWipe:{value:99},uTall:{value:0},uR:{value:[new T.Vector4,new T.Vector4,new T.Vector4]}}
  const foilTex=crinkle(R);foilTex.repeat.set(5,5);const fm=new T.MeshStandardMaterial({metalness:1,roughness:.34,normalMap:foilTex,normalScale:new T.Vector2(.5,.5),envMapIntensity:.92})
  fm.onBeforeCompile=s=>{Object.assign(s.uniforms,F);s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n vW=(modelMatrix*vec4(transformed,1.)).xyz;');s.fragmentShader=FOIL+'\n'+s.fragmentShader.replace('#include <color_fragment>',`float wr=length(vW.xz);diffuseColor.rgb=mix(uB,uA,smoothstep(uWipe-.5,uWipe+.1,wr));`).replace('#include <opaque_fragment>','outgoingLight*=shade();\n#include <opaque_fragment>')}
  const foil=new T.Mesh(new T.PlaneGeometry(60,60).rotateX(-PI/2),fm);foil.renderOrder=5;S.add(foil)
  const P=[];for(let j=0;j<N;j++){const m=choc(j,U),g=new T.Mesh(piece(j),m);g.castShadow=g.receiveShadow=true;const G=new T.Group;G.add(g);root.add(G);P.push({G,m,out:0,vo:0,flip:0,vf:0,sh:0,vs:0,top:null,t0:0,old:null})}
  /* crumbs */
  const CN=44,cg=new T.TetrahedronGeometry(.05,1),crumbs=new T.InstancedMesh(cg,new T.MeshStandardMaterial({roughness:.8,flatShading:true}),CN),CO=new T.Object3D;crumbs.castShadow=true;crumbs.frustumCulled=false;crumbs.visible=false;root.add(crumbs);let cs=[],ct=0
  /* the ribbon of chocolate that fills the mould */
  const rib=new T.Mesh(new T.CylinderGeometry(.075,.13,7,14,40,true).translate(0,3.5,0),new T.MeshPhysicalMaterial({color:'#4a2415',roughness:.12,clearcoat:.6}));root.add(rib);const rp=rib.geometry.attributes.position,r0=rp.array.slice()
  let cur=-1,bar=null,tall=null,sizeW=1,sizeH=1,rect={l:0,t:0,w:1,h:1},press=0,pv=-1,pt=0,hov=-1,hv=0,hi=-1,job=null,born=performance.now(),last=born,touched=false,yaw=0,pit=0,vy=0,vp=0,held=null,wipe=99,run=true,seen=true,dpr=Math.min(devicePixelRatio||1,2),slow=0,fr=0
  const c={d:12,ox:0,oy:0,tilt:.62,set:false},dir=V(0,1,0),inv=new T.Quaternion,ax=V(0,1,0),qa=new T.Quaternion,qb=new T.Quaternion,qc=new T.Quaternion,qh=new T.Quaternion,hp=V(0,0,0),bp=V(0,0,0),I=new T.Quaternion,right=V(1,0,0),up=V(0,0,0)
  const HD=1.75
  function goal(){const free=rect,r=cur>=0,ti=r?(tall?.3:.5):(tall?.36:.62),d=V(0,Math.cos(ti),Math.sin(ti)),u=V(0,Math.sin(ti),-Math.cos(ti)),f=sizeH/2/Math.tan(FOV*PI/360);let D=0
    const add=(x,y,z,w,h)=>{const p=V(x,y,z),dz=d.dot(p);D=Math.max(D,dz+Math.abs(p.x)*f/(w/2),dz+Math.abs(u.dot(p))*f/(h/2))}
    if(r){const a=tall?1.02:.72,b=tall?.66:.98;D=HD+Math.max(a*f/(free.w/2),b*f/(free.h/2))}
    else for(const s of[-1,1])for(const e of[-1,1])add(s*(tall?W/2+.1:N/2+.12),.3,e*(tall?N/2+.12:W/2+.12),free.w,free.h)
    return{d:D,ti,ox:sizeW/2-(free.l+free.w/2),oy:sizeH/2-(free.t+free.h/2)}}
  function size(){const b=cv.getBoundingClientRect();sizeW=Math.max(1,b.width);sizeH=Math.max(1,b.height);R.setPixelRatio(dpr);R.setSize(sizeW,sizeH,false);cam.aspect=sizeW/sizeH}
  function orient(t){if(t===tall)return;tall=t;U.uEmb.value?.dispose();U.uEmb.value=stamp(t);root.rotation.y=t?-PI/2:0;root.updateMatrixWorld();inv.copy(root.quaternion).invert();F.uTall.value=t?1:0;c.set=false}
  const spring=(o,k,v,to,w,z,h)=>{o[v]+=((to-o[k])*w*w-2*z*w*o[v])*h;o[k]+=o[v]*h}
  function snap(b,quick){const same=b.d==cur,now=performance.now();F.uA.value.copy(F.uB.value);F.uB.value.set(b.foil);wipe=0;yaw=pit=0;vy=vp=0
    if(!same){if(cur>=0)drop(P[cur]);cur=b.d;const p=P[cur];p.vo=quick?0:5;burst(cur);if(quick){p.out=1;p.vo=0}onSnap?.(b,same)}
    const p=P[cur];if(p.top)drop(p);if(b.f!='plain'){p.top=scatter(b.f,.9,W-.14);p.top.rotation.x=PI;p.top.set(-1);p.G.add(p.top);p.t0=now+(quick?-9e3:same?160:420);p.land=quick}bar=b}
  function drop(p){if(p.old){p.G.remove(p.old);p.old.free()}p.old=p.top;p.og=performance.now();p.top=null}
  function burst(j){ct=performance.now();cs=[];crumbs.visible=true;const k=new T.Color(DARK[j][1]).lerp(new T.Color('#8a5a3a'),.2);for(let i=0;i<CN;i++){const s=j==0?1:j==N-1?-1:i%2?1:-1,a=Math.random();cs.push({x:j-3+s*.5,y:.15+Math.random()*.2,z:(Math.random()-.5)*W,vx:s*(.3+Math.random()*1.5)*(Math.random()<.25?-1:1),vy:1.4+Math.random()*2.8,vz:(Math.random()-.5)*2.4,s:.25+a*a*a*1.5,r:Math.random()*20});crumbs.setColorAt(i,k)}crumbs.instanceColor.needsUpdate=true}
  function pick(b,quick){touched=true;U.uFront.value<14&&(born=-1e6);if(quick||b.d==cur){job=null;press=0;snap(b,quick);return}job={b,t:performance.now()};if(cur<0){pv=b.d}else{pv=-1}creak?.()}
  function back(){if(cur>=0)drop(P[cur]);cur=-1;bar=null;job=null;pv=-1;press=0;yaw=pit=vy=vp=0;crumbs.visible=false;F.uA.value.copy(F.uB.value);F.uB.value.set('#dfe6ea');wipe=0}
  const bend=(j,i,h)=>{/* the whole bar bows up under piece i, still joined */const x=j-3;if(j<i){const a=h/i;return[a*j+a*.5,Math.atan(a)]}if(j>i){const n=N-1-i,a=h/n;return[a*(N-1-j)+a*.5,-Math.atan(a)]}return[h,0]}
  const seg=(x,y)=>{const b=cv.getBoundingClientRect(),m=new T.Vector2((x-b.left)/b.width*2-1,1-(y-b.top)/b.height*2),r=new T.Raycaster;r.setFromCamera(m,cam);const at=h=>{const t=(h-r.ray.origin.y)/r.ray.direction.y;return root.worldToLocal(r.ray.at(t,V(0,0,0)))}
    if(cur>=0){const o=r.ray.clone().applyMatrix4(P[cur].G.matrixWorld.clone().invert()),bx=new T.Box3(V(-.6,-.15,-W/2-.08),V(.6,.55,W/2+.08));if(o.intersectsBox(bx))return cur}
    const p=at(.34);if(Math.abs(p.z)>W/2+.06)return-1;for(let j=0;j<N;j++)if(j!=cur&&Math.abs(p.x-P[j].G.position.x)<=.5)return j;return-1}
  function frame(n){if(!run)return;requestAnimationFrame(frame);if(!seen||document.hidden){last=n;return}const dt=Math.min(1,Math.max(0,(n-last)/1000));last=n;const now=performance.now(),el=(now-born)/1000
    if(el<9&&fr<9){}else if(dt>.024)slow++;else slow=Math.max(0,slow-.5);fr++;if(slow>40&&dpr>1){dpr=Math.max(1,dpr-.35);slow=0;size()}
    U.uTime.value=el%1000;const front=el<0?-1:Math.min(30,el*4.6-.6);U.uFront.value=front;const rb=front<N+.6;rib.visible=rb;if(rb){const e=ss(N-.2,N+.6,front);for(let i=0;i<rp.count;i++){const y=r0[i*3+1],k=1+.16*Math.sin(y*5+el*16)*Math.exp(-y*.5);rp.setXYZ(i,r0[i*3]*k+.025*Math.sin(y*2-el*5),y,r0[i*3+2]*k+.025*Math.sin(y*1.7+el*4))}rp.needsUpdate=true;rib.position.set(cl(front,.35,N-.35)-3.5,.28+e*8,Math.sin(el*7)*.42)}
    if(job){const t=(now-job.t)/(cur<0?170:60);press=cur<0?Math.max(press,cl(t)):0;if(t>=1){const b=job.b;job=null;snap(b);press=0;pv=-1}}else if(held&&held.j>=0&&cur<0)press=Math.min(.8,press+dt*3.4);else press=Math.max(0,press-dt*6)
    /* until somebody touches it, one piece after another lifts a little */
    let hj=hov;if(hj<0&&!touched&&el>3&&cur<0){const q=(el-3)%8.4;hj=q<7?Math.floor(q):-1}if(hj!=hi&&hv<.01)hi=hj;hv+=((hj==hi&&hj>=0?1:0)-hv)*(1-Math.exp(-dt*9));if(hj!=hi&&hv<.05)hi=hj
    const st=Math.max(1,Math.ceil(dt*120)),h=dt/st,bi=pv>=0?pv:hi,hh=cur<0&&bi>=0?.34*press*press+.1*(pv>=0&&pv!=hi?0:hv):0
    const gap=cur<0?0:tall?1.6:1.5
    for(let s=0;s<st;s++)for(let j=0;j<N;j++){const p=P[j];spring(p,'out','vo',j==cur?1:0,j==cur?8.5:9.5,j==cur?.74:1,h);spring(p,'flip','vf',j==cur&&bar&&bar.f!='plain'?1:0,8,.86,h);spring(p,'sh','vs',cur<0||j==cur?0:(j<cur?-gap-(cur-1-j)+.5-(j-3):gap+(j-cur-1)-.5-(j-3))+0,9,.9,h)}
    if(!held&&cur>=0){yaw+=vy*dt;pit=cl(pit+vp*dt,-1,1);vy*=Math.exp(-dt*2.2);vp*=Math.exp(-dt*3);if(Math.abs(vy)<.05){const k=Math.round(yaw/PI)*PI;yaw+=(k-yaw)*(1-Math.exp(-dt*1.6));pit*=Math.exp(-dt*1.6)}}
    /* camera */
    const g=goal(),k=c.set?1-Math.exp(-dt*6.2):1;c.set=true;c.d+=(g.d-c.d)*k;c.tilt+=(g.ti-c.tilt)*k;c.ox+=(g.ox-c.ox)*k;c.oy+=(g.oy-c.oy)*k
    dir.set(0,Math.cos(c.tilt),Math.sin(c.tilt));cam.position.copy(dir).multiplyScalar(c.d);cam.up.set(0,1,0);cam.lookAt(0,0,0);cam.setViewOffset(sizeW,sizeH,c.ox,c.oy,sizeW,sizeH);cam.updateMatrixWorld()
    /* pieces */
    const dl=dir.clone().applyQuaternion(inv);up.set(0,Math.sin(c.tilt),-Math.cos(c.tilt));qa.setFromUnitVectors(ax,dl)
    const sw=Math.sin(el*.8)*.07,sp=Math.sin(el*.63+1)*.045,by=(tall?-.13:.34)+sw,bx=(tall?-.36:-.17)+sp;qb.setFromAxisAngle(up,yaw+by).multiply(qc.setFromAxisAngle(right,pit+bx))
    for(let j=0;j<N;j++){const p=P[j],o=p.out,[hy,hr]=bend(j,bi<0?0:bi,hh);bp.set(j-3+p.sh,hy,0);qc.setFromAxisAngle(V(0,0,1),hr)
      if(Math.abs(o)<.0005&&!p.top){p.G.position.copy(bp);p.G.quaternion.copy(qc)}else{qh.setFromAxisAngle(V(0,0,1),p.flip*PI).premultiply(qa);const wq=root.quaternion.clone().multiply(qh).premultiply(qb);qh.copy(inv).multiply(wq)
        hp.set(0,-.2,0).applyQuaternion(qh).addScaledVector(dl,HD);p.G.position.lerpVectors(bp,hp,o);p.G.position.addScaledVector(dl,Math.sin(PI*cl(o))*.35);p.G.quaternion.slerpQuaternions(qc,qh,cl(o,0,1.0))}
      if(p.top){const t=(now-p.t0)/1000;if(t<p.top.userData.end+.2||!p.done){p.top.set(t);p.done=t>p.top.userData.end}else if(t<0)p.done=false;if(!p.land&&t>.35){p.land=true;onLand?.(bar)}p.m.userData.uWet.value=t<0?ss(-.45,0,t):1-ss(.5,1.9,t)}else p.m.userData.uWet.value*=Math.exp(-dt*3)
      if(p.old){const t=(now-p.og)/260;if(t>=1){p.G.remove(p.old);p.old.free();p.old=null}else p.old.set(99,t)}}
    if(crumbs.visible){const t=(now-ct)/1000;if(t<1.4||!crumbs.userData.still){for(let i=0;i<CN;i++){const q=cs[i],tf=(q.vy+Math.sqrt(q.vy*q.vy+2*9.8*Math.max(0,q.y-.02)))/9.8,u=Math.min(t,tf);CO.position.set(q.x+q.vx*u*1.2,Math.max(.02*q.s,q.y+q.vy*u-4.9*u*u),q.z+q.vz*u*.7);CO.rotation.set(q.r+u*9*q.vx,q.r*2+u*7,q.r*3);CO.scale.setScalar(q.s);CO.updateMatrix();crumbs.setMatrixAt(i,CO.matrix)}crumbs.instanceMatrix.needsUpdate=true}}
    wipe=Math.min(99,wipe+dt*(5+wipe*3));F.uWipe.value=wipe
    /* soft shadows on the foil: what is left of the bar, and the piece in the air */
    const q=F.uR.value,fx=cl(front-.2,0,N),f0=Math.min(1,front/2);if(cur<0){const m=Math.max(...P.map(p=>Math.abs(p.out)));q[0].set(-3.5,fx-3.5,.13+hh*.3,front>0?.55*cl(f0)*(1-m*.5):0);q[1].set(0,0,.1,0);q[2].w=m>.02?.3*m:0}else{const L=cur?P[cur-1].G.position.x+.5:0,Rr=cur<N-1?P[cur+1].G.position.x-.5:0;q[0].set(cur?P[0].G.position.x-.5:0,L,.13,cur?.55:0);q[1].set(Rr,cur<N-1?P[N-1].G.position.x+.5:Rr,.13,cur<N-1?.55:0);const o=cl(P[cur].out),x=(cur-3)*(1-o);q[2].set(x-.5,x+.5,.12+.5*o,.55-.2*o)}
    sun.position.set(-3.2,6.5,-2.2);const hz=cur>=0?HD*.8:0;sun.target.position.set(0,hz*Math.cos(c.tilt),hz*Math.sin(c.tilt));sun.position.add(sun.target.position);const sc=sun.shadow.camera,e=cur>=0?2.4:4.4;if(sc.right!=e){sc.left=sc.bottom=-e;sc.right=sc.top=e;sc.near=.5;sc.far=18;sc.updateProjectionMatrix()}
    R.getContext().flush();/* some Linux drivers drop the first shapes of a frame without this */R.render(S,cam)}
  const pr=V(0,0,0);const api={pick,back,seg,
    inset(l,t,w,h){size();orient(sizeH>sizeW&&sizeW<900);rect={l,t,w:Math.max(80,w),h:Math.max(80,h)}},
    spots(){const g=[];for(let j=0;j<N;j++){const pts=[[-.5,-W/2],[.5,-W/2],[.5,W/2],[-.5,W/2]].map(([x,z])=>{pr.set(j-3+x,.3,z);root.localToWorld(pr);pr.project(cam);return[(pr.x+1)/2*sizeW,(1-pr.y)/2*sizeH]}),X=pts.map(p=>p[0]),Y=pts.map(p=>p[1]);g.push([Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)])}return g},
    hover(j){hov=j},down(j){touched=true;held={j};if(cur<0){pv=j;creak?.()}},up(){held=null;if(!job&&press<=.8&&cur<0&&pv>=0)hov=-1},spin(dx,dy,dt){yaw+=dx;pit=cl(pit+dy,-1,1);vy=dx/Math.max(.008,dt);vp=dy/Math.max(.008,dt)},nudge(a,b){vy=a;vp=b},
    get cur(){return cur},get info(){return{born:U.uFront.value,out:cur<0?0:P[cur].out,dpr,calls:R.info.render.calls,tri:R.info.render.triangles}}}
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();run=false;dead?.()});new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(cv)
  return document.fonts.load('40px Gasoek','MYLK%0').then(()=>{size();orient(sizeH>sizeW&&sizeW<900);return R.compileAsync?R.compileAsync(S,cam):0}).then(()=>{born=last=performance.now();requestAnimationFrame(frame);return api})}
