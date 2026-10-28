import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=async p=>fs.readFile(path.join(root,p));
const html=(await read('dist/odontology.html')).toString();
const viewer=(await read('dist/odontology-viewer.js')).toString();
const json=JSON.parse((await read('dist/data/odontology.json')).toString());
assert(html.includes('<canvas id="dentalCanvas"'));
assert(html.includes('id="dentalIsolate"')||viewer.includes('dentalIsolate'));
assert(html.includes('id="dentalStructureList"'));
assert(html.includes('id="dentalCategoryChecks"'));
assert(html.includes('id="dentalStatus"'));
assert(html.includes('id="dentalCallout"'),'Etiqueta flutuante ausente na área 3D');
assert(html.includes('id="dentalCalloutName"'),'Nome da peça selecionada ausente na etiqueta');
assert(html.includes('id="dentalCalloutDetail"'),'Categoria/FDI ausente na etiqueta');
assert(html.includes('id="dentalCalloutClose"'),'Controle de fechar etiqueta ausente');
assert(viewer.includes('dentalCalloutName'),'Visualizador não atualiza o nome da peça');
assert(viewer.includes('dentalCalloutDetail'),'Visualizador não atualiza FDI/categoria');
assert(!viewer.includes('A malha 3D deste dente'),'Mensagem de erro antiga dos terceiros molares permaneceu');
assert(html.includes("no-model"),'Odontograma não identifica dentes sem malha');
const viewerSource=(await read('src/odontology-viewer.js')).toString();
for(const n of [18,28,38,48])assert(viewerSource.includes("["+n+",'Terceiro molar"),'Ficha teórica faltante para FDI '+n);
assert(viewerSource.includes('selectionAnchor.y=box.max.y'),'Etiqueta não está sobre a estrutura');
assert(viewerSource.includes('function updateCallout()'),'Etiqueta não acompanha câmera e zoom');

assert(html.includes('id="dentalData" type="application/json"'));
assert(!html.includes('__DENTAL_PAYLOAD__'));
assert(html.includes('models')||viewer.includes('models/'));
assert(!viewer.includes('SphereGeometry('),'Não usar dentes sintéticos no novo visualizador');
assert(!viewer.includes('TubeGeometry('),'Não usar trajetos nervosos fabricados');
const embedded=JSON.parse(html.match(/<script id="dentalData" type="application\/json">([\s\S]*?)<\/script>/)[1]);
assert.equal(embedded.parts.length,json.parts.length);
assert(json.parts.length>=120,'Número insuficiente de estruturas anatômicas');
const ids=new Set(json.parts.map(p=>p.id));
assert.equal(ids.size,json.parts.length,'IDs duplicados');
const categories=new Map();
for(const p of json.parts){
 assert(p.id&&p.name&&p.base&&p.category&&p.sourceSystem,'Metadados anatômicos incompletos');
 categories.set(p.category,(categories.get(p.category)||0)+1);
}
for(const key of ['face','teeth','bones','atm','muscles','nerves','vessels','glands'])assert(categories.get(key)>0,'Categoria vazia: '+key);
const faceParts=json.parts.filter(p=>p.category==='face');
const approvedFacialRegions=/^(?:auricular region|buccal region|infra-orbital region|mental region|nasal region|oral region|orbital region|temporal region|zygomatic region|forehead|frontal region|hairs of head|hairs of eyebrow|labial commissure|philtrum|tubercle of upper lip)$/i;
for(const p of faceParts)assert(approvedFacialRegions.test(p.base),'Região não pertencente à face: '+p.id);
assert(!json.parts.some(p=>/pectoral region|pectoral muscle|breast|mammary|thoracic region/i.test(p.base)),
  'Anatomia torácica não pode fazer parte do atlas odontológico');
assert.equal(faceParts.filter(p=>p.base==='Pectoral region').length,0,'Região peitoral não pertence à face');
assert(faceParts.some(p=>p.base==='Oral region'),'A região oral legítima deve permanecer no atlas');
const teeth=json.parts.filter(p=>p.category==='teeth');
assert.equal(teeth.length,28,'A fonte possui 28 dentes individualizados');
assert.equal(new Set(teeth.map(p=>p.fdi)).size,28);
for(const q of [1,2,3,4]){
 for(let i=1;i<=7;i++)assert(teeth.find(p=>p.fdi===q*10+i),'FDI faltante: '+(q*10+i));
 assert(!teeth.find(p=>p.fdi===q*10+8),'Terceiros molares sem malha não podem ser inventados');
}
assert(json.parts.some(p=>p.id==='Mandible'));
assert(json.parts.some(p=>p.id==='Inferior alveolar nerve.l'));
assert(json.parts.some(p=>p.id==='Articular disc of temporomandibular joint.l'));
const meshNodes=new Map();
for(const source of new Set(json.parts.map(p=>p.sourceSystem))){
 const buffer=await read('dist/models/'+source+'.glb');
 assert.equal(buffer.readUInt32LE(0),0x46546c67,source+' não é GLB');
 const chunkLength=buffer.readUInt32LE(12);
 const gltf=JSON.parse(buffer.subarray(20,20+chunkLength).toString());
 meshNodes.set(source,new Set((gltf.nodes||[]).map(n=>n.extras?.za_name||n.extras?.name||n.name)));
}
for(const p of json.parts)assert(meshNodes.get(p.sourceSystem).has(p.id),p.id+' sem nó anatômico correspondente');
for(const page of ['index','female','study','bone-repair','genetics','biochemistry','odontology']){
 const s=(await read('dist/'+page+'.html')).toString();
 assert(s.includes('href="./odontology.html"'),'Menu odontologia ausente em '+page);
}
console.log('Odontologia: '+json.parts.length+' modelos nomeados / '+teeth.length+' dentes GLB, grupos: '+JSON.stringify(Object.fromEntries(categories)));
console.log('Verificados: malhas, navegação, interface e ausência de geometria odontológica fictícia.');
