import * as THREE from 'three';
import catalog from './anatomical-landmarks.json' with {type:'json'};

export function landmarkProfile(part){
 const base=part?.base||'';
 return catalog.overrides?.[part?.id]||catalog.profiles[base]||catalog.families.find(f=>new RegExp(f.pattern).test(base))||null;
}
export function isLeftPart(part){return /\.l$|_L$/.test(part.id)||/lado esquerdo/i.test(part.name);}
export function landmarkViewDirection(part,anchor){
 const view=anchor.viewHint||anchor.face||'front',left=isLeftPart(part);
 const views={front:[0,0,1],anterior:[0,0,1],back:[0,0,-1],posterior:[0,0,-1],top:[0,1,.01],superior:[0,1,.01],bottom:[0,-1,.01],inferior:[0,-1,.01],left:[1,0,0],right:[-1,0,0],medial:[left?-1:1,0,0],lateral:[left?1:-1,0,0]};
 return new THREE.Vector3(...(views[view]||anchor.normal?.toArray()||views.front)).normalize();
}
const worldMeshCache=new WeakMap();
function surfaceData(mesh){
 mesh.updateWorldMatrix(true,false);
 const signature=mesh.matrixWorld.elements.join(',');let data=worldMeshCache.get(mesh);
 if(data?.signature===signature)return data;
 const p=mesh.geometry.attributes.position,index=mesh.geometry.index,triangles=[],box=new THREE.Box3(),v=new THREE.Vector3();
 const points=Array.from({length:p.count},(_,i)=>{v.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);box.expandByPoint(v);return v.clone();});
 const count=index?index.count:p.count,reverse=mesh.matrixWorld.determinant()<0;
 for(let i=0;i<count;i+=3){const a=index?index.getX(i):i,b=index?index.getX(i+1):i+1,c=index?index.getX(i+2):i+2;const triangle=new THREE.Triangle(points[a],points[b],points[c]),normal=triangle.getNormal(new THREE.Vector3());if(reverse)normal.negate();triangles.push({triangle,normal});}
 data={signature,triangles,box,points};worldMeshCache.set(mesh,data);return data;
}
export function snapToBone(meshes,point){
 let closest=null,distance=Infinity,normal=new THREE.Vector3(0,0,1);const candidate=new THREE.Vector3();
 for(const mesh of meshes)for(const surface of surfaceData(mesh).triangles){surface.triangle.closestPointToPoint(point,candidate);const d=candidate.distanceToSquared(point);if(d<distance){distance=d;closest=candidate.clone();normal.copy(surface.normal);}}
 return closest?{point:closest,normal,distance:Math.sqrt(distance)}:null;
}
function longitudinalPoint(data,boneBox,part,landmark){
 // A principal axis keeps base/body/head on oblique metacarpals and phalanges.
 const points=data.flatMap(d=>d.points),mean=boneBox.getCenter(new THREE.Vector3()),cov=Array(9).fill(0),q=new THREE.Vector3();
 for(const p of points){q.copy(p).sub(mean);const a=q.toArray();for(let i=0;i<3;i++)for(let j=0;j<3;j++)cov[i*3+j]+=a[i]*a[j];}
 let axis=new THREE.Vector3(.5,1,.3).normalize();for(let iter=0;iter<30;iter++){const a=axis.toArray();axis.set(...[0,1,2].map(i=>cov[i*3]*a[0]+cov[i*3+1]*a[1]+cov[i*3+2]*a[2])).normalize();}
 const foot=/foot|metatarsal/.test(part.base);if(foot?axis.z<0:axis.y>0)axis.negate();
 const projected=points.map(p=>q.copy(p).sub(mean).dot(axis)),min=Math.min(...projected),max=Math.max(...projected);
 return mean.clone().addScaledVector(axis,min+(max-min)*landmark.along);
}
export function anchorLandmarks(part,meshes,profile=landmarkProfile(part)){
 if(!profile||!meshes.length)return [];
 const data=meshes.map(surfaceData),box=new THREE.Box3();data.forEach(d=>box.union(d.box));if(box.isEmpty())return [];
 const size=box.getSize(new THREE.Vector3()),scale=Math.max(size.x,size.y,size.z),left=isLeftPart(part);
 return profile.landmarks.map((landmark,index)=>{
  const u=landmark.u||[.5,.5,.5],x=left&&profile.mirror!==false?1-u[0]:u[0];
  const seed=landmark.along!==undefined?longitudinalPoint(data,box,part,landmark):new THREE.Vector3(box.min.x+x*size.x,box.min.y+u[1]*size.y,box.min.z+u[2]*size.z);
  const anchor=landmark.type==='opening'?{point:seed,normal:new THREE.Vector3(0,0,1),distance:0}:snapToBone(meshes,seed);
  if(!anchor)return null;
  return {...landmark,id:landmark.id||'point-'+index,partId:part.id,boneName:part.name,point:anchor.point,normal:anchor.normal,scale,seedDistance:anchor.distance,meshOwner:meshes};
 }).filter(Boolean);
}
export function spreadMarkers(points,width,height){
 const placed=[],offsets=[[0,0],[-25,0],[25,0],[0,-25],[0,25],[-25,-25],[25,-25],[-25,25],[25,25],[-45,0],[45,0],[0,-45],[0,45]];
 for(const p of points){let best=null,bestClear=-Infinity;
  for(const [dx,dy]of offsets){const x=THREE.MathUtils.clamp(p.x+dx,18,width-18),y=THREE.MathUtils.clamp(p.y+dy,18,height-18),clear=placed.length?Math.min(...placed.map(q=>Math.hypot(q.x-x,q.y-y))):100;if(clear>bestClear){bestClear=clear;best={...p,x,y};}if(clear>=28){best={...p,x,y};break;}}
  placed.push(best);
 }return placed;
}

export class AnatomicalLandmarkLayer{
 constructor(viewport,onSelect){
  this.viewport=viewport;this.onSelect=onSelect;this.enabled=true;this.anchors=[];this.selected=null;this.buttons=new Map();this.ray=new THREE.Raycaster();this.ray.firstHitOnly=true;
  const style=document.createElement('style');style.textContent=`.landmarkLayer{position:absolute;inset:0;pointer-events:none;z-index:4;overflow:hidden}.landmarkLayer svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.landmarkPin{position:absolute;pointer-events:auto;width:34px;height:34px;border:0!important;border-radius:50%!important;padding:0!important;background:transparent!important;transform:translate(-50%,-50%);display:grid;place-items:center;touch-action:manipulation;cursor:pointer}.landmarkPin::after{content:'';width:13px;height:13px;border:2px solid #f5d65a;border-radius:50%;background:#102126a8;box-shadow:0 0 0 2px #0713178f,0 1px 5px #000}.landmarkPin[aria-pressed=true]::after{border-color:#fff;background:#f5d65a;box-shadow:0 0 0 4px #f5d65a35}.landmarkPin:focus-visible{outline:2px solid #fff!important;outline-offset:-2px}.landmarkLabel{position:absolute;z-index:6;left:50%;top:70px;transform:translateX(-50%);width:min(420px,calc(100% - 28px));padding:12px 42px 12px 16px;background:#122129f2;border:1px solid #a69649;border-radius:9px;pointer-events:auto;box-shadow:0 8px 28px #0005}.landmarkLabel strong{font-size:17px;line-height:1.35;display:block;color:#f2e9c7}.landmarkLabel small{display:block;font-size:11px;color:#bbcbc8;margin-top:4px}.landmarkLabel button{position:absolute;right:9px;top:9px;border:0;background:transparent;font-size:20px;padding:2px 6px;line-height:1;color:#dce7e1}.landmarkSelect{width:100%;font:inherit;max-width:100%;border:1px solid #496a66;background:#14272c;color:#e6efeb;border-radius:7px;padding:9px;margin-top:6px}.landmarkPanel{margin-top:15px;padding:12px;border:1px solid #486259;border-radius:9px;background:#143029}.landmarkPanel label{font-size:12px;color:#d1e4d7}.landmarkPanel p{font-size:11px;color:#b4c8c0;line-height:1.5;margin:8px 0 0}.landmarkPanel button{margin-top:9px}#landmarkToggle[aria-pressed=true]{border-color:#ac974e;color:#f3d46a} @media(max-width:780px){.landmarkPin{width:42px;height:42px}.landmarkLabel strong{font-size:15px}.landmarkLabel{padding:10px 40px 10px 12px}}.landmarkLayer[hidden],.landmarkLayer [hidden]{display:none!important}`;document.head.append(style);
  this.element=document.createElement('div');this.element.className='landmarkLayer';this.element.setAttribute('aria-label','Pontos dos acidentes anatômicos');
  this.lines=document.createElementNS('http://www.w3.org/2000/svg','svg');this.lines.setAttribute('aria-hidden','true');this.element.append(this.lines);
  this.label=document.createElement('div');this.label.className='landmarkLabel';this.label.hidden=true;this.label.setAttribute('role','status');this.label.setAttribute('aria-live','polite');
  this.labelTitle=document.createElement('strong');this.labelBone=document.createElement('small');this.label.append(this.labelTitle,this.labelBone);
  const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','Fechar nome do acidente anatômico');close.onclick=()=>this.select(null);this.label.append(close);this.element.append(this.label);viewport.append(this.element);
 }
 setPart(part,meshes){
  this.selected=null;this.label.hidden=true;this.anchors=part?anchorLandmarks(part,meshes):[];
  for(const b of this.buttons.values())b.remove();this.buttons.clear();this.lines.replaceChildren();
  for(const a of this.anchors){const b=document.createElement('button');b.type='button';b.className='landmarkPin';b.hidden=true;b.setAttribute('aria-label',a.name+' — '+a.boneName);b.setAttribute('aria-pressed','false');b.title=a.name;b.onclick=()=>this.select(a.id);this.element.append(b);this.buttons.set(a.id,b);}
  return this.anchors;
 }
 select(id){
  this.selected=id;const a=this.anchors.find(a=>a.id===id);this.label.hidden=!a||!this.enabled;
  if(a){this.labelTitle.textContent=a.name;this.labelBone.textContent=(a.latin?a.latin+' · ':'')+a.boneName;}
  for(const [key,b]of this.buttons)b.setAttribute('aria-pressed',String(key===id));this.onSelect?.(a||null);
 }
 setEnabled(enabled){this.enabled=enabled;this.element.hidden=!enabled;this.label.hidden=!enabled||!this.selected;}
 update(camera){
  if(!this.enabled||!this.anchors.length)return;
  const r=this.viewport.getBoundingClientRect(),projected=[];
  const toolbar=this.viewport.querySelector('.toolbar');if(toolbar)this.label.style.top=Math.max(14,toolbar.getBoundingClientRect().bottom-r.top+10)+'px';
  for(const a of this.anchors){const b=this.buttons.get(a.id);b.hidden=true;
   if(!a.meshOwner.some(m=>m.visible))continue;
   const point=a.point.clone();if(a.type!=='opening')point.addScaledVector(a.normal,a.scale*.009);
   const p=point.clone().project(camera);if(p.z<-1||p.z>1||Math.abs(p.x)>1.06||Math.abs(p.y)>1.06)continue;
   const direction=point.clone().sub(camera.position),distance=direction.length();this.ray.set(camera.position,direction.normalize());this.ray.near=Math.max(camera.near,.0001);this.ray.far=Math.max(.0001,distance-a.scale*.014);
   if(this.ray.intersectObjects(a.meshOwner.filter(m=>m.visible),false).length)continue;
   projected.push({id:a.id,x:(p.x+1)*r.width/2,y:(1-p.y)*r.height/2,anchorX:(p.x+1)*r.width/2,anchorY:(1-p.y)*r.height/2});
  }
  projected.sort((a,b)=>(b.id===this.selected)-(a.id===this.selected));this.lines.replaceChildren();
  for(const p of spreadMarkers(projected,r.width,r.height)){const b=this.buttons.get(p.id);b.hidden=false;b.style.left=p.x+'px';b.style.top=p.y+'px';if(Math.hypot(p.x-p.anchorX,p.y-p.anchorY)>2){const line=document.createElementNS('http://www.w3.org/2000/svg','line');for(const [key,v]of Object.entries({x1:p.anchorX,y1:p.anchorY,x2:p.x,y2:p.y}))line.setAttribute(key,String(v));line.setAttribute('stroke','#efcf6899');line.setAttribute('stroke-width','1.1');this.lines.append(line);}}
 }
}
