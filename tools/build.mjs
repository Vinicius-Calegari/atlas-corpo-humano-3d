import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const readJSON=async name=>JSON.parse(await fs.readFile(path.join(root,'src',name),'utf8'));
const male={sex:'male',parts:await readJSON('parts.json'),facts:await readJSON('facts.json'),counts:await readJSON('counts.json'),credits:await fs.readFile(path.join(root,'src/credits.txt'),'utf8')};
const female=await readJSON('female.json');
await fs.mkdir(path.join(root,'dist/data'),{recursive:true});
for(const [sex,name,data] of [['male','index',male],['female','female',female]]){
 const template=await fs.readFile(path.join(root,'src',sex+'.template.html'),'utf8');
 await fs.writeFile(path.join(root,'dist',name+'.html'),template.replace('__PAYLOAD__',JSON.stringify(data).replaceAll('<','\\u003c')));
 await fs.writeFile(path.join(root,'dist/data',sex+'.json'),JSON.stringify(data));
}
// Draco resolves its defaults with import.meta.url, which must survive bundling.
await build({entryPoints:[path.join(root,'src/viewer.js')],bundle:true,minify:true,format:'esm',target:['es2020'],logOverride:{'empty-import-meta':'error'},outfile:path.join(root,'dist/viewer.js')});
await fs.copyFile(path.join(root,'src/study.js'),path.join(root,'dist/study.js'));
console.log('Atlas e dados de estudo gerados em dist/.');
