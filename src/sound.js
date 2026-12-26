/* all made on the spot. Nothing plays until the visitor has touched the page */
let ax,out,on=true,nb
export const wake=()=>{if(!ax){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ax=new A;out=ax.createGain();out.gain.value=on?.7:0;const c=ax.createDynamicsCompressor();out.connect(c).connect(ax.destination);nb=ax.createBuffer(1,ax.sampleRate,ax.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(ax.state=='suspended')ax.resume().catch(()=>{})}
export const mute=v=>{on=!v;if(out)out.gain.setTargetAtTime(on?.7:0,ax.currentTime,.02)}
export const rest=v=>{if(ax)v?ax.suspend():ax.resume().catch(()=>{})}
const ok=()=>on&&ax&&ax.state=='running'
const hit=(f,g,d,q=1.2,at=0,ty='bandpass')=>{const t=ax.currentTime+at,s=ax.createBufferSource(),b=ax.createBiquadFilter(),a=ax.createGain();s.buffer=nb;b.type=ty;b.frequency.value=f;b.Q.value=q;a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(1e-4,t+d);s.connect(b).connect(a).connect(out);s.start(t,Math.random()*.6);s.stop(t+d)}
const tone=(f,g,d,at=0,f2=f)=>{const t=ax.currentTime+at,o=ax.createOscillator(),a=ax.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(1e-4,t+d);o.connect(a).connect(out);o.start(t);o.stop(t+d)}
export const creak=()=>{if(!ok())return;for(let i=0;i<4;i++)hit(1300+i*260,.07,.012,6,i*.035)}
/* darker chocolate breaks higher and harder */
export const crack=d=>{if(!ok())return;const k=d/6;hit(1900+k*1700,.95,.028+.02*(1-k),.8);hit(5200,.35+.3*k,.014,.6,.002);tone(330+k*190,.4,.055,0,150);hit(900,.35,.06,1,.012);for(let i=0;i<7;i++)hit(3000+Math.random()*3500,.1,.012,3,.05+Math.random()*.28)}
export const rustle=()=>{if(!ok())return;for(let i=0;i<14;i++)hit(3500+Math.random()*5000,.05+Math.random()*.05,.012+Math.random()*.03,2.5,Math.random()*.4)}
const FALL={plain:0,almond:[900,26],nuts:[820,26],coffee:[1500,30],crisp:[2600,34],blueberry:[480,20],cranberry:[700,24],orange:[620,20],paan:[1100,20],mint:[1800,8],pineapple:[1300,28]}
export const land=k=>{if(!ok()||!FALL[k])return;const[f,n]=FALL[k];for(let i=0;i<n;i++)hit(f*(.7+Math.random()*.7),.2*Math.random()+.06,.035,4,Math.random()*.62)}
