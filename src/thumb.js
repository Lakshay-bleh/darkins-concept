/* development only: draws the small pictures on the buttons (tools/pics.py saves them) */
import * as T from 'three'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {scatter} from './toppings.js'
const VIEW={almond:.62,blueberry:.6,orange:.7,coffee:.8,cranberry:.6,paan:.66,mint:.72,crisp:.5,pineapple:.56,nuts:.7}
export function thumb(k){const R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setSize(320,320);R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1.15;const s=new T.Scene,c=new T.OrthographicCamera(-.5,.5,.5,-.5,.1,9);s.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment,.04).texture;const l=new T.DirectionalLight('#fff',2);l.position.set(-1,3,-1);s.add(l)
  const g=scatter(k,.9,1.5);g.set(9);s.add(g);const v=VIEW[k]/2;c.left=c.bottom=-v;c.right=c.top=v;const z=k=='coffee'?.3:0;c.position.set(0,4,1.2+z);c.lookAt(0,0,z);c.updateProjectionMatrix();R.render(s,c)
  const o=document.createElement('canvas');o.width=o.height=80;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.beginPath();x.arc(40,40,38,0,7);x.fillStyle='#3d1c10';x.fill();x.clip();x.drawImage(R.domElement,0,0,80,80);R.dispose();return o.toDataURL('image/webp',.8)}
