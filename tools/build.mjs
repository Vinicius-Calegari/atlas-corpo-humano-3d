import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const readJSON=async name=>JSON.parse(await fs.readFile(path.join(root,'src',name),'utf8'));
const male={sex:'male',parts:await readJSON('parts.json'),facts:await readJSON('facts.json'),counts:await readJSON('counts.json'),credits:await fs.readFile(path.join(root,'src/credits.txt'),'utf8')};
const female=await readJSON('female.json');
const supplement=await readJSON('female-supplement.json');
female.parts.push(...supplement.parts);Object.assign(female.facts,supplement.facts);
female.credits+='\n\n'+supplement.credits;
female.counts={...female.counts,parts:female.parts.length,withProfiles:female.parts.filter(p=>female.facts[p.factKey]).length,missingProfiles:female.parts.filter(p=>!female.facts[p.factKey]).length,profiles:Object.keys(female.facts).length,expandedProfiles:female.counts.expandedProfiles+Object.keys(supplement.facts).length,version:'4.1'};
female.counts.systems={};for(const p of female.parts)female.counts.systems[p.system]=(female.counts.systems[p.system]||0)+1;
for(const p of male.parts){
 const names={'Glans penis':'Glande do pênis','Testis.l':'Testículo — lado esquerdo','Testis.r':'Testículo — lado direito','Ductus deferens.l':'Ducto deferente — lado esquerdo','Ductus deferens.r':'Ducto deferente — lado direito'};
 if(names[p.id])p.name=names[p.id];
}
for(const p of female.parts){if(p.id==='VH_F_external_cervical_os')p.name='Orifício externo do colo do útero';if(p.id==='VH_F_internal_cervical_os')p.name='Orifício interno do colo do útero';}
await fs.mkdir(path.join(root,'dist/data'),{recursive:true});
for(const [sex,name,data] of [['male','index',male],['female','female',female]]){
 const template=await fs.readFile(path.join(root,'src',sex+'.template.html'),'utf8');
 await fs.writeFile(path.join(root,'dist',name+'.html'),template.replace('__PAYLOAD__',JSON.stringify(data).replaceAll('<','\\u003c')).replace('__PART_COUNT__',data.counts.parts.toLocaleString('pt-BR')));
 await fs.writeFile(path.join(root,'dist/data',sex+'.json'),JSON.stringify(data));
}
// Draco resolves its defaults with import.meta.url, which must survive bundling.
await build({entryPoints:[path.join(root,'src/viewer.js')],bundle:true,minify:true,format:'esm',target:['es2020'],logOverride:{'empty-import-meta':'error'},outfile:path.join(root,'dist/viewer.js')});
await fs.copyFile(path.join(root,'src/study.js'),path.join(root,'dist/study.js'));
await build({entryPoints:[path.join(root,'src/odontology-viewer.js')],bundle:true,minify:true,format:'esm',target:['es2020'],outfile:path.join(root,'dist/odontology-viewer.js')});
const genetics=await readJSON('genetics.json');
const geneticsTemplate=await fs.readFile(path.join(root,'src/genetics.template.html'),'utf8');
await fs.writeFile(path.join(root,'dist/genetics.html'),geneticsTemplate.replace('__GENETICS_PAYLOAD__',JSON.stringify(genetics).replaceAll('<','\\u003c')));
await fs.writeFile(path.join(root,'dist/data/genetics.json'),JSON.stringify(genetics));
await build({entryPoints:[path.join(root,'src/genetics-viewer.js')],bundle:true,minify:true,format:'esm',target:['es2020'],outfile:path.join(root,'dist/genetics.js')});
const biochemistry=await readJSON('biochemistry.json');
const biochemistryTemplate=await fs.readFile(path.join(root,'src/biochemistry.template.html'),'utf8');
await fs.writeFile(path.join(root,'dist/biochemistry.html'),biochemistryTemplate.replace('__BIOCHEMISTRY_PAYLOAD__',JSON.stringify(biochemistry).replaceAll('<','\\u003c')));
await fs.writeFile(path.join(root,'dist/data/biochemistry.json'),JSON.stringify(biochemistry));
await build({entryPoints:[path.join(root,'src/biochemistry-viewer.js')],bundle:true,minify:true,format:'esm',target:['es2020'],outfile:path.join(root,'dist/biochemistry.js')});
for(const name of ['study','bone-repair','odontology'])await fs.copyFile(path.join(root,'src',name+'.template.html'),path.join(root,'dist',name+'.html'));
await fs.cp(path.join(root,'src/assets'),path.join(root,'dist/assets'),{recursive:true});
await fs.copyFile(path.join(root,'src/start-atlas.sh'),path.join(root,'dist/start-atlas.sh'));
await fs.copyFile(path.join(root,'src/assets/favicon.ico'),path.join(root,'dist/favicon.ico'));
await fs.writeFile(path.join(root,'dist/.atlas-built-release'),JSON.parse(await fs.readFile(path.join(root,'package.json'),'utf8')).version+'\n');
console.log('Atlas e dados de estudo gerados em dist/.');
