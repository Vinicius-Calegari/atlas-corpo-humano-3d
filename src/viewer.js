import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/examples/jsm/loaders/DRACOLoader.js';
import {computeBoundsTree,acceleratedRaycast} from 'three-mesh-bvh';
import {createAnatomySearch} from './anatomy-search.js';
import {createSearchSuggestions} from './search-suggestions.js';
import {AnatomicalLandmarkLayer,landmarkViewDirection} from './anatomical-landmarks.js';
import {tissueOf,tissueMaterial,cloneTissue,addFibreAxis,lightStudio,groundShadow,HIGHLIGHT,TISSUES} from './tissues.js';
import {createRefiner} from './refine.js';

window.__atlasBootStarted=true;clearTimeout(window.__atlasStartupTimer);
const A=JSON.parse(document.getElementById('payload').textContent);
const female=A.sex==='female';
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const C={skeletal:['Esquelético','#e7dec7'],muscular:['Muscular','#ce776b'],joints:['Articular','#82c5c0'],cardiovascular:['Cardiovascular','#d86d73'],lymphatic:['Linfático / imune','#98b982'],nervous:['Nervoso','#e2c97f'],sensory:['Órgãos dos sentidos','#96b4de'],digestive:['Digestório','#bf9174'],respiratory:['Respiratório','#a6b7d0'],urinary:['Urinário','#c2999e'],endocrine:['Endócrino','#bb97c5'],reproductive:['Reprodutor masculino','#c99cab'],integumentary:['Tegumentar / regiões','#d5aa89']};
const byId=new Map(A.parts.map(p=>[p.id,p]));
if(female){C.reproductive[0]='Reprodutor feminino';C.integumentary[0]='Superfície corporal / mamas';for(const sys of Object.keys(C))if(!A.counts.systems[sys])delete C[sys];document.querySelector('header p').textContent='Português • corpo feminino NIH HRA • órgãos e vistas de detalhe';$('sample').textContent='Explorar o útero';}
const searchParts=createAnatomySearch(A.parts);
let active=new Set(female?['integumentary']:['muscular']), selected=null, isolated=null, hidden=new Set(), selectedOpacity=1, ghost=false;
let atlasSpace='body',bodyOpacity=1;
const spaceOf=p=>p.atlasSpace||'body';
function setSpace(space){atlasSpace=space;if(female){$('detailNote').hidden=space==='body';$('bodyOpacity').disabled=space!=='body';}}
function setBodyOpacity(value){bodyOpacity=value;if(female){$('bodyOpacity').value=Math.round(value*100);$('bodyOpacityValue').textContent=Math.round(value*100)+'%';}}
let limit=45, selectionTicket=0, animation=null, ready=false;
const structures=new Map(), roots=new Map(), pending=new Map(), meshes=[];
const refinedMaterials=new WeakMap();
function refineMaterial(material,system,name){
 const key=tissueOf(material,system,name);
 let variants=refinedMaterials.get(material);if(!variants)refinedMaterials.set(material,variants=new Map());
 if(!variants.has(key))variants.set(key,tissueMaterial(material,key));
 return variants.get(key);
}
let scene,camera,renderer,controls,needRender=true,settle=0,refiner=null,floor=null,restTimer=0;
const landmarkLayer=new AnatomicalLandmarkLayer($('viewport'),anchor=>{
 const chooser=$('landmarkChooser');if(chooser)chooser.value=anchor?.id||'';
 if(anchor)$('callout').hidden=true;
 invalidate();
});
const ray=new THREE.Raycaster();ray.firstHitOnly=true;
let wholeBox=new THREE.Box3(new THREE.Vector3(-.48,0,-.18),new THREE.Vector3(.48,1.76,.22));
const contexts={
 skeletal:'O sistema esquelético oferece sustentação, proteção e alavancas para o movimento, além de armazenar minerais e abrigar medula óssea.',
 muscular:'O sistema muscular participa do movimento, da postura e da produção de calor. Este conjunto também contém fáscias, tendões e bolsas sinoviais.',
 joints:'O sistema articular conecta componentes do esqueleto. Ligamentos, cápsulas e outras estruturas ajudam a orientar e limitar movimentos.',
 cardiovascular:'O sistema cardiovascular transporta sangue, gases, nutrientes e produtos do metabolismo entre coração e tecidos.',
 lymphatic:'O sistema linfático drena líquido intersticial e participa da vigilância e das respostas imunológicas.',
 nervous:'O sistema nervoso recebe, processa e transmite informações; integra percepção, movimento e controle das funções corporais.',
 sensory:'Os órgãos dos sentidos captam e transformam estímulos em informações utilizadas pelo sistema nervoso.',
 digestive:'O sistema digestório participa da ingestão, digestão, absorção de nutrientes e eliminação de resíduos.',
 respiratory:'O sistema respiratório conduz o ar e realiza trocas gasosas. A hematose ocorre principalmente nas unidades alveolares, que não estão individualizadas neste modelo.',
 urinary:'O sistema urinário participa da formação, do transporte, do armazenamento e da eliminação da urina.',
 endocrine:'O sistema endócrino produz e libera hormônios que regulam funções corporais.',
 reproductive:'O modelo mostra estruturas do sistema reprodutor masculino, relacionadas à produção, maturação e transporte de espermatozoides e à composição do sêmen.',
 integumentary:'Esta camada mostra a superfície e regiões externas. A pele contribui para barreira protetora, sensibilidade e termorregulação; suas camadas microscópicas não foram individualizadas.'
};
function factsFor(p){
 const f=p.factKey&&A.facts[p.factKey];if(f)return {...f,specific:true};
 const b=p.base;
 if(p.system==='skeletal'){
  let text=null;
  if(/rib$/.test(b))text='Esta costela integra a caixa torácica, ajuda a proteger órgãos e participa da mecânica respiratória.';
  else if(/Costal cartilage/.test(b))text='Esta cartilagem contribui para a conexão anterior das costelas e para a elasticidade da parede torácica.';
  else if(/phalanx/.test(b))text='Esta falange oferece sustentação e alavanca para os movimentos do dedo, com participação de tendões e articulações.';
  else if(/metacarpal/.test(b))text='Este metacarpal forma parte da palma da mão e participa da sustentação e dos movimentos do dedo correspondente.';
  else if(/metatarsal/.test(b))text='Este metatarsal participa dos arcos, da distribuição de carga e da propulsão do pé.';
  else if(/vertebra/.test(b))text='Esta vértebra participa da sustentação da coluna, da proteção do conteúdo do canal vertebral e dos movimentos entre segmentos.';
  else if(/cuneiform/.test(b))text='Este cuneiforme participa dos arcos e da transmissão de carga na parte anterior do tarso.';
  else if(/tooth|canine|premolar|incisor/.test(b))text='Este dente participa do corte ou da trituração do alimento, conforme seu formato e posição.';
  if(text)return {function:text,specific:false,status:'Explicação da família anatômica; sem ficha individual completa'};
 }
 if(/bursa/i.test(b))return {function:'Bolsas sinoviais reduzem atrito entre tecidos em regiões de deslizamento. A relação exata desta bolsa com estruturas vizinhas não foi detalhada nesta ficha.',specific:false,status:'Contexto geral: bolsa sinovial'};
 if(/fascia/i.test(b))return {function:'Fáscias são lâminas de tecido conjuntivo que envolvem, conectam ou separam estruturas; podem transmitir forças. Não há descrição individual completa desta fáscia.',specific:false,status:'Contexto geral: fáscia'};
 if(/ligament/i.test(b))return {function:'Ligamentos são faixas de tecido conjuntivo que conectam e sustentam estruturas. As fixações e a função específica desta peça não foram cadastradas.',specific:false,status:'Contexto geral: ligamento'};
 if(/tendon|aponeurosis/i.test(b))return {function:'Tendões e aponeuroses transmitem força muscular às estruturas de fixação. As fixações particulares desta peça não foram detalhadas.',specific:false,status:'Contexto geral: tendão ou aponeurose'};
 if(/artery|arteries/i.test(b))return {function:'Artérias conduzem sangue para fora do coração, em direção a seus territórios. O território e as relações deste vaso não foram individualizados nesta ficha.',specific:false,status:'Contexto geral: artéria'};
 if(/vein|veins/i.test(b))return {function:'Veias conduzem o sangue de volta ao coração. As tributárias e o território específico desta veia não foram individualizados nesta ficha.',specific:false,status:'Contexto geral: veia'};
 if(/nerve/i.test(b))return {function:'Nervos conduzem sinais entre estruturas do sistema nervoso e seus territórios. A composição sensitiva, motora ou autonômica e o território específico desta peça ainda não foram detalhados.',specific:false,status:'Contexto geral: nervo; ficha territorial indisponível'};
 if(/node|nodes/i.test(b)&&p.system==='lymphatic')return {function:'Linfonodos filtram linfa e participam de respostas imunológicas. O território de drenagem deste grupo não foi cadastrado.',specific:false,status:'Contexto geral: linfonodo'};
 if(/lobe of .*lung/.test(b))return {function:'Este lobo contém vias e unidades respiratórias que participam da ventilação e das trocas gasosas.',specific:false,status:'Explicação por família: lobo pulmonar'};
 if(/bronchus/i.test(b))return {function:'Este brônquio conduz ar para uma região pulmonar. A geometria exibe sua posição; uma ficha segmentar completa ainda não está disponível.',specific:false,status:'Explicação por família: brônquio'};
 return {function:female&&p.system==='reproductive'?'Esta base contém estruturas do sistema reprodutor feminino.':contexts[p.system],specific:false,status:'Contexto geral do sistema; ficha individual indisponível'};
}
function setStatus(text,error=false){$('status').textContent=text;$('status').hidden=!text;$('status').classList.toggle('error',error);}
function invalidate(n=2){needRender=true;settle=Math.max(settle,n);}
function bytes(b64){const str=atob(b64),out=new Uint8Array(str.length);for(let i=0;i<str.length;i++)out[i]=str.charCodeAt(i);return out;}
const draco=new DRACOLoader();draco.setWorkerLimit(2);
draco.setDecoderPath(new URL('draco/', document.baseURI).href);
const loader=new GLTFLoader();loader.setDRACOLoader(draco);
THREE.BufferGeometry.prototype.computeBoundsTree=computeBoundsTree;
THREE.Mesh.prototype.raycast=acceleratedRaycast;
const yieldFrame=()=>new Promise(r=>setTimeout(r,0));
async function loadSource(sys){
 if(roots.has(sys))return roots.get(sys);if(pending.has(sys))return pending.get(sys);
 const task=(async()=>{
  setStatus('Carregando anatomia: '+(sys==='regional'?'superfície corporal':C[sys]?.[0]||'órgãos internos')+'…');
  let decodeTimer;let gltf;try{gltf=await Promise.race([loader.loadAsync(new URL('models/'+sys+'.glb', document.baseURI).href),new Promise((_,reject)=>{decodeTimer=setTimeout(()=>reject(new Error('O carregamento do modelo 3D excedeu o tempo limite. Verifique a conexão e recarregue a página.')),45000);})]);}finally{clearTimeout(decodeTimer);}
  const root=gltf.scene;root.updateMatrixWorld(true);const nodes=[];
  root.traverse(n=>{const id=n.userData.za_name||n.userData.name||n.name;if(byId.has(id)){n.userData.partId=id;nodes.push(n);}});
  for(const n of nodes){let par=n.parent,parentId=null;while(par){if(par.userData.partId){parentId=par.userData.partId;break;}par=par.parent;}structures.set(n.userData.partId,{node:n,parentId,children:[],meshes:[]});}
  for(const n of nodes){const e=structures.get(n.userData.partId);if(e.parentId&&structures.has(e.parentId))structures.get(e.parentId).children.push(n.userData.partId);}
  // Flatten anatomical nodes while retaining each original world transform.
  for(const n of nodes)root.attach(n);
  const own=[];root.traverse(m=>{if(!m.isMesh)return;let n=m;while(n&&!n.userData.partId)n=n.parent;const id=n?.userData.partId;if(!id)return;
   m.userData.owner=id;if(sys==='regional')m.material=new THREE.MeshStandardMaterial({color:0xc59d7d,roughness:.7,side:THREE.DoubleSide});
   const {system,base}=byId.get(id),refine=mat=>refineMaterial(mat,system,id+' '+base);m.material=Array.isArray(m.material)?m.material.map(refine):refine(m.material);
   if((Array.isArray(m.material)?m.material:[m.material]).some(mat=>TISSUES[mat.userData.tissue]?.fibre))addFibreAxis(m.geometry);
   m.userData.originalMaterial=m.material;m.frustumCulled=true;m.castShadow=true;m.receiveShadow=true;structures.get(id).meshes.push(m);own.push(m);meshes.push(m);
  });
  for(let i=0;i<own.length;i++){const m=own[i];if(m.geometry&&!m.geometry.boundsTree)m.geometry.computeBoundsTree({maxLeafSize:12});if(i%40===0)await yieldFrame();}
  scene.add(root);roots.set(sys,root);root.updateMatrixWorld(true);updateVisibility();invalidate();setStatus('');return root;
 })().catch(e=>{console.error(e);setStatus(e.message||'Não foi possível carregar este modelo 3D. Verifique a conexão e tente novamente.',true);throw e;}).finally(()=>pending.delete(sys));
 pending.set(sys,task);return task;
}
function descendants(id){const out=new Set();function walk(k){if(out.has(k))return;out.add(k);structures.get(k)?.children.forEach(walk);}walk(id);return out;}
function selectedSet(){return selected?descendants(selected):new Set();}
function updateVisibility(){
 const chosen=selectedSet();
 for(const m of meshes){const id=m.userData.owner,p=byId.get(id);let visible=isolated?isolated.has(id):active.has(p.system);visible=visible&&!hidden.has(id);
  visible=visible&&spaceOf(p)===atlasSpace;m.visible=visible;
  const isSelected=chosen.has(id);let opacity=isSelected?selectedOpacity:(ghost && selected && !isolated ? .12 : 1);
  if(female&&p.id==='VH_F_skin')opacity*=bodyOpacity;
  // Clone only modified materials; other structures share their source material.
  const modify=isSelected||opacity<1;
  m.castShadow=opacity>.5;
  if(!modify){if(m.userData.modified){const old=m.material;(Array.isArray(old)?old:[old]).forEach(x=>x.dispose());m.userData.modified=false;}m.material=m.userData.originalMaterial;}
  else{
   if(!m.userData.modified){const base=m.userData.originalMaterial;m.material=Array.isArray(base)?base.map(cloneTissue):cloneTissue(base);m.userData.modified=true;}
   (Array.isArray(m.material)?m.material:[m.material]).forEach((mat,i)=>{const base=Array.isArray(m.userData.originalMaterial)?m.userData.originalMaterial[i]:m.userData.originalMaterial;mat.opacity=opacity*(isSelected?1:base.opacity??1);mat.transparent=mat.opacity<1;mat.depthWrite=mat.opacity>.8;
     // Camada de contexto transparente: sem brilho, para não cobrir o que está por trás.
     if(mat.isMeshPhysicalMaterial){const veil=!isSelected&&opacity<1;mat.clearcoat=veil?0:base.clearcoat;mat.specularIntensity=veil?.1:1;}if(isSelected&&mat.emissive){mat.emissive.setHex(HIGHLIGHT);mat.emissiveIntensity=.42;}else if(mat.emissive){mat.emissive.copy(base.emissive);mat.emissiveIntensity=base.emissiveIntensity??1;}mat.needsUpdate=true;});
  }
 }
 if(!selected&&landmarkLayer.anchors.length)landmarkLayer.setPart(null,[]);
 invalidate();
}
function boxOf(ids){const box=new THREE.Box3();for(const id of ids)for(const m of structures.get(id)?.meshes||[]){m.updateWorldMatrix(true,false);if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();box.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));}return box;}
function fitBox(box,direction=null,animate=true){
 if(box.isEmpty())return;
 const center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3()),dir=direction?direction.clone():camera.position.clone().sub(controls.target).normalize();
 if(dir.length()<.1)dir.set(0,0,1);dir.normalize();
 const minimum=landmarkLayer.anchors.length ? .0035 : .035;
 const maxSize=Math.max(size.x/Math.max(camera.aspect,.2),size.y,size.z,minimum),distance=maxSize/(2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2)))*1.35+size.z*.3;
 const pos=center.clone().addScaledVector(dir,distance);
 camera.near=Math.max(.00005,Math.min(.01,distance/100));controls.minDistance=landmarkLayer.anchors.length?Math.min(.015,Math.max(.0015,maxSize*.03)):.015;camera.updateProjectionMatrix();
 if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){animation={start:performance.now(),from:camera.position.clone(),to:pos,targetFrom:controls.target.clone(),targetTo:center};}
 else{camera.position.copy(pos);controls.target.copy(center);controls.update();animation=null;}
 invalidate(35);
}
function full(direction=new THREE.Vector3(0,0,1)){const box=atlasSpace==='body'?wholeBox:boxOf(new Set(A.parts.filter(p=>spaceOf(p)===atlasSpace).map(p=>p.id)));fitBox(box,direction);$('orient').textContent=atlasSpace==='body'?'VISTA DO CORPO':'VISTA DE DETALHE';}
function categoryText(p){return C[p.system][0];}
function syncChecks(){for(const c of document.querySelectorAll('[data-system]'))c.checked=active.has(c.dataset.system);}
async function switchSet(list,{context=false,focusSystems=null,hideSupport=false}={}){setSpace('body');setBodyOpacity(context ? .12 : 1);active=new Set(list.filter(s=>C[s]));if(female&&context)active.add('integumentary');isolated=null;hidden.clear();if(hideSupport)for(const p of A.parts)if(A.facts[p.factKey]?.kind==='ligament'&&p.system==='reproductive')hidden.add(p.id);ghost=false;selected=null;selectedOpacity=1;const ticket=++selectionTicket;syncChecks();$('callout').hidden=true;updateVisibility();emptyInspector();const src=[...new Set(A.parts.filter(p=>spaceOf(p)==='body'&&active.has(p.system)).map(p=>p.sourceSystem))];for(const s of src){await loadSource(s);if(ticket!==selectionTicket)return;}if(focusSystems){fitBox(boxOf(new Set(A.parts.filter(p=>spaceOf(p)==='body'&&focusSystems.includes(p.system)&&!hidden.has(p.id)).map(p=>p.id))),new THREE.Vector3(0,0,1));$('orient').textContent='VISTA DO SISTEMA';}else full();renderIndex();}
function emptyInspector(){$('inspector').innerHTML='<div class="eyebrow">Ficha anatômica</div><h2 style="margin-top:12px">Toque em uma estrutura</h2><p class="infoempty">A parte selecionada será destacada e aproximada. Você também pode selecionar pelo índice.</p><div class="note">Use o botão “Só” ao lado de um sistema para examinar apenas essa camada.</div><button class="primary" id="sample">'+(female?'Explorar o útero':'Explorar um fêmur')+'</button>'; $('sample').onclick=()=>selectPart(female?'VH_F_body_of_uterus':'Femur.l');}
function field(title,value){return '<div class="field"><h3>'+title+'</h3><p>'+esc(value)+'</p></div>';}
function profileType(p,f){
 if(f.kind==='organ')return 'organ';
 if(f.kind==='muscle'||(p.system==='muscular'&&!/bursa|fascia|tendon|tendinous|retinacul|ligament|aponeurosis|tarsus|septum|tract|Linea|sheath|arch|Trochlea/i.test(p.base)))return 'muscle';
 if(f.kind==='nerve'||/nerve/i.test(p.base))return 'nerve';
 if(f.kind==='artery'||/artery|arteries|aorta|arterial/i.test(p.base))return 'artery';
 if(f.kind==='vein'||/vein|venous|sinus/i.test(p.base)&&p.system==='cardiovascular')return 'vein';
 if(f.kind==='bone'||p.system==='skeletal'&&!/cartilage|cells|sinus|tooth|canine|premolar|incisor/i.test(p.base))return 'bone';
 if(f.kind==='ligament'||f.kind==='fibrocartilage'||/ligament|tendon|aponeurosis|membrane|capsul|meniscus|labrum/i.test(p.base))return 'connection';
 if(p.system==='lymphatic'&&/node|nodes/i.test(p.base))return 'node';
 if(f.kind==='organ')return 'organ';
 if(p.system==='integumentary')return 'region';
 return 'organ';
}
function profileSchema(type){return ({
 muscle:[['origin','Origem muscular'],['insertion','Inserção muscular'],['innervation','Inervação']],
 bone:[['location','Localização'],['landmarks','Acidentes anatômicos'],['articulations','Articulações'],['attachments','Fixações musculares e ligamentares']],
 nerve:[['neuralOrigin','Origem neural / raízes'],['course','Trajeto'],['territory','Território de inervação']],
 artery:[['vesselOrigin','Origem vascular'],['course','Trajeto'],['territory','Território irrigado']],
 vein:[['territory','Território drenado'],['course','Trajeto'],['drainage','Destino da drenagem']],
 connection:[['attachments','Pontos de fixação / relações'],['location','Localização'],['components','Partes e composição']],
 node:[['location','Localização'],['territory','Território de drenagem'],['drainage','Via de saída da linfa']],
 region:[['location','Localização'],['relations','Limites e relações']],
 organ:[['location','Localização'],['components','Partes e composição'],['relations','Relações anatômicas']]
 })[type];}
function typeExplanation(type){return ({
 muscle:'Origem e inserção descrevem as fixações musculares. Em músculos com vários fascículos, as fixações podem variar entre eles.',
 bone:'O osso não tem origem e inserção musculares próprias: recebe fixações de músculos e ligamentos.',
 nerve:'Origem neural, trajeto e território descrevem o nervo. O campo “inserção muscular” não se aplica.',
 artery:'A origem é vascular. O território irrigado substitui uma suposta “inserção muscular”.',
 vein:'As tributárias convergem para uma via de drenagem; origem e inserção musculares não se aplicam.',
 connection:'Para ligamentos, tendões e cápsulas, são descritas fixações ou relações. Não são todos músculos.',
 node:'Linfonodos recebem e drenam linfa; não possuem origem e inserção musculares.',
 region:'Região de superfície do corpo; não é um músculo e não possui origem e inserção musculares.',
 organ:'Órgãos são descritos por localização, componentes, relações e função. Origem embrionária é outro conceito.'
 })[type];}
function attachmentLinks(p,f){
 if(!f.origin&&!f.insertion)return [];
 const text=norm((f.origin||'')+' '+(f.insertion||''));
 const terms={Femur:'femur',Tibia:'tibia',Fibula:'fibula',Humerus:'umero',Radius:'radio',Ulna:'ulna',Scapula:'escapula',Clavicle:'clavicula',Patella:'patela',Sacrum:'sacro',Coccyx:'coccix',Mandible:'mandibula',Maxilla:'maxila',Calcaneus:'calcaneo','Hyoid bone':'hioide','Temporal bone':'temporal','Occipital bone':'occipital'};
 const suffix=p.id.endsWith('.l')?'.l':p.id.endsWith('.r')?'.r':'';
 const result=[];
 for(const [base,term] of Object.entries(terms))if(new RegExp('(?:^|[^a-z])'+term+'(?:$|[^a-z])').test(text)){
  const q=A.parts.find(x=>x.base===base&&x.id.endsWith(suffix))||A.parts.find(x=>x.base===base);if(q)result.push(q);
 }
 return result;
}
function buildInspector(p){
 const f=factsFor(p),entry=structures.get(p.id),kids=entry?.children||[];
 const points=landmarkLayer.setPart(p,entry?.meshes||[]);
 let h='<div class="eyebrow">'+esc(categoryText(p))+'</div><h2 class="partTitle">'+esc(p.name)+'</h2><p class="latin"><strong>Nome científico (latim):</strong> '+esc(p.latin||'não informado')+'</p><div class="actions"><button class="primary" id="isolate">Isolar</button><button id="focus">Aproximar</button><button id="hidePart">Ocultar</button><button id="hear">Ouvir explicação</button></div><label class="opacitylabel" for="opacity"><span>Opacidade da seleção</span><span id="opacityValue">'+Math.round(selectedOpacity*100)+'%</span></label><input id="opacity" type="range" min="8" max="100" value="'+Math.round(selectedOpacity*100)+'"><label class="contextcheck"><input id="ghost" type="checkbox" '+(ghost?'checked':'')+'> Tornar as outras peças transparentes</label><div class="note '+(f.specific?'':'warning')+'">'+esc(f.status)+'</div>';
 h+=field(f.specific?'Função / ação':'Contexto geral do sistema',f.function);
 if(points.length)h+='<section class="landmarkPanel"><label for="landmarkChooser">'+points.length+' acidentes anatômicos com pontos 3D</label><select id="landmarkChooser" class="landmarkSelect"><option value="">Toque em um ponto ou escolha aqui</option>'+points.map(a=>'<option value="'+esc(a.id)+'">'+esc(a.name)+'</option>').join('')+'</select><button id="showLandmarks" class="primary">Ver os pontos no osso isolado</button><p>Os marcadores acompanham o osso ao girar e aproximar. Os pontos da face oposta aparecem ao virar o modelo.</p></section>';
 const type=profileType(p,f), schema=profileSchema(type);
 h+='<div class="note">'+esc(typeExplanation(type))+'</div>';
 for(const [key,title] of schema)h+=field(title,f[key]||'Ainda não cadastrado nesta ficha.');
 if(f.attachmentScope)h+=field('Abrangência das fixações',f.attachmentScope);
 const links=attachmentLinks(p,f);
 if(links.length)h+='<h3>Ossos mencionados nas fixações</h3><div class="related">'+links.map(q=>'<button data-rel="'+esc(q.id)+'">'+esc(q.name)+'</button>').join('')+'</div><p class="footerNote">Estes botões aproximam o osso inteiro. Os pontos exatos de fixação não estão marcados na malha.</p>';
 if(f.references?.length)h+='<h3>Referências para consulta</h3><div class="detailsSource">'+f.references.map(r=>'<a href="'+esc(r.url)+'" target="_blank" rel="noopener">'+esc(r.title)+' ↗</a>').join('<br>')+'</div><p class="footerNote">Links para aprofundamento; a presença da referência não representa revisão profissional de cada frase.</p>';
 if(entry?.parentId&&byId.has(entry.parentId))h+='<h3>Estrutura relacionada na base</h3><button class="result" data-rel="'+esc(entry.parentId)+'">'+esc(byId.get(entry.parentId).name)+'</button>';
 if(kids.length)h+='<h3>Partes relacionadas ('+kids.length+')</h3><div class="related">'+kids.slice(0,30).map(id=>'<button data-rel="'+esc(id)+'">'+esc(byId.get(id)?.name||'Estrutura')+'</button>').join('')+'</div>';
 if(p.reference)h+='<div class="detailsSource"><a href="'+esc(p.reference)+'" target="_blank" rel="noopener">Referência associada ao nome na base original ↗</a><br>A ficha acima é um resumo desta adaptação.</div>';
 if(f.relatedIds?.length)h+='<h3>Estruturas para comparar</h3><div class="related">'+f.relatedIds.filter(id=>byId.has(id)).map(id=>'<button data-rel="'+esc(id)+'">'+esc(byId.get(id).name)+'</button>').join('')+'</div>';
 if(p.viewNote)h+='<div class="note">'+esc(p.viewNote)+'</div>';
 h+='<div class="footerNote">'+esc(p.geometryCredit||(female?'Geometria: NIH Human Reference Atlas / Visible Human Female, CC BY 4.0.':'Nome: Z-Anatomy, tradução em português. Geometria: Z-Anatomy / BodyParts3D e fontes creditadas.'))+' '+(points.length?'Marcadores indicam regiões dos acidentes reconhecíveis na malha de referência; não delimitam toda a área de fixação muscular.':'As fixações são descritas em texto; esta estrutura não possui pontos anatômicos cadastrados.')+'</div>';
 $('inspector').innerHTML=h;
 $('isolate').onclick=()=>{isolated=descendants(selected);updateVisibility();fitBox(boxOf(isolated));};
 $('focus').onclick=()=>fitBox(boxOf(descendants(selected)));
 if($('showLandmarks'))$('showLandmarks').onclick=()=>{isolated=descendants(selected);selectedOpacity=1;landmarkLayer.setEnabled(true);$('landmarkToggle').setAttribute('aria-pressed','true');updateVisibility();fitBox(boxOf(isolated));};
 if($('landmarkChooser'))$('landmarkChooser').onchange=e=>{const anchor=points.find(a=>a.id===e.target.value);landmarkLayer.setEnabled(true);$('landmarkToggle').setAttribute('aria-pressed','true');landmarkLayer.select(anchor?.id||null);if(anchor){isolated=descendants(selected);selectedOpacity=1;updateVisibility();fitBox(boxOf(isolated),landmarkViewDirection(p,anchor));}};
 $('hidePart').onclick=()=>{descendants(selected).forEach(id=>hidden.add(id));selected=null;isolated=null;ghost=false;$('callout').hidden=true;updateVisibility();emptyInspector();};
 $('opacity').oninput=e=>{selectedOpacity=Number(e.target.value)/100;$('opacityValue').textContent=e.target.value+'%';updateVisibility();};
 $('ghost').onchange=e=>{ghost=e.target.checked;updateVisibility();};
 $('hear').onclick=()=>{if(!('speechSynthesis' in window)){setStatus('Este navegador não oferece leitura em voz alta.',true);return;}speechSynthesis.cancel();const text=p.name+'. '+f.function+'. '+profileSchema(profileType(p,f)).filter(([key])=>f[key]).map(([key,title])=>title+': '+f[key]).join('. ');const u=new SpeechSynthesisUtterance(text);u.lang='pt-BR';u.rate=.94;const v=speechSynthesis.getVoices().find(v=>/^pt[-_]BR/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/^pt/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u);};
 document.querySelectorAll('[data-rel]').forEach(b=>b.onclick=()=>selectPart(b.dataset.rel));
}
async function selectPart(id){
 const p=byId.get(id);if(!p||!ready)return;const ticket=++selectionTicket;try{await loadSource(p.sourceSystem);}catch{return;}if(ticket!==selectionTicket)return;
 setSpace(spaceOf(p));if(female&&atlasSpace==='body'&&p.system!=='integumentary')setBodyOpacity(.12);selected=id;isolated=null;selectedOpacity=1;active.add(p.system);hidden.delete(id);descendants(id).forEach(k=>hidden.delete(k));syncChecks();updateVisibility();buildInspector(p);fitBox(boxOf(descendants(id)),new THREE.Vector3(0,0,1));renderIndex();$('callout').textContent=p.name;$('callout').hidden=false;
}
const searchSuggestions=createSearchSuggestions({input:$('search'),listbox:$('searchSuggestions'),onQueryChange:()=>{limit=45;renderIndex();},onSelect:selectPart,categoryText});
function renderIndex(){const q=$('search').value.trim(),matches=searchParts(q,$('filter').value),items=matches.map(m=>m.part);$('resultCount').textContent=items.length.toLocaleString('pt-BR')+' resultados'+(q?' por proximidade':'')+' • exibindo '+Math.min(limit,items.length);$('results').innerHTML=items.slice(0,limit).map(p=>'<button class="result '+(p.id===selected?'selected':'')+'" data-id="'+esc(p.id)+'">'+esc(p.name)+'<small>'+esc(categoryText(p))+'</small></button>').join('')||'<p class="small">Nenhuma estrutura encontrada. Tente um nome mais curto ou escolha outro sistema.</p>';document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{searchSuggestions.close();selectPart(b.dataset.id);});$('more').hidden=limit>=items.length;searchSuggestions.update(matches);}
for(const [id,[name,color]]of Object.entries(C)){$('systems').insertAdjacentHTML('beforeend','<div class="systemrow"><label><input type="checkbox" data-system="'+id+'" '+(active.has(id)?'checked':'')+'><span class="dot" style="background:'+color+'"></span><span>'+name+' <span class="count">'+A.counts.systems[id]+'</span></span></label><button class="only" data-only="'+id+'" aria-label="Mostrar somente '+name+'">Só</button></div>');$('filter').insertAdjacentHTML('beforeend','<option value="'+id+'">'+name+'</option>');}
$('systems').querySelectorAll('[data-system]').forEach(input=>input.onchange=async()=>{setSpace('body');const sys=input.dataset.system;isolated=null;selected=null;ghost=false;$('callout').hidden=true;emptyInspector();if(input.checked){active.add(sys);if(female&&sys!=='integumentary')setBodyOpacity(.12);for(const src of new Set(A.parts.filter(p=>spaceOf(p)==='body'&&p.system===sys).map(p=>p.sourceSystem)))try{await loadSource(src);}catch{active.delete(sys);input.checked=false;}}else active.delete(sys);updateVisibility();full();renderIndex();});
$('systems').querySelectorAll('[data-only]').forEach(b=>b.onclick=()=>switchSet([b.dataset.only]).catch(()=>{}));
$('filter').onchange=()=>{limit=45;renderIndex();};$('more').onclick=()=>{limit+=60;renderIndex();};
document.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>{const preset=b.dataset.preset;if(preset==='vulva'||preset==='clitoris'){selectPart(preset==='vulva'?'EDU_F_vulva':'EDU_F_clitoris');return;}const lists={bones:['skeletal'],muscles:['muscular'],organs:['digestive','respiratory','urinary','endocrine','reproductive'],skin:['integumentary'],reproductive:['reproductive']};const options=preset==='reproductive'?{context:female,focusSystems:['reproductive'],hideSupport:female}:preset==='organs'&&female?{context:true,focusSystems:lists.organs}:{};switchSet(lists[preset],options).catch(()=>{});});
if(female)$('bodyOpacity').oninput=e=>{setBodyOpacity(Number(e.target.value)/100);updateVisibility();};
$('aboutBtn').onclick=()=>$('about').showModal();$('closeAbout').onclick=()=>$('about').close();$('about').onclick=e=>{if(e.target===$('about'))$('about').close();};
$('coverageText').textContent=A.counts.parts.toLocaleString('pt-BR')+' estruturas selecionáveis em '+Object.keys(A.counts.systems).length+' sistemas e grupos. '+A.counts.withProfiles+' estruturas estão vinculadas a resumos individuais ou regionais; isso não significa ficha completa. '+A.counts.expandedProfiles+' têm fichas ampliadas. '+A.counts.missingProfiles+' ainda possuem somente contexto geral. Os campos pendentes aparecem como não cadastrados.';
$('credits').textContent=A.credits;
$('sample').onclick=()=>selectPart(female?'VH_F_body_of_uterus':'Femur.l');
$('full').onclick=()=>full();$('restore').onclick=()=>{if(female){switchSet(['integumentary']).catch(()=>{});return;}isolated=null;hidden.clear();selected=null;ghost=false;selectedOpacity=1;selectionTicket++;$('callout').hidden=true;updateVisibility();emptyInspector();full();renderIndex();};
$('landmarkToggle').onclick=()=>{const enabled=$('landmarkToggle').getAttribute('aria-pressed')!=='true';landmarkLayer.setEnabled(enabled);$('landmarkToggle').setAttribute('aria-pressed',String(enabled));invalidate();};
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('viewport').requestFullscreen();}catch{setStatus('Tela cheia não disponível neste navegador. Use a rotação horizontal do aparelho.',true);}};
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{const dirs={front:new THREE.Vector3(0,0,1),back:new THREE.Vector3(0,0,-1),left:new THREE.Vector3(1,0,0),right:new THREE.Vector3(-1,0,0)};fitBox(selected?boxOf(descendants(selected)):wholeBox,dirs[b.dataset.view]);$('orient').textContent={front:'VISTA ANTERIOR',back:'VISTA POSTERIOR',left:'LADO ESQUERDO DO CORPO',right:'LADO DIREITO DO CORPO'}[b.dataset.view];});
function resize(){if(!renderer)return;const r=$('viewport').getBoundingClientRect();camera.aspect=r.width/r.height;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(r.width,r.height,false);refiner?.setSize(r.width,r.height);invalidate();}
function tick(t){requestAnimationFrame(tick);if(!renderer)return;
 if(animation){const k=Math.min(1,(t-animation.start)/350),smooth=k*k*(3-2*k);camera.position.lerpVectors(animation.from,animation.to,smooth);controls.target.lerpVectors(animation.targetFrom,animation.targetTo,smooth);needRender=true;if(k===1)animation=null;}
 if(controls.update())invalidate(3);
 if(needRender||settle>0){
  floor.position.y=wholeBox.min.y+.001;floor.visible=atlasSpace==='body'&&!isolated&&camera.position.y>floor.position.y&&(female?active.has('integumentary')&&bodyOpacity>=.95:['muscular','skeletal','integumentary'].some(s=>active.has(s)));
  renderer.render(scene,camera);needRender=false;settle=Math.max(0,settle-1);updateCallout();landmarkLayer.update(camera);restTimer=t+180;
 }
 // Com a câmera parada, um quadro extra sombreia as reentrâncias (só com sombras ligadas).
 else if(restTimer&&t>restTimer){restTimer=0;if(refiner&&renderer.shadowMap.enabled)refiner.render();}
}
function updateCallout(){if(!selected||$('callout').hidden)return;const b=boxOf(descendants(selected));if(b.isEmpty())return;const v=b.getCenter(new THREE.Vector3()).project(camera);const r=$('viewport').getBoundingClientRect();$('callout').style.left=THREE.MathUtils.clamp((v.x+1)*r.width/2,110,r.width-110)+'px';$('callout').style.top=THREE.MathUtils.clamp((1-v.y)*r.height/2-22,90,r.height-55)+'px';$('callout').style.visibility=Math.abs(v.x)>1.3||Math.abs(v.y)>1.3||v.z>1?'hidden':'visible';}
async function boot(){
 try{renderer=new THREE.WebGLRenderer({canvas:$('canvas'),antialias:true,alpha:true,powerPreference:'high-performance'});}catch(e){setStatus('',true);const div=document.createElement('div');div.className='screenError';div.textContent='Não foi possível criar o contexto WebGL necessário para o 3D. Ative a aceleração gráfica nas configurações do navegador e reinicie-o.';$('viewport').append(div);return;}
 scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(40,1,.001,50);camera.position.set(0,.9,3);controls=new OrbitControls(camera,$('canvas'));controls.enableDamping=true;controls.dampingFactor=.09;controls.minDistance=.015;controls.maxDistance=12;controls.touches={ONE:THREE.TOUCH.ROTATE,TWO:THREE.TOUCH.DOLLY_PAN};controls.target.set(0,.88,0);
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.shadowMap.enabled=!matchMedia('(pointer: coarse)').matches;renderer.shadowMap.type=THREE.PCFShadowMap;
 const key=lightStudio(renderer,scene);key.target.position.set(0,.9,0);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.camera.left=-1;key.shadow.camera.right=1;key.shadow.camera.top=1.9;key.shadow.camera.bottom=-1;key.shadow.camera.near=.1;key.shadow.camera.far=10;key.shadow.bias=-.0002;key.shadow.normalBias=.002;scene.add(key.target);
 floor=groundShadow();scene.add(floor);
 if(renderer.shadowMap.enabled)refiner=createRefiner(renderer,scene,camera);
 const quality=document.createElement('button');quality.id='quality';quality.textContent=renderer.shadowMap.enabled?'Sombras: ligadas':'Sombras: desligadas';quality.onclick=()=>{renderer.shadowMap.enabled=!renderer.shadowMap.enabled;if(renderer.shadowMap.enabled&&!refiner)refiner=createRefiner(renderer,scene,camera);quality.textContent=renderer.shadowMap.enabled?'Sombras: ligadas':'Sombras: desligadas';invalidate();};document.querySelector('.headerRight').append(quality);
 controls.addEventListener('change',()=>invalidate(5));controls.addEventListener('start',()=>{animation=null;});
 new ResizeObserver(resize).observe($('viewport'));window.addEventListener('resize',resize);resize();requestAnimationFrame(tick);
 let pointer=null;const pointers=new Set();let multiTouch=false;
 $('canvas').addEventListener('pointerdown',e=>{pointers.add(e.pointerId);if(pointers.size>1)multiTouch=true;pointer={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId};});
 $('canvas').addEventListener('pointerup',e=>{const start=pointer;pointer=null;const wasMulti=multiTouch;pointers.delete(e.pointerId);if(!pointers.size)multiTouch=false;if(wasMulti||!start||start.id!==e.pointerId||Math.hypot(e.clientX-start.x,e.clientY-start.y)>7||performance.now()-start.t>700||e.button>0)return;
  const r=$('canvas').getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);
  const hit=ray.intersectObjects(meshes.filter(m=>m.visible&&(!female||m.userData.owner!=='VH_F_skin'||bodyOpacity>=.95)),false)[0];if(hit)selectPart(hit.object.userData.owner);
 });
 $('canvas').addEventListener('pointercancel',e=>{pointer=null;pointers.delete(e.pointerId);if(!pointers.size)multiTouch=false;});
 $('canvas').addEventListener('keydown',e=>{const offset=camera.position.clone().sub(controls.target),s=new THREE.Spherical().setFromVector3(offset);if(e.key==='ArrowLeft')s.theta+=.12;else if(e.key==='ArrowRight')s.theta-=.12;else if(e.key==='ArrowUp')s.phi-=.12;else if(e.key==='ArrowDown')s.phi+=.12;else if(e.key==='+'||e.key==='=')s.radius*=.88;else if(e.key==='-')s.radius*=1.14;else return;e.preventDefault();animation=null;s.makeSafe();s.radius=THREE.MathUtils.clamp(s.radius,controls.minDistance,12);camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(s));controls.update();invalidate();});
 $('canvas').addEventListener('webglcontextlost',e=>{e.preventDefault();setStatus('O navegador interrompeu a renderização. Reabra o arquivo e ative menos sistemas ao mesmo tempo.',true);});
 const bootTicket=selectionTicket;ready=true;renderIndex();await loadSource(female?'surface_female':'muscular');if(female){wholeBox=boxOf(new Set(['VH_F_skin']));updateVisibility();}if(bootTicket===selectionTicket){fitBox(wholeBox,new THREE.Vector3(0,0,1),false);setStatus('');const requested=new URLSearchParams(location.search).get('part');if(requested&&byId.has(requested))await selectPart(requested);}
}
renderIndex();boot().catch(e=>{console.error(e);setStatus(e.message||'Não foi possível iniciar o atlas. Recarregue a página e informe a mensagem de erro se persistir.',true);});
