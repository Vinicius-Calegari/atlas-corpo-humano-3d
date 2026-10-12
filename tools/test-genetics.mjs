import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';
import vm from 'node:vm';
import {createScene,complement,translate,mutation,punnett} from '../src/genetics-models.js';
import {rotatePoint,perspective} from '../src/genetics-renderer.js';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const data=JSON.parse(await fs.readFile(path.join(root,'dist/data/genetics.json'),'utf8'));
assert.equal(data.topics.length,8);assert.equal(data.cards.length,48);assert.equal(data.questions.length,32);
const ids=new Set(data.topics.map(t=>t.id)),bankIds=new Set();
for(const item of [...data.cards,...data.questions]){assert(ids.has(item.topic));assert(!bankIds.has(item.id));bankIds.add(item.id);assert(item.prompt.length>8);}
for(const q of data.questions){assert.equal(q.choices.length,4);assert.equal(q.choices.filter(c=>c.correct).length,1);assert.equal(new Set(q.choices.map(c=>c.text)).size,4);for(const c of q.choices)assert(c.explanation.length>15);for(const s of q.sources)assert(data.sources[s]);}
for(const t of data.topics){assert.equal(data.cards.filter(c=>c.topic===t.id).length,6);assert.equal(data.questions.filter(q=>q.topic===t.id).length,4);for(const s of t.sources)assert(data.sources[s]);}
assert.equal(complement('ATGC'),'TACG');
assert.deepEqual(translate('AUGGAACUGUAA').map(x=>x.label),['Met','Glu','Leu','Parada']);
assert.deepEqual(translate('ATGGAACTGTAA').map(x=>x.amino),['M','E','L','*']);
assert.equal(translate('GAG')[0].amino,'E');assert.equal(translate('GCA')[0].amino,'A');
for(const stop of ['TAA','TAG','TGA'])assert.equal(translate(stop)[0].amino,'*');
assert.deepEqual(mutation('synonymous').translated.map(x=>x.amino),['M','E','L','*']);
assert.deepEqual(mutation('missense').translated.map(x=>x.amino),['M','A','L','*']);
assert.deepEqual(mutation('nonsense').translated.map(x=>x.amino),['M','*']);
assert.equal(mutation('insertion').sequence.length,13);assert.deepEqual(mutation('insertion').translated.map(x=>x.amino),['M','R','T','V']);
assert.equal(mutation('deletion').sequence.length,11);assert.deepEqual(mutation('deletion').translated.map(x=>x.amino),['M','N','C']);
assert.deepEqual(mutation('inframe').translated.map(x=>x.amino),['M','L','*']);
assert.equal(punnett('dominant','Aa','aa').affected,50);
assert.deepEqual(punnett('recessive','Aa','Aa').cells.map(c=>c.genotype),['AA','Aa','Aa','aa']);
assert.equal(punnett('recessive','Aa','Aa').affected,25);assert.equal(punnett('recessive','Aa','Aa').carrier,50);
assert.equal(punnett('recessive','aa','aa').affected,100);
const linked=punnett('xlinked','XDXd','XDY');assert.equal(linked.affected,25);assert.equal(linked.xyAffected,50);assert.equal(linked.xxHeterozygous,50);
const paternal=punnett('xlinked','XDXD','XdY');assert(paternal.cells.filter(c=>c.xy).every(c=>c.genotype==='XDY'));assert(paternal.cells.filter(c=>!c.xy).every(c=>c.kind==='carrier'));
for(const pattern of ['dominant','recessive','xlinked'])for(const mother of pattern==='xlinked'?['XDXD','XDXd','XdXd']:['AA','Aa','aa'])for(const father of pattern==='xlinked'?['XDY','XdY']:['AA','Aa','aa']){const r=punnett(pattern,mother,father);assert.equal(r.cells.length,4);assert.equal(r.affected+r.carrier+r.unaffected,100);assert(r.cells.every(c=>c.probability===25));}
for(const t of data.topics)for(let step=0;step<t.steps.length;step++){
 const scene=createScene(t.id,{step,variant:'insertion',trisomy:'21'});assert(scene.shapes.length>0);assert.equal(new Set(scene.targets.map(x=>x.id)).size,scene.targets.length);
 for(const s of scene.shapes){const points=s.type==='sphere'?[s.p]:s.type==='tube'?[s.a,s.b]:s.points;for(const p of points)assert(p.length===3&&p.every(Number.isFinite));if(s.r!==undefined)assert(s.r>0&&Number.isFinite(s.r));assert(scene.targets.some(t=>t.id===s.id),t.id+' '+s.id+' cannot be explored');}
}
const copied=createScene('replication',{step:3});assert.deepEqual(copied.stats.daughters,[{parentalStrands:1,newStrands:1},{parentalStrands:1,newStrands:1}]);
for(const sex of ['XX','XY'])for(const trisomy of ['0','13','18','21']){const scene=createScene('karyotype',{trisomy,sex});assert.equal(scene.stats.chromosomeCount,trisomy==='0'?46:47);assert.equal(scene.shapes.filter(s=>s.type==='tube').length,(trisomy==='0'?46:47)*4);if(trisomy!=='0')assert.equal(scene.shapes.filter(s=>s.id==='chr-'+trisomy&&s.type==='tube').length,12);}
const rotated=rotatePoint([1,0,0],Math.PI/2,0);assert(Math.abs(rotated[0])<1e-10);assert(Math.abs(rotated[2]+1)<1e-10);assert(perspective([1,0,1],10).x>perspective([1,0,-1],10).x);

// Execute the actual published bundle, including all eight scene controls.
const html=await fs.readFile(path.join(root,'dist/genetics.html'),'utf8'),js=await fs.readFile(path.join(root,'dist/genetics.js'),'utf8');
const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://example.com/atlas/genetics.html?topic=dna',pretendToBeVisual:true});
let arcs=0;
const gradient={addColorStop(){}};
const ctx=new Proxy({createRadialGradient:()=>gradient,createLinearGradient:()=>gradient,arc(...args){arcs++;assert(args.every(Number.isFinite));}},{get:(obj,key)=>key in obj?obj[key]:()=>{}});
dom.window.HTMLCanvasElement.prototype.getContext=()=>ctx;
dom.window.HTMLCanvasElement.prototype.getBoundingClientRect=()=>({width:720,height:480,left:0,top:0});
dom.window.ResizeObserver=class{observe(){}disconnect(){}};
const context=dom.getInternalVMContext();const module=new vm.SourceTextModule(js,{context});await module.link(()=>{throw new Error('Bundle must be self-contained');});await module.evaluate();
const $=id=>dom.window.document.getElementById(id),clickTopic=id=>dom.window.document.querySelector('[data-topic="'+id+'"]').click(),change=(id,value)=>{$(id).value=value;$(id).dispatchEvent(new dom.window.Event('change'));};
await new Promise(r=>setTimeout(r,35));assert($('error').hidden);assert(arcs>0);assert.equal(dom.window.document.querySelectorAll('[data-topic]').length,8);
for(const t of data.topics){clickTopic(t.id);assert.equal($('modelTitle').textContent,t.title);assert(new URL(dom.window.location.href).searchParams.get('topic')===t.id);assert($('lesson').querySelector('a').getAttribute('href').includes('base=genetics&topic='+t.id));for(let i=1;i<t.steps.length;i++)$('nextStep').click();if(t.steps.length>1)assert($('nextStep').disabled);assert($('partChooser').options.length>1);change('partChooser',$('partChooser').options[1].value);assert($('partInfo').querySelector('h3'));}
clickTopic('mutations');change('variant','nonsense');assert($('sceneControls').textContent.includes('parada antes'));assert($('sceneControls').textContent.includes('Met → Parada'));
clickTopic('karyotype');change('trisomy','18');assert($('sceneControls').textContent.includes('47 cromossomos'));assert($('sceneControls').textContent.includes('Edwards'));change('sexChromosomes','XY');assert([...$('partChooser').options].some(o=>o.textContent.includes('XY')));
clickTopic('inheritance');change('pattern','dominant');assert.equal($('sceneControls').querySelector('.probabilities strong').textContent,'50%');change('pattern','xlinked');assert($('sceneControls').textContent.includes('Entre XY: 50%'));change('mother','XDXD');assert($('sceneControls').textContent.includes('Entre XY: 0%'));
$('sideView').click();$('topView').click();$('zoomIn').click();$('zoomOut').click();$('resetView').click();$('spin').click();assert.equal($('spin').getAttribute('aria-pressed'),'true');$('spin').click();
await new Promise(r=>setTimeout(r,35));assert($('error').hidden);dom.window.close();
console.log('8 cenas 3D, coordenadas, cariótipos, código genético, variantes, probabilidades e controles do bundle verificados.');
