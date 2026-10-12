import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';
import {JSDOM} from 'jsdom';
import {createAnatomySearch,normalizeSearch} from '../src/anatomy-search.js';
import {createSearchSuggestions} from '../src/search-suggestions.js';

const male=JSON.parse(await fs.readFile(new URL('../dist/data/male.json',import.meta.url)));
const female=JSON.parse(await fs.readFile(new URL('../dist/data/female.json',import.meta.url)));
const search=createAnatomySearch(male.parts),femaleSearch=createAnatomySearch(female.parts);
const ids=(q,system)=>search(q,system).map(m=>m.part.id);
for(const query of ['fêmur','FEMUR','fem','femr','femru','osso da coxa']){
 assert.deepEqual(new Set(ids(query).slice(0,2)),new Set(['Femur.l','Femur.r']),query+' must put the femur itself first');
}
assert.equal(ids('femur dir')[0],'Femur.r');
assert.equal(ids('rotula')[0].replace(/\.[lr]$/,''),'Patella');
assert.equal(ids('peronio')[0].replace(/\.[lr]$/,''),'Fibula');
assert.equal(ids('omoplata')[0].replace(/\.[lr]$/,''),'Scapula');
assert(search('bicps').slice(0,6).some(m=>normalizeSearch(m.part.name).includes('biceps')));
assert(search('clavik').slice(0,6).some(m=>m.part.id.startsWith('Clavicle.')));
assert(search('corasao').slice(0,6).some(m=>normalizeSearch(m.part.name).includes('coracao')));
assert(search('de').some(m=>/deltoid/i.test(m.part.id)),'Short fragments must remain usable even when they resemble a stop word.');
assert(search('rins').slice(0,2).every(m=>m.part.id.startsWith('Kidney.')));
assert(search('fem','muscular').length>0);
assert(search('fem','muscular').every(m=>m.part.system==='muscular'));
assert.equal(search('').length,male.parts.length);
assert.equal(search('zzzzzzzzzz').length,0,'Do not invent suggestions for unrelated text.');
assert.equal(search('---').length,0);
assert.equal(search('femur esquerdo', 'reproductive').length,0);
assert(femaleSearch('utreo').slice(0,6).some(m=>normalizeSearch(m.part.name).includes('utero')));
assert(femaleSearch('trompa').slice(0,6).some(m=>normalizeSearch(m.part.name).includes('tuba uterina')));
assert(femaleSearch('rins').some(m=>m.part.system==='urinary'));
assert(!femaleSearch('femur').some(m=>m.part.id.startsWith('Femur.')),'Suggestions may only use the selected base inventory.');

const dom=new JSDOM('<input id="search" role="combobox" aria-expanded="false" aria-controls="suggestions"><div id="suggestions" role="listbox" hidden></div>');
try{
 const {window}=dom,input=window.document.getElementById('search'),listbox=window.document.getElementById('suggestions'),selected=[];
 let matches=[],controller;
 const refresh=()=>{matches=search(input.value);controller.update(matches);};
 controller=createSearchSuggestions({input,listbox,onQueryChange:refresh,onSelect:id=>selected.push(id),categoryText:p=>p.system});
 const key=value=>input.dispatchEvent(new window.KeyboardEvent('keydown',{key:value,bubbles:true,cancelable:true}));
 const type=value=>{input.value=value;input.dispatchEvent(new window.Event('input',{bubbles:true}));};
 input.focus();type('femr');key('ArrowDown');
 assert.equal(listbox.hidden,false);assert.equal(input.getAttribute('aria-expanded'),'true');
 assert.equal(listbox.children.length,Math.min(6,matches.length));
 assert.equal(input.getAttribute('aria-activedescendant'),listbox.children[0].id);
 key('ArrowDown');const expected=matches[1].part;key('Enter');
 assert.equal(selected.at(-1),expected.id);assert.equal(input.value,expected.name);
 assert.equal(listbox.hidden,true);assert.equal(input.getAttribute('aria-expanded'),'false');
 assert.equal(input.hasAttribute('aria-activedescendant'),false);
 type('rotula');key('ArrowDown');
 assert(matches[0].part.id.startsWith('Patella.'));
 const option=listbox.children[0],pointer=new window.Event('pointerdown',{bubbles:true,cancelable:true});option.dispatchEvent(pointer);
 assert.equal(pointer.defaultPrevented,true);option.click();assert(selected.at(-1).startsWith('Patella.'));
 type('bicps');key('Escape');await new Promise(resolve=>setTimeout(resolve,120));
 assert.equal(listbox.hidden,true,'Escape must not be undone by a queued input update.');
 type('utero');key('ArrowDown');input.blur();assert.equal(listbox.hidden,true);
 input.focus();type('');key('ArrowDown');assert.equal(listbox.hidden,true);
 type('fem');await new Promise(resolve=>setTimeout(resolve,120));assert.equal(listbox.hidden,false,'Typing must show suggestions without pressing a key.');
 controller.update([{part:{id:'safe',name:'<img src=x onerror="boom">',system:'skeletal'}}]);
 assert.equal(listbox.querySelector('img'),null,'Names must be escaped in suggestion markup.');
}finally{dom.window.close();}
const cold=createAnatomySearch(male.parts),samples=[];
for(const query of ['nervo median','bicps braqu','femur esquerdo','clavikula','arteria carotda']){const start=performance.now();cold(query);samples.push(performance.now()-start);}
console.log('Busca: fragmentos, acentos, erros, transposições, nomes alternativos, filtros e sugestões por teclado passaram.');
console.log('Tempo de consulta sobre 3.083 estruturas: '+samples.map(t=>t.toFixed(1)+' ms').join(', '));
