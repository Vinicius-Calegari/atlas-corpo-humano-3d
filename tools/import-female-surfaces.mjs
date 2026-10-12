import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {Document,NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS,KHRDracoMeshCompression} from '@gltf-transform/extensions';
import draco from 'draco3dgltf';
import {STLLoader} from 'three/examples/jsm/loaders/STLLoader.js';
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {Vector3} from 'three';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const [hraPath,vulvaPath,clitorisPath]=process.argv.slice(2);
if(!hraPath)throw new Error('Provide the original HRA female GLB, then the optional vulva and clitoris STL paths.');
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
 'draco3d.decoder':await draco.createDecoderModule(),
 'draco3d.encoder':await draco.createEncoderModule()
});
function document(){
 const doc=new Document();doc.createBuffer();doc.createScene('Reference');
 doc.createExtension(KHRDracoMeshCompression).setRequired(true).setEncoderOptions({
  method:KHRDracoMeshCompression.EncoderMethod.EDGEBREAKER,
  encodeSpeed:5,decodeSpeed:5,quantizationBits:{POSITION:16,NORMAL:12}
 });
 return doc;
}
function accessor(doc,type,array){return doc.createAccessor().setType(type).setArray(array).setBuffer(doc.getRoot().listBuffers()[0]);}
function primitive(doc,positions,normals,indices,color){
 const mat=doc.createMaterial().setBaseColorFactor([...color,1]).setMetallicFactor(0).setRoughnessFactor(.68).setDoubleSided(true);
 return doc.createPrimitive().setAttribute('POSITION',accessor(doc,'VEC3',positions)).setAttribute('NORMAL',accessor(doc,'VEC3',normals)).setIndices(accessor(doc,'SCALAR',indices)).setMaterial(mat);
}
async function write(doc,name){
 const file=path.join(root,'dist/models',name+'.glb');await io.write(file,doc);
 console.log(name+': '+(await fs.stat(file)).size+' bytes');
}

// These coordinates are already in meters/Y-up, matching the existing HRA
// organs. Keep the original female surface, without sex morphing or fitting.
const source=await io.read(hraPath),body=document(),mesh=body.createMesh('Female surface');
const nodes=source.getRoot().listNodes();
const skin=nodes.find(n=>n.getName()==='VH_F_skin');
if(!skin)throw new Error('Missing female skin in HRA source.');
if(skin.getWorldMatrix().some((v,i)=>v!==([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1][i])))throw new Error('Source transforms changed: review alignment before exporting.');
const eyeNames=['VH_F_sclera_L','VH_F_sclera_R','VH_F_iris_L','VH_F_iris_R','VH_F_pupil_L','VH_F_pupil_R'];
for(const node of [skin,...nodes.filter(n=>eyeNames.includes(n.getName()))]){
 const color=node===skin?[.67,.43,.32]:node.getName().includes('sclera')?[.87,.86,.81]:node.getName().includes('pupil')?[.015,.013,.012]:[.19,.12,.07];
 for(const p of node.getMesh().listPrimitives()){
  mesh.addPrimitive(primitive(body,p.getAttribute('POSITION').getArray().slice(),p.getAttribute('NORMAL').getArray().slice(),p.getIndices().getArray().slice(),color));
 }
}
body.getRoot().listScenes()[0].addChild(body.createNode('VH_F_skin').setMesh(mesh).setExtras({
 source:'NIH Human Reference Atlas / Visible Human Female',license:'CC BY 4.0',
 url:'https://cdn.humanatlas.io/digital-objects/ref-organ/united-female/v1.5/assets/3d-vh-f-united.glb'
}));
await write(body,'surface_female');

async function stl(input,name,id,color){
 if(!input)return;
 const bytes=await fs.readFile(input);const raw=new STLLoader().parse(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));
 raw.deleteAttribute('normal');raw.scale(.001,.001,.001);
 if(name==='vulva_female')raw.rotateZ(-Math.PI/2);
 const geometry=mergeVertices(raw,1e-6);geometry.computeVertexNormals();geometry.computeBoundingBox();
 const center=geometry.boundingBox.getCenter(new Vector3());
 geometry.translate(-center.x,-center.y,-center.z);
 const doc=document(),mesh=doc.createMesh(name).addPrimitive(primitive(doc,geometry.attributes.position.array,geometry.attributes.normal.array,new Uint32Array(geometry.index.array),color));
 doc.getRoot().listScenes()[0].addChild(doc.createNode(id).setMesh(mesh).setExtras({atlasSpace:id,independentDetail:true}));
 await write(doc,name);
 // Uncompressed copies support geometry inspection without a browser or GPU.
 for(const [suffix,array] of [['positions',geometry.attributes.position.array],['indices',new Uint32Array(geometry.index.array)]]){
  await fs.writeFile(path.join(path.dirname(input),name+'-'+suffix+'.bin'),Buffer.from(array.buffer,array.byteOffset,array.byteLength));
 }
 console.log(name+' bounds (meters):',geometry.boundingBox.min.toArray(),geometry.boundingBox.max.toArray());
}
await stl(vulvaPath,'vulva_female','EDU_F_vulva',[.64,.36,.31]);
await stl(clitorisPath,'clitoris_female','EDU_F_clitoris',[.71,.28,.27]);
