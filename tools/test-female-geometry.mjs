import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import draco from 'draco3dgltf';
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'draco3d.decoder':await draco.createDecoderModule()});
const data=JSON.parse(await fs.readFile(new URL('../dist/data/female.json',import.meta.url),'utf8'));
const bounds=new Map();
for(const source of ['surface_female','vulva_female','clitoris_female']){
 const doc=await io.read(new URL('../dist/models/'+source+'.glb',import.meta.url).pathname);
 const part=data.parts.find(p=>p.sourceSystem===source);
 const node=doc.getRoot().listNodes().find(n=>n.getName()===part.id);
 assert(node,'The profile must select a named mesh in the decoded file.');
 const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];let triangles=0;
 for(const p of node.getMesh().listPrimitives()){
  const positions=p.getAttribute('POSITION').getArray(),normals=p.getAttribute('NORMAL').getArray(),indices=p.getIndices().getArray();
  assert(positions.length>300&&positions.every(Number.isFinite));assert(normals.every(Number.isFinite));
  assert(indices.every(i=>i>=0&&i<positions.length/3));assert.equal(indices.length%3,0);triangles+=indices.length/3;
  for(let i=0;i<positions.length;i++){
   const axis=i%3;min[axis]=Math.min(min[axis],positions[i]);max[axis]=Math.max(max[axis],positions[i]);
  }
 }
 const size=max.map((v,i)=>v-min[i]);bounds.set(source,{min,max,size});assert(triangles>1000);
 if(source==='surface_female'){
  assert(size[1]>1.6&&size[1]<1.75,'The surface must cover the whole body in meters.');
  assert(size[0]>.85&&size[0]<1.05,'The arms must remain in the original female reference extent.');
  assert(!part.atlasSpace,'The body must share the internal organs coordinate space.');
 }else{
  assert(size.every(v=>v>.01&&v<.2),'The detail model must have sane scale.');assert(part.atlasSpace);
 }
 console.log(source+': Draco decodificado, '+triangles+' triângulos, extensão válida.');
}
assert.notEqual(data.parts.find(p=>p.id==='EDU_F_vulva').atlasSpace,data.parts.find(p=>p.id==='EDU_F_clitoris').atlasSpace);
const uterus=await io.read(new URL('../dist/models/reproductive_female.glb',import.meta.url).pathname);
const p=uterus.getRoot().listNodes().find(n=>n.getName()==='VH_F_body_of_uterus').getMesh().listPrimitives()[0];
const skin=bounds.get('surface_female');
for(const [i,value] of p.getAttribute('POSITION').getArray().entries())assert(value>=skin.min[i%3]&&value<=skin.max[i%3],'The uterus must remain inside the female body bounds.');
console.log('Corpo e órgãos internos preservam o espaço NIH; detalhes têm vistas independentes.');
