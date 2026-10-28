import * as THREE from 'three';
const canvas=document.getElementById('dentalCanvas');
if(canvas){
const scene=new THREE.Scene();scene.background=new THREE.Color('#101719');
const camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.set(0,2.1,12);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.outputColorSpace=THREE.SRGBColorSpace;
scene.add(new THREE.HemisphereLight(0xe7f7ff,0x455065,2));
const lamp=new THREE.DirectionalLight(0xffffff,3);lamp.position.set(4,8,10);scene.add(lamp);
const root=new THREE.Group();scene.add(root);
const mat=(color,opacity=1)=>new THREE.MeshStandardMaterial({color,roughness:.62,transparent:opacity<1,opacity,side:THREE.DoubleSide});
const enamel=mat('#eee6cf'),dentin=mat('#e3c389'),bone=mat('#d2c5ab',.68),pulp=mat('#d26d75'),nerve=mat('#f3cb75'),selectedMat=mat('#8cecc6');
const meshes=[],pickable=[];let active=null,layer='all',drag=false,px=0,py=0;
function mesh(geometry,material,group,x=0,y=0,z=0,scale){const o=new THREE.Mesh(geometry,material);o.position.set(x,y,z);if(scale)o.scale.set(...scale);group.add(o);return o}
const globe=new THREE.SphereGeometry(1,16,12);
function tube(points,r,material,parent){const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));return mesh(new THREE.TubeGeometry(curve,Math.max(12,points.length*7),r,7,false),material,parent)}
function quadrant(n){return Math.floor(n/10)}
function position(n){const q=quadrant(n),i=n%10;const right=q===1||q===4,upper=q<3;const s=right?-1:1;const theta=(i-1)*.17;const x=s*(.28+1.82*Math.sin(theta));const z=1.02-1.65*(1-Math.cos(theta*1.3));return {x,y:upper?.85:-.9,z,upper,s}}
function makeTooth(n){const p=position(n),i=n%10,molar=i>=6,pre=i===4||i===5,canine=i===3;
const group=new THREE.Group();root.add(group);group.position.set(p.x,p.y,p.z);group.userData.tooth=n;
const h=molar?.50:pre?.59:canine?.75:.65, width=molar?.31:pre?.25:canine?.20:.22;
const crown=mesh(globe,enamel,group,0,p.upper?-.17:.17,0,[width,h*.48,molar?.29:.2]);crown.userData.tooth=n;pickable.push(crown);
const roots=molar?(p.upper?3:2):((i===4&&p.upper)?2:1);
for(let k=0;k<roots;k++){const t=roots===1?0:(k-(roots-1)/2)*.2;const sign=p.upper?1:-1;tube([[t*.45,0,0],[t*.62,sign*.4,-.03],[t*.9,sign*(molar?.65:.85),-.05]],.066,dentin,group)}
const inside=mesh(globe,pulp,group,0,p.upper?-.08:.08,0,[width*.34,.21,.10]);inside.visible=false;inside.userData.tooth=n;
group.userData={tooth:n,crown,inside};meshes.push(group)}
for(let q=1;q<=4;q++)for(let i=1;i<=8;i++)makeTooth(q*10+i);
for(const upper of [true,false]){
 const points=[];for(let s of [-1,1])for(let i=8;i>=1;i--){const p=position((upper?(s===-1?1:2):(s===-1?4:3))*10+i);points.push([p.x,p.y+(upper?.34:-.30),p.z])}
 tube(points,.19,bone,root);
}
const cranial=new THREE.Group();root.add(cranial);
mesh(globe,bone,cranial,0,2.05,-1.1,[2.24,1.72,.95]);
mesh(globe,bone,cranial,0,1.2,-.82,[1.6,.62,.72]);
tube([[-1.65,.6,-.6],[-2,1.1,-.7],[-1.85,1.8,-.9]],.12,bone,cranial);
tube([[1.65,.6,-.6],[2,1.1,-.7],[1.85,1.8,-.9]],.12,bone,cranial);
const nerves=new THREE.Group();root.add(nerves);
for(const s of [-1,1]){
 tube([[s*.15,1.5,-.9],[s*.7,1.1,-.65],[s*1.1,.9,-.3],[s*1.8,.68,-.4]],.045,nerve,nerves);
 tube([[s*.25,.8,-1],[s*.65,-.25,-.8],[s*1.25,-.85,-.5],[s*1.65,-1.1,-.3]],.045,nerve,nerves);
}
function setLayers(){cranial.visible=layer==='all'||layer==='bones';nerves.visible=layer==='all'||layer==='nerves';root.children.filter(c=>c.userData.tooth).forEach(g=>{g.visible=layer!=='bones'&&layer!=='nerves';g.userData.inside.visible=layer==='pulp';g.userData.crown.material=(g.userData.tooth===active?selectedMat:enamel);g.userData.crown.material.opacity=layer==='pulp'?.34:1;g.userData.crown.material.transparent=layer==='pulp'});}
function select(n){active=n;setLayers();window.dispatchEvent(new CustomEvent('dental:select',{detail:{tooth:n}}));}
document.getElementById('dentalLayers')?.addEventListener('change',e=>{layer=e.target.value;setLayers()});
window.addEventListener('dental:focus',e=>{select(e.detail.tooth);});
const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
canvas.addEventListener('pointerdown',e=>{drag=false;px=e.clientX;py=e.clientY;canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!canvas.hasPointerCapture(e.pointerId))return;const dx=e.clientX-px,dy=e.clientY-py;if(Math.abs(dx)+Math.abs(dy)>2)drag=true;root.rotation.y+=dx*.007;root.rotation.x=Math.max(-.6,Math.min(.6,root.rotation.x+dy*.005));px=e.clientX;py=e.clientY});
canvas.addEventListener('pointerup',e=>{if(drag)return;const r=canvas.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(pickable,false).find(h=>h.object.parent.visible);if(hit)select(hit.object.userData.tooth)});
canvas.addEventListener('wheel',e=>{e.preventDefault();camera.position.z=Math.max(5,Math.min(21,camera.position.z+Math.sign(e.deltaY)*.65))},{passive:false});
let frame;const observer=new ResizeObserver(()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()});observer.observe(canvas);
function animate(){frame=requestAnimationFrame(animate);renderer.render(scene,camera)}animate();setLayers();select(11);
window.addEventListener('pagehide',()=>{cancelAnimationFrame(frame);observer.disconnect();renderer.dispose()},{once:true});
}
