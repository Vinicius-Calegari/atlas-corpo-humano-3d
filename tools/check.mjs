import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
function glbJSON(buffer){assert.equal(buffer.readUInt32LE(0),0x46546c67);assert.equal(buffer.readUInt32LE(8),buffer.length);return JSON.parse(buffer.subarray(20,20+buffer.readUInt32LE(12)).toString());}
for(const [sex,expected] of [['male',3083],['female',264]]){
 const data=JSON.parse(await fs.readFile(path.join(root,'dist/data',sex+'.json'),'utf8'));
 assert.equal(data.parts.length,expected);assert.equal(new Set(data.parts.map(p=>p.id)).size,expected);
 const files=new Map();for(const p of data.parts){assert(data.facts[p.factKey],p.id+' sem ficha');assert(data.facts[p.factKey].function,p.id+' sem função');assert(p.name&&p.system&&p.sourceSystem);if(!files.has(p.sourceSystem)){const g=glbJSON(await fs.readFile(path.join(root,'dist/models',p.sourceSystem+'.glb')));files.set(p.sourceSystem,new Set(g.nodes.map(n=>n.extras?.za_name||n.extras?.name||n.name)));}assert(files.get(p.sourceSystem).has(p.id),p.id+' não corresponde à malha');}
 assert.equal(data.counts.missingProfiles,0);assert.equal(data.counts.withProfiles,expected);
 const actual={};for(const p of data.parts)actual[p.system]=(actual[p.system]||0)+1;assert.deepEqual(data.counts.systems,actual);
 console.log(sex+': '+expected+' estruturas, fichas e nomes de malha correspondentes.');
}
const additional=JSON.parse(await fs.readFile(path.join(root,'src/additional-profiles.json'),'utf8'));
for(const [name,f] of Object.entries(additional)){
 const schema={nerve:['neuralOrigin','course','territory'],node:['location','territory','drainage'],ligament:['attachments','location','components'],organ:['location','components','relations']}[f.kind];
 assert(schema,name+' sem tipo válido');for(const key of schema)assert(f[key]?.length>5,name+': '+key+' vazio');
}
console.log(Object.keys(additional).length+' fichas adicionais com campos do tipo anatômico.');
