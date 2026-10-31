import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';
import {localizeAnatomicalParts} from '../src/anatomical-names-ptbr.js';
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
// Traduza os títulos de anatomia ANTES de gerar o Atlas, o estudo e a odontologia.
// Os campos id, base e latin permanecem intactos para preservar busca técnica e IDs das malhas.
localizeAnatomicalParts(male.parts);
localizeAnatomicalParts(female.parts);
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
// Os arquivos GLB originais já incluem dentes, face, ossos, nervos e músculos.
// Selecionamos somente estruturas existentes com IDs verificados no parts.json.
const dentalRules=[
 ['teeth','skeletal',/^(?:Upper|Lower) (?:canine|first molar tooth|second molar tooth|first premolar|second premolar|lateral incisor|medial incisor)$/i],
 ['bones','skeletal',/^(?:Mandible|Maxilla|Zygomatic bone|Nasal bone|Palatine bone|Vomer|Sphenoid bone|Temporal bone|Frontal bone|Ethmoid bone|Lacrimal bone|Inferior nasal concha bone|Hyoid bone|Occipital bone)$/i],
 ['atm','joints',/(?:temporomandibular joint|sphenomandibular ligament|stylomandibular ligament)/i],
 ['muscles','muscular',/(?:masseter|pterygoid muscle|temporalis muscle|mylohyoid muscle|geniohyoid muscle|buccinator muscle|orbicularis oris|levator labii|depressor labii|digastric muscle|zygomaticus (?:major|minor)|mentalis muscle|stylohyoid muscle|palatoglossus|genioglossus|hyoglossus)/i],
 ['nerves','nervous',/(?:trigeminal nerve|mandibular nerve|maxillary nerve|ophthalmic nerve|inferior alveolar nerve|lingual nerve|mental nerve|infraorbital nerve|superior alveolar|buccal nerve|auriculotemporal nerve|greater palatine nerve|nasopalatine nerve|mylohyoid nerve|facial nerve \(VII\)|chorda tympani|hypoglossal nerve|glossopharyngeal nerve|masseteric nerve)/i],
 ['vessels','cardiovascular',/(?:maxillary artery|inferior alveolar artery|posterior superior alveolar artery|facial artery|facial vein|lingual artery|sphenopalatine artery|greater palatine artery|superficial temporal artery|deep temporal artery|retromandibular vein|mental branch of inferior alveolar artery|transverse facial artery)/i],
 ['glands','visceral',/(?:parotid|submandibular|sublingual|tongue)/i],
 ['face','regional',/^(?:auricular region|buccal region|infra-orbital region|mental region|nasal region|oral region|orbital region|temporal region|zygomatic region|forehead|frontal region|hairs of head|hairs of eyebrow|labial commissure|philtrum|tubercle of upper lip)$/i]
];
const dentalToothPosition=[
 ['medial incisor',1],['lateral incisor',2],['canine',3],
 ['first premolar',4],['second premolar',5],['first molar tooth',6],['second molar tooth',7]
];
const dentalParts=male.parts.flatMap(p=>{
 const rule=dentalRules.find(([,source,regex])=>p.sourceSystem===source&&regex.test(p.base));
 if(!rule)return [];
 let fdi=null;
 if(rule[0]==='teeth'){
  const position=dentalToothPosition.find(([name])=>p.base.toLowerCase().includes(name))?.[1];
  const right=p.id.endsWith('.r');
  const upper=p.base.startsWith('Upper ');
  fdi=(upper?(right?1:2):(right?4:3))*10+position;
 }
 return [{id:p.id,name:p.name,base:p.base,latin:p.latin,sourceSystem:p.sourceSystem,category:rule[0],fdi,fact:male.facts[p.factKey]||null}];
});
const dentalPayload={version:'5.0',parts:dentalParts,source:'Z-Anatomy / BodyParts3D',model:'macroscopic',geometryValidation:'existing named meshes; not independently clinically reviewed'};
const dentalTemplate=await fs.readFile(path.join(root,'src/odontology.template.html'),'utf8');
await fs.writeFile(path.join(root,'dist/odontology.html'),dentalTemplate.replace('__DENTAL_PAYLOAD__',JSON.stringify(dentalPayload).replaceAll('<','\\u003c')));
await fs.writeFile(path.join(root,'dist/data/odontology.json'),JSON.stringify(dentalPayload));
console.log('Odontologia: '+dentalParts.length+' estruturas reais catalogadas, '+dentalParts.filter(p=>p.fdi).length+' dentes permanentes com malha 3D.');

for(const name of ['study','bone-repair'])await fs.copyFile(path.join(root,'src',name+'.template.html'),path.join(root,'dist',name+'.html'));

await fs.cp(path.join(root,'src/assets'),path.join(root,'dist/assets'),{recursive:true});
await fs.copyFile(path.join(root,'src/start-atlas.sh'),path.join(root,'dist/start-atlas.sh'));
await fs.copyFile(path.join(root,'src/assets/favicon.ico'),path.join(root,'dist/favicon.ico'));
await fs.writeFile(path.join(root,'dist/.atlas-built-release'),JSON.parse(await fs.readFile(path.join(root,'package.json'),'utf8')).version+'\n');
console.log('Atlas e dados de estudo gerados em dist/.');
