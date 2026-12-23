import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/examples/jsm/loaders/DRACOLoader.js';
import {computeBoundsTree,acceleratedRaycast} from 'three-mesh-bvh';
import {AnatomicalLandmarkLayer} from './anatomical-landmarks.js';
import {cardsForTooth} from './dental-tissues.js';
import {tissueOf,tissueMaterial,cloneTissue,addFibreAxis,lightStudio,TISSUES,HIGHLIGHT} from './tissues.js';

const $ = id => document.getElementById(id);
const canvas = $('dentalCanvas');
const dataElement = $('dentalData');
if (!canvas || !dataElement) throw Error('Elementos do Atlas Odontológico ausentes.');
const DATA = JSON.parse(dataElement.textContent);
const PARTS = DATA.parts;
const byId = new Map(PARTS.map(p=>[p.id,p]));
const byFDI = new Map(PARTS.filter(p=>p.fdi).map(p=>[p.fdi,p]));
// Terceiros molares sem malha não devem ser representados por geometria inventada.
const THIRD_MOLARS = new Map([[18,'Terceiro molar superior direito'],[28,'Terceiro molar superior esquerdo'],[38,'Terceiro molar inferior esquerdo'],[48,'Terceiro molar inferior direito']]);
const categories = [
 ['face','Face e regiões externas','#cba486'],
 ['teeth','Dentes permanentes','#f2e4c8'],
 ['bones','Ossos da face e crânio','#dad3c2'],
 ['atm','Articulação temporomandibular','#75c6c8'],
 ['muscles','Músculos craniofaciais','#d98e85'],
 ['nerves','Nervos cranianos e odontológicos','#e7ca7d'],
 ['vessels','Artérias e veias','#cf7891'],
 ['glands','Glândulas e língua','#b8a4d3']
];
const categoryByKey = new Map(categories.map(([key,label,color])=>[key,{label,color}]));
const esc = s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const selectedCategories = new Set(['face','teeth']);
const hidden = new Set();
let selection = null;
let unavailableFDI = null;
let selectionAnchor = null;
let isolated = null;
let toothCardSelection = null;
let toothCardClosed = false;
let toothGuideElements = [];
let search = '';
let listCategory = 'all';
let listLimit = 55;
let globalOpacity = 1;
let faceOpacity = .95;
let selectionTicket = 0;
let isPointerMove = false;
let lastStatus = '';
let controls;
let camera;
let renderer;
let scene;
let landmarkLayer=null;
let frameId;
let initialViewBox = new THREE.Box3(new THREE.Vector3(-.13,1.38,-.18),new THREE.Vector3(.13,1.8,.14));
const sources = new Map();
const loadPromises = new Map();
const meshes = [];
const meshesById = new Map();
const ray = new THREE.Raycaster();
ray.firstHitOnly = true;
THREE.Mesh.prototype.raycast = acceleratedRaycast;
THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;

function status(message,error=false){
 lastStatus=message;
 const el=$('dentalStatus');
 if(el){el.textContent=message;el.classList.toggle('error',error);el.hidden=!message;}
}
function safePartFact(p){
 const f = p.fact||{};
 const list=[
  ['Função',f.function],['Localização',f.location],['Relações anatômicas',f.relations],
  ['Origem',f.origin||f.neuralOrigin],['Inserção',f.insertion],
  ['Trajeto',f.course],['Inervação',f.innervation],['Vascularização',f.bloodSupply],
  ['Território',f.territory],['Componentes',f.components],
  ['Drenagem',f.drainage],['Fixações',f.attachments]
 ];
 return list.filter(([,v])=>typeof v==='string'&&v.trim()&&v.length<2400);
}
function inspector(){
 const target=$('dentalInfo');
 if(!target)return;
 if(!selection){
  if(THIRD_MOLARS.has(unavailableFDI)){
   const name=THIRD_MOLARS.get(unavailableFDI);
   target.innerHTML='<div class="eyebrow">Odontograma FDI · Ficha teórica</div>'+
    '<h3>'+esc(name)+'</h3><p><strong>Dente '+unavailableFDI+'</strong> · Terceiro molar permanente (siso).</p>'+
    '<p>Os terceiros molares apresentam grande variabilidade de coroas, raízes, canais e posição de erupção, podendo estar ausentes ou inclusos.</p>'+
    '<p class="dental-no-model"><strong>Sem malha 3D nesta base:</strong> a ficha está disponível para estudo. Não foi colocado um modelo genérico no lugar de um dente real.</p>';
  }else{
   target.innerHTML='<h3>Selecione uma estrutura</h3><p class="muted">Clique diretamente na cabeça 3D ou em uma estrutura da lista. É possível isolar, ocultar, alterar a transparência e explorar nervos, músculos e dentes.</p><p class="muted">Modelos macroscópicos reais de Z-Anatomy / BodyParts3D. Não são tomografias de pacientes.</p>';
  }
  return;
 }
 const p=byId.get(selection);
 if(!p)return;
 const factRows=safePartFact(p);
 target.innerHTML='<div class="eyebrow">Ficha anatômica · '+esc(categoryByKey.get(p.category)?.label||'')+'</div>'+
 '<h3>'+esc(p.name)+'</h3>'+(p.latin?'<p class="muted"><strong>Nome científico (latim):</strong> '+esc(p.latin)+'</p>':'')+
 (p.fdi?'<p><strong>Numeração FDI:</strong> '+p.fdi+'</p>':'')+
 '<div class="dental-actions"><button id="dentalIsolate" type="button">'+(isolated?'Sair do isolamento':'Isolar')+'</button>'+
 '<button id="dentalHide" type="button">'+(hidden.has(p.id)?'Mostrar':'Ocultar')+'</button>'+
 '<button id="dentalFocus" type="button">Aproximar</button></div>'+ 
 (p.category==='teeth'?'<button id="dentalCardToggle" type="button" class="dental-card-toggle">'+(isolated===p.id?(toothCardClosed?'Mostrar fichas flutuantes':'Ocultar fichas flutuantes'):'Isolar e abrir 7 fichas flutuantes')+'</button>':'')+
 (factRows.length?factRows.map(([k,v])=>'<div class="dental-fact"><strong>'+esc(k)+'</strong><p>'+esc(v)+'</p></div>').join(''):'<p class="muted">Sem ficha individual revisada nesta estrutura. Consulte as referências para aprofundamento.</p>')+
 '<p class="muted dental-source">Geometria: Z-Anatomy / BodyParts3D. Descrições didáticas; sem revisão odontológica independente.</p>';
 $('dentalIsolate').onclick=()=>{const entering=isolated!==p.id;isolated=entering?p.id:null;toothCardClosed=false;hidden.delete(p.id);applyVisibility();inspector();updateList();if(entering&&p.category==='teeth')focus(p.id);};
 if(p.category==='teeth')$('dentalCardToggle').onclick=()=>{if(isolated!==p.id){isolated=p.id;toothCardClosed=false;hidden.delete(p.id);applyVisibility();focus(p.id);}else{toothCardClosed=!toothCardClosed;syncToothCards();}inspector();};
 $('dentalHide').onclick=()=>{if(hidden.has(p.id))hidden.delete(p.id);else hidden.add(p.id);if(isolated===p.id)isolated=null;applyVisibility();inspector();updateList();};
 $('dentalFocus').onclick=()=>focus(p.id);
}
function renderCategories(){
 const target=$('dentalCategoryChecks');
 target.replaceChildren();
 for (const [key,name,color] of categories){
  const row=document.createElement('label');row.className='dental-category';
  const check=document.createElement('input');check.type='checkbox';check.checked=selectedCategories.has(key);check.dataset.category=key;
  check.addEventListener('change',async()=>{
   if(check.checked)selectedCategories.add(key);else selectedCategories.delete(key);
   isolated=null;applyVisibility();try{await ensureVisibleSources();}catch(e){status('Uma camada não pôde ser carregada: '+e.message,true);}
   applyVisibility();renderCategories();updateList();inspector();
  });
  const dot=document.createElement('span');dot.className='dental-dot';dot.style.background=color;
  const label=document.createElement('span');label.textContent=name;
  const count=document.createElement('small');count.textContent=PARTS.filter(p=>p.category===key).length;
  row.append(check,dot,label,count);target.append(row);
 }
}
function updateList(){
 const el=$('dentalStructureList');
 if(!el)return;
 const filtered=PARTS.filter(p=>(listCategory==='all'||listCategory===p.category)&&
  (!search||norm(p.name+' '+p.id+' '+(p.fdi||'')).includes(search)));
 const count=$('dentalResultCount');if(count)count.textContent=filtered.length+' estruturas encontradas';
 el.replaceChildren();
 for(const p of filtered.slice(0,listLimit)){
  const b=document.createElement('button');b.type='button';b.className='dental-structure'+(selection===p.id?' selected':'')+(hidden.has(p.id)?' hidden-part':'');
  const title=document.createElement('span');title.textContent=p.name;
  const meta=document.createElement('small');meta.textContent=(p.fdi?'FDI '+p.fdi+' · ':'')+categoryByKey.get(p.category).label+(hidden.has(p.id)?' · Oculta':'');
  b.append(title,meta);b.onclick=()=>selectPart(p.id,true);el.append(b);
 }
 const more=$('dentalMore');more.hidden=filtered.length<=listLimit;
}
function sourceFor(p){return p.sourceSystem;}
const draco=new DRACOLoader();draco.setWorkerLimit(2);
draco.setDecoderPath(new URL('draco/',document.baseURI).href);
const loader=new GLTFLoader();loader.setDRACOLoader(draco);
const refined=new WeakMap();
function dentalTissue(material,p){
 const key=tissueOf(material,p.sourceSystem,p.id+' '+p.base);
 let variants=refined.get(material);if(!variants)refined.set(material,variants=new Map());
 if(!variants.has(key))variants.set(key,tissueMaterial(material,key));
 return variants.get(key);
}
async function loadSource(name){
 if(sources.has(name))return sources.get(name);
 if(loadPromises.has(name))return loadPromises.get(name);
 const task=(async()=>{
  status('Carregando malha anatômica real: '+name+'…');
  let timeout;
  try{
   const model=await Promise.race([
    loader.loadAsync(new URL('models/'+name+'.glb',document.baseURI).href),
    new Promise((_,reject)=>{timeout=setTimeout(()=>reject(new Error('Tempo de carregamento excedido para '+name)),55000);})
   ]);
   const root=model.scene;
   root.updateMatrixWorld(true);
   const known = new WeakMap();
   root.traverse(node=>{
    const id=node.userData?.za_name||node.userData?.name||node.name;
    if(byId.has(id))known.set(node,id);
   });
   let matches=0;
   root.traverse(node=>{
    if(!node.isMesh)return;
    let parent=node;
    let id=null;
    while(parent&&!id){id=known.get(parent)||null;parent=parent.parent;}
    if(!id){node.visible=false;return;}
    node.userData.dentalId=id;
    const p=byId.get(id);
    if(!p)return;
    const materials=(Array.isArray(node.material)?node.material:[node.material]).map(m=>dentalTissue(m,p));
    if(materials.some(m=>TISSUES[m.userData.tissue]?.fibre))addFibreAxis(node.geometry);
    node.userData.dentalBaseMaterials=materials;
    node.material=Array.isArray(node.material)?materials.map(cloneTissue):cloneTissue(materials[0]);
    node.userData.dentalMaterials=Array.isArray(node.material)?node.material:[node.material];
    if(node.geometry&&!node.geometry.boundsTree&&node.geometry.getAttribute('position'))node.geometry.computeBoundsTree({maxLeafSize:16});
    meshes.push(node);
    if(!meshesById.has(id))meshesById.set(id,[]);
    meshesById.get(id).push(node);
    matches++;
   });
   scene.add(root);sources.set(name,root);
   status('');
   return root;
  }finally{clearTimeout(timeout);}
 })().catch(e=>{console.error(e);status('Falha em '+name+': '+e.message,true);throw e;}).finally(()=>loadPromises.delete(name));
 loadPromises.set(name,task);return task;
}
async function ensureVisibleSources(){
 const needed = new Set(PARTS.filter(p=>selectedCategories.has(p.category)).map(sourceFor));
 // Load progressively: always render whenever a mesh finishes loading.
 const results=await Promise.allSettled([...needed].map(async name=>{await loadSource(name);applyVisibility();}));
 const err=results.find(r=>r.status==='rejected');
 if(err)throw err.reason;
}
function materialVisibility(mesh,p,opacity,highlight){
 const copy=mesh.userData.dentalMaterials;
 const original=mesh.userData.dentalBaseMaterials;
 for(let k=0;k<copy.length;k++){
  const m=copy[k],src=original[k];
  const o=opacity*(src.opacity??1);
  m.opacity=o;m.transparent=o<.995||src.transparent;
  m.depthWrite=o>.75;
  if(m.isMeshPhysicalMaterial){const veil=!highlight&&o<.9;m.clearcoat=veil?0:src.clearcoat;m.specularIntensity=veil?.1:1;}
  if(m.color&&src.color)m.color.copy(src.color);
  if(m.emissive){if(highlight){m.emissive.setHex(HIGHLIGHT);m.emissiveIntensity=.55;}else if(src.emissive){m.emissive.copy(src.emissive);m.emissiveIntensity=src.emissiveIntensity??1;}}
  if(p.category==='face'&&m.color)m.color.lerp(new THREE.Color('#cda583'),.2);
 }
}
function applyVisibility(){
 for(const mesh of meshes){
  const id=mesh.userData.dentalId,p=byId.get(id);
  const enabled = isolated?isolated===id:selectedCategories.has(p.category);
  mesh.visible=enabled&&!hidden.has(id);
  let opacity = globalOpacity*(p.category==='face'?faceOpacity:1);
  const highlight=selection===id;
  if(highlight)opacity=Math.max(opacity,.65);
  materialVisibility(mesh,p,opacity,highlight);
 }
 updateList();
 updateCallout();
 syncToothCards();
}
// Nome flutuante posicionado sobre a peça 3D, acompanhando câmera e zoom.
function clearCallout(){
 selectionAnchor=null;
 const el=$('dentalCallout');if(el)el.hidden=true;
}
function showCallout(p){
 const box=bboxFor([p.id]);
 if(box.isEmpty()){clearCallout();return;}
 selectionAnchor=box.getCenter(new THREE.Vector3());
 selectionAnchor.y=box.max.y;
 $('dentalCalloutName').textContent=p.name;
 $('dentalCalloutDetail').textContent=p.fdi?'FDI '+p.fdi:categoryByKey.get(p.category)?.label||'Anatomia';
 $('dentalCallout').hidden=false;
 updateCallout();
}
function updateCallout(){
 const el=$('dentalCallout');
 if(!el||!selectionAnchor||!selection||!camera){if(el)el.hidden=true;return;}
 if(!(meshesById.get(selection)||[]).some(mesh=>mesh.visible)){el.hidden=true;return;}
 const point=selectionAnchor.clone().project(camera);
 if(point.z<-1||point.z>1||Math.abs(point.x)>1.06||Math.abs(point.y)>1.06){el.hidden=true;return;}
 const r=canvas.getBoundingClientRect(),stage=$('dentalStage').getBoundingClientRect();
 if(!r.width||!r.height){el.hidden=true;return;}
 const x=r.left-stage.left+(point.x+1)*r.width/2;
 const y=r.top-stage.top+(1-point.y)*r.height/2;
 el.hidden=false;
 el.style.left=THREE.MathUtils.clamp(x,Math.min(85,stage.width/2),Math.max(stage.width-85,stage.width/2))+'px';
 el.style.top=THREE.MathUtils.clamp(y,Math.min(105,stage.height/2),Math.max(stage.height-40,stage.height/2))+'px';
}

/* Fichas flutuantes somente quando um dente com malha real for isolado.
 * Linhas e pontos são REFERÊNCIAS APROXIMADAS do volume da malha,
 * não indicam segmentação de polpa, dentina, esmalte ou cemento.
 */
function toothCardsVisible(){
 const p=byId.get(selection);
 return !!p&&p.category==='teeth'&&isolated===selection&&!hidden.has(selection)&&
 (meshesById.get(selection)||[]).some(m=>m.visible);
}
function buildToothCards(p){
 const left=$('dentalToothColumnLeft'),right=$('dentalToothColumnRight'),svg=$('dentalToothGuides');
 left.replaceChildren();right.replaceChildren();svg.replaceChildren();
 toothGuideElements=[];
 $('dentalToothCardHeading').textContent=p.name+' · FDI '+p.fdi;
 for(const card of cardsForTooth(p)){
  const details=document.createElement('details');
  details.className='tooth-float-card';details.dataset.tissue=card.id;
  details.style.setProperty('--tooth-card-color',card.color);
  const summary=document.createElement('summary');
  const title=document.createElement('strong');title.textContent=card.title;
  const type=document.createElement('small');type.className='tooth-float-type';type.textContent=card.type;
  const role=document.createElement('span');role.className='tooth-float-role';role.textContent='Função: '+card.role;
  summary.append(title,type,role);details.append(summary);
  const body=document.createElement('div');body.className='tooth-float-expanded';
  for(const [key,text] of [['Localização',card.location],['Características',card.detail],['Observação',card.note]]){
   const item=document.createElement('p'),heading=document.createElement('strong');
   heading.textContent=key+': ';item.append(heading,document.createTextNode(text));body.append(item);
  }
  details.append(body);
  details.addEventListener('toggle',()=>requestAnimationFrame(updateToothGuides));
  (card.side==='left'?left:right).append(details);
  const line=document.createElementNS('http://www.w3.org/2000/svg','path');
  line.setAttribute('fill','none');line.setAttribute('stroke',card.color);line.setAttribute('stroke-width','1.3');
  line.setAttribute('stroke-dasharray','4 4');line.setAttribute('stroke-opacity','.72');
  const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
  dot.setAttribute('r','3');dot.setAttribute('fill',card.color);
  svg.append(line,dot);
  toothGuideElements.push({card,details,line,dot});
 }
}
function syncToothCards(){
 const layer=$('dentalToothCards');
 if(!layer)return;
 if(!toothCardsVisible()){
  layer.hidden=true;toothCardSelection=null;return;
 }
 if(toothCardSelection!==selection){
  buildToothCards(byId.get(selection));
  toothCardSelection=selection;
 }
 layer.hidden=toothCardClosed;
 if(!layer.hidden)updateToothGuides();
}
function dismissToothCards(){
 toothCardClosed=true;syncToothCards();inspector();
}
function toothGuidePoint(box,card,upper,side){
 // Normalized bounding-box proportions are approximate illustration anchors.
 const size=box.getSize(new THREE.Vector3());
 const t=card.anchor==='crown'?(upper?.18:.82):
         card.anchor==='neck'?(upper?.44:.56):
         card.anchor==='root'?(upper?.79:.21):.5;
 const y=box.min.y+size.y*t;
 const x=box.getCenter(new THREE.Vector3()).x+(side==='left'?-1:1)*size.x*.18;
 return new THREE.Vector3(x,y,box.max.z+Math.max(size.z*.04,.0001));
}
function updateToothGuides(){
 const layer=$('dentalToothCards');
 if(!layer||layer.hidden||!toothCardsVisible()||!camera)return;
 const c=canvas.getBoundingClientRect(),stage=$('dentalStage').getBoundingClientRect();
 const box=bboxFor([selection]);
 if(!c.width||!c.height||box.isEmpty())return;
 layer.style.top=(c.top-stage.top)+'px';
 layer.style.height=c.height+'px';
 const svg=$('dentalToothGuides');
 svg.setAttribute('viewBox','0 0 '+c.width+' '+c.height);
 const upper=byId.get(selection).base.startsWith('Upper ');
 const mobile=window.matchMedia('(max-width:900px)').matches;
 for(const {card,details,line,dot} of toothGuideElements){
  if(mobile){line.style.display='none';dot.style.display='none';continue;}
  const v=toothGuidePoint(box,card,upper,card.side).project(camera);
  if(v.z<-1||v.z>1||Math.abs(v.x)>1.15||Math.abs(v.y)>1.15){
   line.style.display='none';dot.style.display='none';continue;
  }
  const r=details.getBoundingClientRect();
  const startX=card.side==='left'?r.right-c.left:r.left-c.left;
  const startY=r.top-c.top+r.height/2;
  const endX=(v.x+1)*c.width/2,endY=(1-v.y)*c.height/2;
  const bendX=(startX+endX)/2;
  line.style.display='';dot.style.display='';
  line.setAttribute('d', 'M '+startX+' '+startY+' C '+bendX+' '+startY+' '+bendX+' '+endY+' '+endX+' '+endY);
  dot.setAttribute('cx',String(endX));dot.setAttribute('cy',String(endY));
 }
}

function bboxFor(ids){
 const box=new THREE.Box3();
 for(const id of ids){
  for(const mesh of meshesById.get(id)||[]){
   mesh.updateWorldMatrix(true,false);
   if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();
   box.union(mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld));
  }
 }
 return box;
}
function headBox(){
 const base=PARTS.filter(p=>['bones','teeth','face'].includes(p.category));
 let box=bboxFor(base.map(x=>x.id));
 return box.isEmpty()?initialViewBox:box;
}
function fitBox(box,dir=new THREE.Vector3(0,0,1)){
 if(!camera||box.isEmpty())return;
 const size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3());
 const maxSize=Math.max(size.y,size.x/Math.max(camera.aspect,.35),size.z,.02);
 const distance=Math.max(.08,maxSize/(2*Math.tan(THREE.MathUtils.degToRad(camera.fov)/2))*1.5);
 const position=center.clone().addScaledVector(dir.normalize(),distance);
 controls.target.copy(center);camera.position.copy(position);
 controls.minDistance=.008;controls.maxDistance=8;
 camera.near=Math.max(.0001,distance/800);camera.far=50;camera.updateProjectionMatrix();controls.update();
}
function focus(id){
 const box=bboxFor([id]);if(box.isEmpty())return;
 fitBox(box,camera.position.clone().sub(controls.target).normalize());
}
async function selectPart(id,move=true){
 const p=byId.get(id);
 if(!p)return;
 const ticket=++selectionTicket;
 try{await loadSource(p.sourceSystem);}catch{return;}
 if(ticket!==selectionTicket)return;
 selection=id;
 unavailableFDI=null;
 toothCardClosed=false;
 hidden.delete(id);
 isolated=null;
 selectedCategories.add(p.category);
 // Reduzir automaticamente a face superficial quando uma peça interna é escolhida.
 if(p.category!=='face'&&selectedCategories.has('face')){
  faceOpacity=.12;
  $('dentalFaceOpacity').value='12';$('dentalFaceOpacityLabel').textContent='12%';
 }
 applyVisibility();renderCategories();
 if(landmarkLayer)landmarkLayer.setPart(p.category==='bones'?p:null,meshesById.get(id)||[]);
 showCallout(p);
 status('');
 inspector();
 if(move)focus(id);
 if(p.fdi)window.dispatchEvent(new CustomEvent('dental:select',{detail:{tooth:p.fdi}}));
}
function showPreset(key){
 isolated=null;selection=null;unavailableFDI=null;hidden.clear();toothCardClosed=false;
 clearCallout();
 landmarkLayer?.setPart(null,[]);
 selectedCategories.clear();
 const presets={
  face:['face','teeth'],
  bones:['bones','teeth'],
  teeth:['teeth','bones'],
  nerves:['nerves','bones'],
  muscles:['muscles','bones'],
  atm:['atm','bones','muscles'],
  all:['face','teeth','bones','atm','muscles','nerves','vessels','glands']
 };
 for(const k of presets[key]||presets.face)selectedCategories.add(k);
 faceOpacity=key==='face'?.95:.22;
 if($('dentalFaceOpacity'))$('dentalFaceOpacity').value=String(Math.round(faceOpacity*100));
 applyVisibility();renderCategories();inspector();
 ensureVisibleSources().then(()=>{applyVisibility();fitBox(headBox());}).catch(e=>status(e.message,true));
}
function initialize(){
 try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});}catch(e){status('WebGL indisponível. Habilite aceleração gráfica do navegador.',true);return false;}
 scene=new THREE.Scene();
 landmarkLayer=new AnatomicalLandmarkLayer($('dentalStage'),()=>{});
 camera=new THREE.PerspectiveCamera(39,1,.0001,50);camera.position.set(0,1.62,.65);
 controls=new OrbitControls(camera,canvas);controls.target.set(0,1.62,0);controls.enableDamping=true;controls.dampingFactor=.08;
 controls.minDistance=.008;controls.maxDistance=8;controls.enablePan=true;controls.touches={ONE:THREE.TOUCH.ROTATE,TWO:THREE.TOUCH.DOLLY_PAN};
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 lightStudio(renderer,scene);
 const resize=()=>{
  const w=canvas.clientWidth,h=canvas.clientHeight;if(w<2||h<2)return;
  camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));renderer.setSize(w,h,false);
 };
 new ResizeObserver(resize).observe(canvas);resize();
 let x=0,y=0;
 canvas.addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY;isPointerMove=false;});
 canvas.addEventListener('pointermove',e=>{if(Math.abs(e.clientX-x)+Math.abs(e.clientY-y)>5)isPointerMove=true;});
 canvas.addEventListener('pointerup',e=>{
  if(isPointerMove)return;
  const rect=canvas.getBoundingClientRect(),vec=new THREE.Vector2((e.clientX-rect.left)*2/rect.width-1,-(e.clientY-rect.top)*2/rect.height+1);
  ray.setFromCamera(vec,camera);
  const found=ray.intersectObjects(meshes.filter(m=>m.visible),false).find(h=>h.object.userData.dentalId);
  if(found)selectPart(found.object.userData.dentalId,false);
 });
 let renderCounter=0;
 function tick(){frameId=requestAnimationFrame(tick);controls.update();renderer.render(scene,camera);updateCallout();if(++renderCounter%3===0){landmarkLayer?.update(camera);updateToothGuides();}}
 tick();
 renderCategories();updateList();inspector();
 $('dentalSearch').addEventListener('input',e=>{search=norm(e.target.value.trim());listLimit=55;updateList();});
 $('dentalFilter').addEventListener('change',e=>{listCategory=e.target.value;listLimit=55;updateList();});
 $('dentalMore').addEventListener('click',()=>{listLimit+=75;updateList();});
 $('dentalRestore').addEventListener('click',()=>showPreset('face'));
 $('dentalUnhide').addEventListener('click',()=>{hidden.clear();isolated=null;applyVisibility();inspector();});
 $('dentalOpacity').addEventListener('input',e=>{globalOpacity=Number(e.target.value)/100;$('dentalOpacityLabel').textContent=e.target.value+'%';applyVisibility();});
 $('dentalFaceOpacity').addEventListener('input',e=>{faceOpacity=Number(e.target.value)/100;$('dentalFaceOpacityLabel').textContent=e.target.value+'%';applyVisibility();});
 document.querySelectorAll('[data-dental-preset]').forEach(btn=>btn.addEventListener('click',()=>showPreset(btn.dataset.dentalPreset)));
 document.querySelectorAll('[data-dental-view]').forEach(btn=>btn.addEventListener('click',()=>{
  const dirs={front:[0,0,1],back:[0,0,-1],left:[1,0,0],right:[-1,0,0],top:[0,1,.01]};
  fitBox(headBox(),new THREE.Vector3(...dirs[btn.dataset.dentalView]));
 }));
 $('dentalLandmarks').addEventListener('click',()=>{const enabled=!landmarkLayer.enabled;landmarkLayer.setEnabled(enabled);$('dentalLandmarks').setAttribute('aria-pressed',String(enabled));});
 $('dentalCalloutClose').addEventListener('click',clearCallout);
 $('dentalToothCardsClose').addEventListener('click',dismissToothCards);
 $('dentalFullscreen').addEventListener('click',async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await $('dentalStage').requestFullscreen();}catch(e){status('Tela cheia indisponível no navegador.',true);}
 });
 window.addEventListener('dental:focus',e=>{
  const fdi=Number(e.detail?.tooth);
  const p=byFDI.get(fdi);
  if(p){selectPart(p.id,true);return;}
  if(THIRD_MOLARS.has(fdi)){
   selectionTicket++;
   selection=null;isolated=null;unavailableFDI=fdi;toothCardClosed=false;
   clearCallout();landmarkLayer?.setPart(null,[]);
   applyVisibility();inspector();status('');
  }
 });
 window.addEventListener('pagehide',()=>{cancelAnimationFrame(frameId);draco.dispose();renderer.dispose();},{once:true});
 return true;
}
if(initialize()){
 status('Preparando cabeça e dentição anatômica…');
 ensureVisibleSources().then(()=>{applyVisibility();fitBox(headBox());status('');}).catch(e=>status('Não foi possível carregar todos os modelos: '+e.message,true));
}
