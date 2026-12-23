// Perspective projection of 3D geometry into Canvas 2D. Works without WebGL.
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
export function rotatePoint(p,yaw,pitch){const c=Math.cos(yaw),s=Math.sin(yaw),x=p[0]*c+p[2]*s,z=-p[0]*s+p[2]*c;return [x,p[1]*Math.cos(pitch)-z*Math.sin(pitch),p[1]*Math.sin(pitch)+z*Math.cos(pitch)];}
export function perspective(p,distance){const factor=distance/(distance-p[2]);return {x:p[0]*factor,y:p[1]*factor,z:p[2],factor};}
function shade(hex,amount){const rgb=hex.replace('#','').match(/.{2}/g).map(x=>parseInt(x,16));return 'rgb('+rgb.map(v=>Math.round(amount>0?v+(255-v)*amount:v*(1+amount))).join(',')+')';}
// Cor esmaecida com a distância (perspectiva atmosférica), ainda em hexadecimal.
function far(hex,amount){const c=hex.replace('#','').match(/.{2}/g);if(!c)return hex;const bg=[18,23,27];return '#'+c.map((x,i)=>Math.round(parseInt(x,16)*(1-amount)+bg[i]*amount).toString(16).padStart(2,'0')).join('');}
function segmentDistance(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,t=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy);}
export class GeneticsRenderer{
 constructor(canvas,onSelect){
  this.canvas=canvas;this.ctx=canvas.getContext('2d');this.onSelect=onSelect;this.zoom=1;this.yaw=-.3;this.pitch=-.08;this.scene={shapes:[],labels:[],targets:[]};this.selected=null;this.projected=[];this.points=new Map();this.spinning=false;this.frame=0;this.lastTime=0;
  if(!this.ctx)throw new Error('O desenho 3D requer Canvas.');
  this.resizeObserver=new ResizeObserver(()=>this.resize());this.resizeObserver.observe(canvas);this.bind();this.resize();
 }
 setScene(scene,topic,{preserveView=false}={}){
  this.scene=scene;this.selected=null;
  if(!preserveView){this.zoom=1;this.yaw=scene.camera?.yaw??(topic==='karyotype'?.015:topic==='inheritance'?-.08:topic==='duchenne'?-.33:-.3);this.pitch=scene.camera?.pitch??(topic==='duchenne'?-.33:topic==='karyotype'||topic==='inheritance'?.015:-.06);}
  const coords=scene.shapes.flatMap(s=>s.type==='sphere'?[s.p.map((v,i)=>v-(s.r)),s.p.map((v,i)=>v+s.r)]:s.type==='tube'?[s.a,s.b]:s.points).concat(scene.labels.map(s=>s.p));
  const min=[0,1,2].map(i=>Math.min(...coords.map(p=>p[i]))),max=[0,1,2].map(i=>Math.max(...coords.map(p=>p[i])));this.center=min.map((v,i)=>(v+max[i])/2);this.radius=Math.max(...max.map((v,i)=>v-min[i]))/2+1;this.distance=this.radius*4;
  if(!preserveView){this.fitYaw=this.yaw;this.fitPitch=this.pitch;}this.fit();this.request();
 }
 fit(){
  if(!this.center)return;
  const points=this.scene.shapes.flatMap(s=>s.type==='sphere'?[s.p.map(v=>v-s.r),s.p.map(v=>v+s.r)]:s.type==='tube'?[s.a,s.b]:s.points).concat(this.scene.labels.map(s=>s.p));
  const projected=points.map(p=>perspective(rotatePoint(p.map((v,i)=>v-this.center[i]),this.fitYaw,this.fitPitch),this.distance)),xs=projected.map(p=>p.x),ys=projected.map(p=>p.y);
  const width=Math.max(...xs)-Math.min(...xs)||1,height=Math.max(...ys)-Math.min(...ys)||1;
  this.scale=Math.min((this.width-80)/width,(this.height-80)/height)*.9;
 }
 resize(){const box=this.canvas.getBoundingClientRect();this.width=Math.max(200,box.width);this.height=Math.max(240,box.height);this.dpr=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(this.width*this.dpr);this.canvas.height=Math.round(this.height*this.dpr);this.fit();this.request();}
 point(p){const q=perspective(rotatePoint(p.map((v,i)=>v-(this.center?.[i]||0)),this.yaw,this.pitch),this.distance||30),scale=(this.scale||20)*this.zoom;return {x:this.width/2+q.x*scale,y:this.height/2-q.y*scale,z:q.z,s:scale*q.factor};}
 request(){if(!this.frame)this.frame=requestAnimationFrame(t=>this.draw(t));}
 draw(time=0){
  this.frame=0;const ctx=this.ctx,w=this.width,h=this.height;ctx.setTransform(this.dpr,0,0,this.dpr,0,0);ctx.clearRect(0,0,w,h);
  const glow=ctx.createRadialGradient(w*.5,h*.4,5,w*.5,h*.45,Math.max(w,h)*.65);glow.addColorStop(0,'#262d33');glow.addColorStop(.55,'#181e22');glow.addColorStop(1,'#101417');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
  this.projected=this.scene.shapes.map(s=>{
   if(s.type==='sphere'){const p=this.point(s.p);return {...s,p,z:p.z,r:s.r*p.s};}
   if(s.type==='tube'){const a=this.point(s.a),b=this.point(s.b);return {...s,a,b,z:(a.z+b.z)/2,r:s.r*(a.s+b.s)/2};}
   const points=s.points.map(p=>this.point(p));return {...s,points,z:points.reduce((n,p)=>n+p.z,0)/points.length};
  }).sort((a,b)=>a.z-b.z);
  const back=this.projected[0]?.z??0,depth=(this.projected.at(-1)?.z??0)-back||1;
  for(const s of this.projected){
   ctx.globalAlpha=s.alpha??1;ctx.shadowBlur=0;
   const color=s.type==='plane'?s.color:far(s.color,(1-(s.z-back)/depth)*.34);
   if(s.type==='plane'){
    ctx.beginPath();s.points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fillStyle=s.color;ctx.fill();ctx.strokeStyle=s.color;ctx.lineWidth=1;ctx.stroke();
   }else if(s.type==='sphere'){
    const r=Math.max(.7,s.r),p=s.p,g=ctx.createRadialGradient(p.x-r*.34,p.y-r*.38,r*.06,p.x,p.y,r);g.addColorStop(0,shade(color,.45));g.addColorStop(.3,shade(color,.08));g.addColorStop(.68,color);g.addColorStop(.92,shade(color,-.62));g.addColorStop(1,shade(color,-.38));ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();
    // Reflexo pequeno e nítido: dá o aspecto de superfície polida.
    const shine=ctx.createRadialGradient(p.x-r*.36,p.y-r*.4,0,p.x-r*.36,p.y-r*.4,r*.3);shine.addColorStop(0,'rgba(255,255,255,.75)');shine.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=shine;ctx.fill();
    if(this.selected===s.id){ctx.strokeStyle='#bdf5e1';ctx.lineWidth=1.5;ctx.stroke();}
   }else{
    const r=Math.max(.6,s.r),dx=s.b.x-s.a.x,dy=s.b.y-s.a.y,len=Math.hypot(dx,dy)||1,mx=(s.a.x+s.b.x)/2,my=(s.a.y+s.b.y)/2,nx=-dy/len,ny=dx/len,g=ctx.createLinearGradient(mx-nx*r,my-ny*r,mx+nx*r,my+ny*r);g.addColorStop(0,shade(color,-.62));g.addColorStop(.28,shade(color,.1));g.addColorStop(.37,shade(color,.5));g.addColorStop(.48,color);g.addColorStop(.82,shade(color,-.45));g.addColorStop(1,shade(color,-.3));ctx.beginPath();ctx.moveTo(s.a.x,s.a.y);ctx.lineTo(s.b.x,s.b.y);ctx.strokeStyle=g;ctx.lineWidth=r*2;ctx.lineCap='round';ctx.stroke();
    if(this.selected===s.id){ctx.strokeStyle='#bdf5e126';ctx.lineWidth=r*2+2;ctx.stroke();}
   }
  }
  ctx.globalAlpha=1;ctx.textAlign='center';ctx.textBaseline='middle';
  for(const label of this.scene.labels){const p=this.point(label.p);ctx.font='600 '+clamp(label.size*(this.zoom>.8?1:.9),10,18)+'px system-ui';ctx.fillStyle=label.color;ctx.shadowColor='#0b161d';ctx.shadowBlur=4;ctx.fillText(label.text,p.x,p.y);}
  ctx.shadowBlur=0;
  if(this.spinning){const elapsed=this.lastTime?Math.min(time-this.lastTime,60):16;this.yaw+=elapsed*.00014;this.request();}this.lastTime=time;
 }
 pick(x,y){
  for(let i=this.projected.length-1;i>=0;i--){const s=this.projected[i];if(!s.id||s.type==='plane')continue;const distance=s.type==='sphere'?Math.hypot(x-s.p.x,y-s.p.y):segmentDistance({x,y},s.a,s.b);if(distance<Math.max(9,s.r+4))return s.id;}
  return null;
 }
 select(id){this.selected=id;this.request();}
 rotate(dx,dy){this.yaw+=dx*.009;this.pitch=clamp(this.pitch+dy*.009,-1.35,1.35);this.request();}
 changeZoom(multiplier){this.zoom=clamp(this.zoom*multiplier,.6,3.5);this.request();return this.zoom;}
 setView(view){if(view==='side'){this.yaw=Math.PI/2;this.pitch=0;}else if(view==='top'){this.yaw=0;this.pitch=-1.1;}else{this.yaw=this.fitYaw;this.pitch=this.fitPitch;this.zoom=1;}this.request();}
 spin(enabled){this.spinning=enabled;this.lastTime=0;this.request();}
 bind(){
  const c=this.canvas;
  c.addEventListener('pointerdown',e=>{if(e.button!==0)return;c.setPointerCapture(e.pointerId);this.points.set(e.pointerId,{x:e.clientX,y:e.clientY});this.down={x:e.clientX,y:e.clientY,moved:false};c.classList.add('dragging');});
  c.addEventListener('pointermove',e=>{
   if(this.points.has(e.pointerId)){
    const old=this.points.get(e.pointerId);if(this.points.size===2){const other=[...this.points.entries()].find(([id])=>id!==e.pointerId)[1],prev=Math.hypot(old.x-other.x,old.y-other.y),next=Math.hypot(e.clientX-other.x,e.clientY-other.y);if(prev>10)this.changeZoom(next/prev);this.down.moved=true;}
    else{this.rotate(e.clientX-old.x,e.clientY-old.y);if(Math.hypot(e.clientX-this.down.x,e.clientY-this.down.y)>5)this.down.moved=true;}this.points.set(e.pointerId,{x:e.clientX,y:e.clientY});
   }else{const r=c.getBoundingClientRect(),id=this.pick(e.clientX-r.left,e.clientY-r.top);c.style.cursor=id?'pointer':'grab';c.title=this.scene.targets.find(t=>t.id===id)?.label||'Arraste para girar o modelo 3D';}
  });
  const up=e=>{if(!this.points.has(e.pointerId))return;const tap=!this.down?.moved;this.points.delete(e.pointerId);if(!this.points.size)c.classList.remove('dragging');if(tap&&e.type==='pointerup'){const r=c.getBoundingClientRect(),id=this.pick(e.clientX-r.left,e.clientY-r.top);if(id)this.onSelect(id);}};
  c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
  c.addEventListener('wheel',e=>{e.preventDefault();this.changeZoom(Math.exp(-e.deltaY*.0015));},{passive:false});
  c.addEventListener('keydown',e=>{const actions={ArrowLeft:()=>this.rotate(-8,0),ArrowRight:()=>this.rotate(8,0),ArrowUp:()=>this.rotate(0,-8),ArrowDown:()=>this.rotate(0,8),'+':()=>this.changeZoom(1.15),'=':()=>this.changeZoom(1.15),'-':()=>this.changeZoom(1/1.15),'0':()=>this.setView('front')};if(actions[e.key]){e.preventDefault();actions[e.key]();}});
 }
}
