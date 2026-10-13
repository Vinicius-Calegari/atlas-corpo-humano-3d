import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
import {JSDOM} from 'jsdom';
import {createBiochemistryScene,glycolysisBalance,krebsBalance,betaBalance,relativeHydrogen,hydrogenNanomolar,enzymeIonization,enzymeKinetics} from '../src/biochemistry-models.js';
import {GeneticsRenderer} from '../src/genetics-renderer.js';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const data=JSON.parse(await fs.readFile(path.join(root,'dist/data/biochemistry.json'),'utf8'));
assert.equal(data.topics.length,12);assert.equal(data.cards.length,72);assert.equal(data.questions.length,48);
const topicIds=new Set(data.topics.map(t=>t.id)),bankIds=new Set();
for(const c of [...data.cards,...data.questions]){assert(topicIds.has(c.topic));assert(!bankIds.has(c.id));bankIds.add(c.id);assert(c.prompt.length>10);}
for(const t of data.topics){assert.equal(data.cards.filter(c=>c.topic===t.id).length,6);assert.equal(data.questions.filter(q=>q.topic===t.id).length,4);for(const ref of t.sources)assert(data.sources[ref]);}
for(const q of data.questions){assert.equal(q.choices.length,4);assert.equal(q.choices.filter(c=>c.correct).length,1);assert.equal(new Set(q.choices.map(c=>c.text)).size,4);for(const c of q.choices)assert(c.explanation.length>14);for(const ref of q.sources)assert(data.sources[ref]);}
for(const t of data.topics)for(let step=0;step<t.steps.length;step++){
 const scene=createBiochemistryScene(t.id,{step,cycles:7,carbons:16});assert(scene.shapes.length>0);assert.equal(new Set(scene.targets.map(t=>t.id)).size,scene.targets.length);
 for(const s of scene.shapes){const pts=s.type==='sphere'?[s.p]:s.type==='tube'?[s.a,s.b]:s.points;for(const p of pts)assert(p.length===3&&p.every(Number.isFinite));if(s.r!==undefined)assert(s.r>0&&Number.isFinite(s.r));assert(scene.targets.some(t=>t.id===s.id),t.id+': unknown selection '+s.id);}
}
assert.deepEqual(createBiochemistryScene('carbohydrates').stats.formula,{C:6,H:12,O:6});
assert.deepEqual(createBiochemistryScene('proteins',{amino:'glycine'}).stats.formula,{C:2,H:5,N:1,O:2});
assert.deepEqual(createBiochemistryScene('proteins',{amino:'alanine'}).stats.formula,{C:3,H:7,N:1,O:2});
const relaxed=createBiochemistryScene('muscle',{step:0}).stats,contracted=createBiochemistryScene('muscle',{step:3}).stats;
assert(contracted.sarcomereLength<relaxed.sarcomereLength);assert.equal(relaxed.thinLength,contracted.thinLength);assert.equal(relaxed.thickLength,contracted.thickLength);assert(contracted.crossBridgeAttached);assert(!createBiochemistryScene('muscle',{step:4}).stats.crossBridgeAttached);
const g=glycolysisBalance();assert.equal(g.atpNet,2);assert.equal(g.atpMade-g.atpSpent,g.atpNet);assert.equal(g.carbonsIn,g.pyruvates*g.carbonsPerPyruvate);
assert.deepEqual(krebsBalance(1),{turns:1,nadh:3,fadh2:1,gtp:1,co2:2});assert.deepEqual(krebsBalance(2),{turns:2,nadh:6,fadh2:2,gtp:2,co2:4});
for(const n of [8,12,16,18,20])for(let cycle=0;cycle<=n/2-1;cycle++){const r=betaBalance(n,cycle);assert.equal(r.remainingCarbons+r.acetylCoA*2,n);if(r.complete){assert.equal(r.acetylCoA,n/2);assert.equal(r.done,n/2-1);}else assert.equal(r.remainingCarbons,n-cycle*2);}
assert.equal(betaBalance(16,7).acetylCoA,8);assert.equal(betaBalance(16,6).remainingCarbons,4);assert.throws(()=>betaBalance(15));
assert.deepEqual(createBiochemistryScene('water',{transport:'pump',step:2}).stats.pump,{sodiumOut:3,potassiumIn:2,atp:1});
assert.deepEqual(createBiochemistryScene('oxidative',{step:1}).stats.protonPumpingComplexes,[1,3,4]);
assert(Math.abs(relativeHydrogen(6.4)-10)<1e-10);assert(Math.abs(relativeHydrogen(7.1)-1.9952623)<1e-6);assert(relativeHydrogen(7.8)<1);
assert.equal(enzymeKinetics(0).rate,0);assert.equal(enzymeKinetics(2).rate,50);assert(enzymeKinetics(20).rate<100);assert(enzymeKinetics(20).rate>enzymeKinetics(2).rate);assert(enzymeKinetics(2,'hot').rate<enzymeKinetics(2).rate);assert(enzymeKinetics(2,'cold').rate<enzymeKinetics(2).rate);
assert(Math.abs(hydrogenNanomolar(7.4)-39.810717)<1e-6);assert(Math.abs(hydrogenNanomolar(6.4)/hydrogenNanomolar(7.4)-10)<1e-10);assert(Math.abs(hydrogenNanomolar(8.4)/hydrogenNanomolar(7.4)-.1)<1e-10);
assert.equal(enzymeIonization(6).acidDeprotonated,.5);assert.equal(enzymeIonization(8).basicProtonated,.5);assert.equal(enzymeIonization(7).activityFactor,1);
assert(Math.abs(enzymeKinetics(2,'reference',5).rate-enzymeKinetics(2,'reference',9).rate)<1e-10);
assert(enzymeKinetics(2,'reference',3).rate<.1);assert(enzymeKinetics(2,'reference',11).rate<.1);
for(let ph=3;ph<=11;ph+=.1){const k=enzymeKinetics(2,'reference',ph);assert(Number.isFinite(k.rate));assert(k.vmax<=100.000001);assert(k.vmax>0);}
assert(enzymeKinetics(2,'reference',7.2).rate<enzymeKinetics(2,'reference',7.1).rate);
const view={zoom:1.7,yaw:.9,pitch:.4,fitYaw:-.22,fitPitch:-.07,fit(){},request(){}};
GeneticsRenderer.prototype.setScene.call(view,createBiochemistryScene('acidbase',{ph:6.4}),'acidbase',{preserveView:true});assert.equal(view.zoom,1.7);assert.equal(view.yaw,.9);assert.equal(view.pitch,.4);
const acid=createBiochemistryScene('acidbase',{ph:6.4}),basic=createBiochemistryScene('acidbase',{ph:8.4});assert(acid.shapes.filter(s=>s.id==='hydrogen'&&s.alpha===1).length>basic.shapes.filter(s=>s.id==='hydrogen'&&s.alpha===1).length);assert.notDeepEqual(createBiochemistryScene('enzymes',{enzymePh:5}).shapes,createBiochemistryScene('enzymes',{enzymePh:9}).shapes);

// Actual built page and bundle: all controls, link targets and interactive calculations.
const html=await fs.readFile(path.join(root,'dist/biochemistry.html'),'utf8'),js=await fs.readFile(path.join(root,'dist/biochemistry.js'),'utf8');
const dom=new JSDOM(html,{runScripts:'outside-only',pretendToBeVisual:true,url:'https://example.com/project/biochemistry.html?topic=carbohydrates'});let arcs=0;
const gradient={addColorStop(){}};
const ctx=new Proxy({createRadialGradient:()=>gradient,createLinearGradient:()=>gradient,arc(...args){arcs++;assert(args.every(Number.isFinite));}},{get:(o,k)=>k in o?o[k]:()=>{}});
dom.window.HTMLCanvasElement.prototype.getContext=()=>ctx;dom.window.HTMLCanvasElement.prototype.getBoundingClientRect=()=>({width:720,height:480,left:0,top:0});dom.window.ResizeObserver=class{observe(){}disconnect(){}};dom.window.HTMLElement.prototype.scrollIntoView=()=>{};
const module=new vm.SourceTextModule(js,{context:dom.getInternalVMContext()});await module.link(()=>{throw new Error('Bundle must be self-contained');});await module.evaluate();
const $=id=>dom.window.document.getElementById(id),clickTopic=id=>dom.window.document.querySelector('[data-topic="'+id+'"]').click(),change=(id,value)=>{$(id).value=value;$(id).dispatchEvent(new dom.window.Event('change'));},input=(id,value)=>{$(id).value=value;$(id).dispatchEvent(new dom.window.Event('input'));};
await new Promise(r=>setTimeout(r,35));assert($('error').hidden);assert(arcs>0);
for(const t of data.topics){clickTopic(t.id);assert.equal($('modelTitle').textContent,t.title);assert.equal(new URL(dom.window.location.href).searchParams.get('topic'),t.id);assert($('lesson').querySelector('a').getAttribute('href').startsWith('./study.html?base=biochemistry&topic='+t.id));for(let i=1;i<t.steps.length;i++)$('nextStep').click();if(t.steps.length>1)assert($('nextStep').disabled);assert($('partChooser').options.length>1);change('partChooser',$('partChooser').options[1].value);assert($('partInfo').querySelector('h3'));}
clickTopic('proteins');for(let i=0;i<3;i++)$('prevStep').click();change('amino','glycine');assert($('sceneControls').textContent.includes('Glicina'));
clickTopic('glycolysis');change('fate','lactate');assert($('sceneControls').textContent.includes('NAD⁺'));
clickTopic('krebs');change('turns','2');assert($('sceneControls').textContent.includes('6'));change('intermediate','7');assert($('partInfo').textContent.includes('Oxaloacetato'));
clickTopic('beta');for(let i=0;i<7;i++)$('betaNext').click();assert($('betaNext').disabled);assert($('sceneControls').textContent.includes('última clivagem'));assert.equal($('sceneControls').querySelector('.balance strong').textContent,'8');change('carbons','8');assert(!$('betaNext').disabled);assert($('sceneControls').textContent.includes('Ciclo 0 de 3'));
clickTopic('anabolism');change('synthesis','protein');assert($('sceneControls').textContent.includes('RNA mensageiro'));
clickTopic('water');for(const transport of ['pump','depolarization','calcium','osmosis']){change('transport',transport);assert($('sceneControls').textContent.length>40);}
clickTopic('acidbase');const slider=$('ph');slider.focus();input('ph','7.1');assert.strictEqual($('ph'),slider,'Slider must keep focus and identity while changing.');assert.strictEqual(dom.window.document.activeElement,slider);assert($('phMetrics').textContent.includes('2,00×'));assert($('phReadout').textContent.includes('Acidemia'));assert(!$('phControls').hidden);assert($('phControls').compareDocumentPosition($('biochemistryCanvas'))&dom.window.Node.DOCUMENT_POSITION_FOLLOWING);
for(const ph of ['7.35','7.45']){input('ph',ph);assert($('phReadout').textContent.includes('Faixa arterial típica'));}
dom.window.document.querySelector('[data-ph-preset="6.4"]').click();assert.equal(slider.value,'6.4');assert($('phMetrics').textContent.includes('10,00×'));assert($('phFeedback').textContent.includes('capta H⁺'));dom.window.document.querySelector('[data-ph-preset="8.4"]').click();assert($('phMetrics').textContent.includes('0,10×'));assert($('phReadout').textContent.includes('Alcalemia'));dom.window.document.querySelector('[data-ph-preset="7.4"]').click();assert($('phMetrics').textContent.includes('1,00×'));
dom.window.document.querySelector('[data-ph-topic="enzymes"]').click();const enzymePh=$('enzymePh');enzymePh.focus();input('enzymePh','5');assert.strictEqual($('enzymePh'),enzymePh);assert.strictEqual(dom.window.document.activeElement,enzymePh);assert($('phFeedback').textContent.includes('AH'));assert($('phMetrics').textContent.includes('11,0%'));input('enzymePh','9');assert($('phFeedback').textContent.includes('predomina B'));dom.window.document.querySelector('[data-ph-preset="7"]').click();assert($('phMetrics').textContent.includes('100,0%'));
const substrate=$('substrate');input('substrate','4');assert.strictEqual($('substrate'),substrate);assert($('enzymeReadout').textContent.includes('66,7'));assert($('enzymePlot').querySelector('svg'));change('temperature','hot');assert($('enzymeReadout').textContent.includes('5,0'));input('enzymePh','5');assert($('phFeedback').textContent.includes('condição térmica'));clickTopic('carbohydrates');assert($('phControls').hidden);$('openPh').click();assert.equal($('modelTitle').textContent,'Equilíbrio ácido-base');assert.equal($('ph').value,'7.4');clickTopic('enzymes');assert.equal($('enzymePh').value,'5');
$('sideView').click();$('topView').click();$('zoomIn').click();$('zoomOut').click();$('resetView').click();$('spin').click();$('spin').click();await new Promise(r=>setTimeout(r,35));assert($('error').hidden);dom.window.close();

// Study integration: a topic-specific session has four questions, explanations and correct review cards.
const studyHtml=await fs.readFile(path.join(root,'dist/study.html'),'utf8'),studyJs=await fs.readFile(path.join(root,'dist/study.js'),'utf8');
for(const topic of ['muscle','beta','enzymes']){
 const d=new JSDOM(studyHtml,{runScripts:'outside-only',url:'https://example.com/project/study.html?base=biochemistry&topic='+topic+'&mode=quiz'}),requests=[];
 d.window.fetch=async url=>{requests.push(url);return {ok:true,json:async()=>data};};const context=d.getInternalVMContext();new vm.Script(studyJs).runInContext(context);await new Promise(r=>setTimeout(r,30));const $=id=>d.window.document.getElementById(id);
 assert.equal(requests[0],'https://example.com/project/data/biochemistry.json');assert.equal($('categoryLegend').textContent,'Temas de bioquímica');assert.equal(d.window.document.querySelectorAll('[data-system]').length,12);assert.equal(d.window.document.querySelectorAll('[data-system]:checked').length,1);assert.equal(vm.runInContext('cards.length',context),4);
 for(let i=0;i<4;i++){const c=vm.runInContext('cards[index]',context),wrong=c.options.findIndex(o=>!o.correct);d.window.document.querySelectorAll('[data-answer]')[wrong].click();assert($('feedback').querySelector('.explanation-wrong').textContent.includes(c.options[wrong].explanation));assert($('feedback').querySelector('.explanation-correct').textContent.includes(c.options.find(o=>o.correct).explanation));assert.equal($('feedback').querySelector('a').getAttribute('href'),'./biochemistry.html?topic='+topic);assert([...d.window.document.querySelectorAll('[data-answer]')].every(b=>b.disabled));$('next').click();}
 assert($('workspace').textContent.includes('0 / 4'));assert.equal(JSON.parse(d.window.localStorage.getItem('atlas-study-last')).base,'biochemistry');$('review').click();assert($('back').hidden);$('flip').click();const c=vm.runInContext('cards[index]',context);assert($('back').textContent.includes(c.choices.find(o=>o.correct).text));assert($('workspace').querySelector('a').getAttribute('href').startsWith('./biochemistry.html?topic='));
 $('none').click();assert($('flash').disabled&&$('quiz').disabled);$('all').click();assert($('pool').textContent.includes('72 flashcards e 48 questões'));$('flash').click();$('flip').click();assert(!$('back').hidden);$('again').click();d.window.close();
}
console.log('Bioquímica: 12 cenas, fórmulas, deslizamento, balanços, transporte, pH, cinética, controles, 72 cartões e 48 questões com revisão verificados.');
