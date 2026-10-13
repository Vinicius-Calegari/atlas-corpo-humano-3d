import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import draco from 'draco3dgltf';
import * as THREE from 'three';
import {JSDOM} from 'jsdom';
import {anchorLandmarks,landmarkProfile,landmarkViewDirection,AnatomicalLandmarkLayer,spreadMarkers,snapToBone} from '../src/anatomical-landmarks.js';

const root=new URL('../',import.meta.url),read=async name=>JSON.parse(await fs.readFile(new URL(name,root),'utf8'));
const male=await read('dist/data/male.json'),female=await read('dist/data/female.json');
const catalog=await read('src/anatomical-landmarks.json');
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'draco3d.decoder':await draco.createDecoderModule()});
const sources=new Map(),cache=new Map();
async function meshesFor(part){
 if(cache.has(part.id))return cache.get(part.id);
 if(!sources.has(part.sourceSystem))sources.set(part.sourceSystem,await io.read(new URL('dist/models/'+part.sourceSystem+'.glb',root).pathname));
 const node=sources.get(part.sourceSystem).getRoot().listNodes().find(n=>n.getName()===part.id);assert(node,'Missing mesh: '+part.id);
 const meshes=node.getMesh().listPrimitives().map(p=>{
  const geometry=new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(p.getAttribute('POSITION').getArray().slice(),3));geometry.setIndex(new THREE.BufferAttribute(p.getIndices().getArray().slice(),1));
  const mesh=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));mesh.matrixAutoUpdate=false;mesh.matrix.fromArray(node.getWorldMatrix());mesh.updateMatrixWorld(true);return mesh;
 });cache.set(part.id,meshes);return meshes;
}
let structures=0,total=0;
for(const data of [male,female])for(const part of data.parts){
 const profile=landmarkProfile(part);if(!profile)continue;
 const meshes=await meshesFor(part),anchors=anchorLandmarks(part,meshes);assert.equal(anchors.length,profile.landmarks.length);assert.equal(new Set(anchors.map(a=>a.id)).size,anchors.length);
 const box=new THREE.Box3();for(const mesh of meshes)box.union(new THREE.Box3().setFromObject(mesh));const size=box.getSize(new THREE.Vector3()).length();
 for(const a of anchors){assert(a.name?.length>2);assert(a.point.toArray().every(Number.isFinite));assert(box.clone().expandByScalar(size*.001).containsPoint(a.point),part.id+' point outside bone bounds: '+a.name);if(a.type!=='opening'){assert(Math.abs(a.normal.length()-1)<.001);const check=snapToBone(meshes,a.point);assert(check.distance<size*1e-5,part.id+' point must lie on actual triangles.');}}
 structures++;total+=anchors.length;
}
assert.equal(male.parts.filter(p=>male.facts[p.factKey]?.kind==='bone'&&!landmarkProfile(p)).length,0,'Every named male bone must have a reviewed profile or long-bone family.');
const excluded=new Set(catalog.excluded.map(p=>p.id)),femaleBones=female.parts.filter(p=>female.facts[p.factKey]?.kind==='bone');
assert.equal(excluded.size,6);assert.equal(Object.keys(catalog.overrides).length,33);
for(const part of femaleBones){
 if(excluded.has(part.id)){assert(/spongy bone/.test(part.base));assert.equal(landmarkProfile(part),null,'Internal spongy tissue must not duplicate external landmarks.');}
 else{assert(catalog.overrides[part.id],'Female bones need their own source-mesh calibration.');assert.equal(landmarkProfile(part).mirror,false);}
}
// Check the family axis against each actual proximal neighbour, on both sides.
const ordinals=['first','second','third','fourth','fifth'];
const handNeighbours=['Trapezium bone','Trapezoid bone','Capitate bone','Hamate bone','Hamate bone'];
const footNeighbours=['Medial cuneiform bone','Intermediate cuneiform bone','Lateral cuneiform bone','Cuboid bone','Cuboid bone'];
let familyChecked=0;
for(const part of male.parts.filter(p=>landmarkProfile(p)?.landmarks.some(a=>a.along!==undefined))){
 const meta=part.base.match(/^(first|second|third|fourth|fifth) (metacarpal|metatarsal) bone$/i);
 const phalanx=part.base.match(/^(proximal|middle|distal) phalanx of (first|second|third|fourth|fifth) finger of (hand|foot)$/i);
 assert(meta||phalanx,'Unrecognized longitudinal family: '+part.id);let neighbour;
 if(meta){const i=ordinals.indexOf(meta[1].toLowerCase());neighbour=(meta[2].toLowerCase()==='metacarpal'?handNeighbours:footNeighbours)[i];}
 else{const [level,ordinal,site]=phalanx.slice(1).map(s=>s.toLowerCase());neighbour=level==='proximal'?ordinal+' '+(site==='hand'?'metacarpal':'metatarsal')+' bone':(level==='middle'||ordinal==='first'?'Proximal':'Middle')+' phalanx of '+ordinal+' finger of '+site;}
 const proximal=male.parts.find(p=>p.base.toLowerCase()===neighbour.toLowerCase()&&p.id.endsWith(part.id.slice(-2)));assert(proximal,'Missing proximal neighbour for '+part.id);
 const box=new THREE.Box3();for(const mesh of await meshesFor(proximal))box.union(new THREE.Box3().setFromObject(mesh));const center=box.getCenter(new THREE.Vector3());
 const anchors=anchorLandmarks(part,await meshesFor(part));assert(anchors[0].point.distanceTo(center)<anchors.at(-1).point.distanceTo(center),'Base must face its proximal neighbour: '+part.id);familyChecked++;
}
assert.equal(familyChecked,76);
const right=male.parts.find(p=>p.id==='Femur.r'),left=male.parts.find(p=>p.id==='Femur.l'),r=anchorLandmarks(right,await meshesFor(right)),l=anchorLandmarks(left,await meshesFor(left));
const head=r.find(a=>a.name==='Cabeça do fêmur'),trochanter=r.find(a=>a.name==='Trocânter maior');assert(head.point.x>trochanter.point.x,'The right femoral head is medial to its greater trochanter.');
for(let i=0;i<r.length;i++){assert.equal(l[i].name,r[i].name);assert(Math.abs(l[i].point.x+r[i].point.x)<1e-5);assert(Math.abs(l[i].point.y-r[i].point.y)<1e-5);}
assert(landmarkProfile(male.parts.find(p=>p.id==='Atlas (C1)')).landmarks.every(a=>!/corpo|espinhoso/i.test(a.name)));
for(const id of ['Eleventh rib.r','Twelfth rib.r'])assert(landmarkProfile(male.parts.find(p=>p.id===id)).landmarks.every(a=>!/colo|tubérculo/i.test(a.name)));
for(const part of male.parts.filter(p=>/^Distal phalanx/.test(p.base)))assert(landmarkProfile(part).landmarks.some(a=>/Tuberosidade/.test(a.name)));
assert(landmarkViewDirection(right,{viewHint:'medial'}).x>0);assert(landmarkViewDirection(left,{viewHint:'medial'}).x<0);assert(landmarkViewDirection(right,{viewHint:'inferior'}).y<0);

// Actual DOM controls + camera projection + real-mesh occlusion, without a fake GPU.
const dom=new JSDOM('<!doctype html><html><head></head><body><section id="viewport"><div class="toolbar"></div></section></body></html>');const previousDocument=globalThis.document;globalThis.document=dom.window.document;
try{
 const viewport=document.getElementById('viewport');viewport.getBoundingClientRect=()=>({width:700,height:760,left:0,top:0,right:700,bottom:760});viewport.querySelector('.toolbar').getBoundingClientRect=()=>({bottom:60});
 let selected=null;const layer=new AnatomicalLandmarkLayer(viewport,a=>selected=a);layer.setPart(right,await meshesFor(right));assert.equal(layer.buttons.size,r.length);
 const box=new THREE.Box3();for(const mesh of await meshesFor(right))box.union(new THREE.Box3().setFromObject(mesh));const center=box.getCenter(new THREE.Vector3());const camera=new THREE.PerspectiveCamera(40,700/760,.0001,20);camera.position.copy(center).add(new THREE.Vector3(0,0,.9));camera.lookAt(center);camera.updateMatrixWorld(true);layer.update(camera);
 let visible=[...layer.buttons.values()].filter(b=>!b.hidden);assert(visible.length>3);assert(visible.length<layer.buttons.size,'Back-surface markers must be hidden by the bone.');
 const pin=visible.find(b=>b.getAttribute('aria-label').startsWith('Cabeça do fêmur'));assert(pin,'The front head marker must be visible.');pin.click();assert.equal(selected.name,'Cabeça do fêmur');assert(layer.label.textContent.includes('Cabeça do fêmur'));assert.equal(pin.getAttribute('aria-pressed'),'true');assert.equal(layer.label.style.top,'70px');
 const before=new Map([...layer.buttons].map(([id,b])=>[id,{hidden:b.hidden,left:b.style.left,top:b.style.top}]));camera.position.copy(center).add(new THREE.Vector3(0,0,-.9));camera.lookAt(center);camera.updateMatrixWorld(true);layer.update(camera);assert([...layer.buttons].some(([id,b])=>b.hidden!==before.get(id).hidden||b.style.left!==before.get(id).left));
 const hidden=[...layer.buttons.values()].find(b=>b.hidden);assert(hidden);assert.equal(dom.window.getComputedStyle(hidden).display,'none','Hidden markers must not be resurrected by display:grid.');
 layer.setEnabled(false);assert(layer.element.hidden);assert.equal(dom.window.getComputedStyle(layer.element).display,'none');layer.setEnabled(true);assert(!layer.element.hidden);layer.label.querySelector('button').click();assert(layer.label.hidden);assert.equal(selected,null);
 layer.setPart(null,[]);assert.equal(layer.buttons.size,0);assert(layer.label.hidden);
 const spread=spreadMarkers(Array.from({length:6},(_,i)=>({id:String(i),x:200,y:200})),400,400);for(const p of spread)assert(p.x>=18&&p.x<=382&&p.y>=18&&p.y<=382);assert(new Set(spread.map(p=>p.x+','+p.y)).size>4,'Overlapping points need separate hit targets and leader lines.');
}finally{globalThis.document=previousDocument;dom.window.close();}
console.log('Pontos anatômicos: '+total+' marcadores em '+structures+' estruturas; malhas reais, espelhamento, profundidade, rotação, nomes, toque, ocultação e acessibilidade verificados.');
