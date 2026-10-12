import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';
import vm from 'node:vm';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const html=await fs.readFile(path.join(root,'dist/study.html'),'utf8');const js=await fs.readFile(path.join(root,'dist/study.js'),'utf8');
const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://vinicius-calegari.github.io/atlas-corpo-humano-3d/study.html'});
dom.window.fetch=async url=>({ok:true,json:async()=>JSON.parse(await fs.readFile(path.join(root,'dist',new URL(url).pathname.replace('/atlas-corpo-humano-3d/','')),'utf8'))});
let seed=19;dom.window.Math.random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
const context=dom.getInternalVMContext();new vm.Script(js).runInContext(context);
const current=()=>vm.runInContext('cards[index]',context),$=id=>dom.window.document.getElementById(id);await new Promise(r=>setTimeout(r,50));
assert.equal(dom.window.document.querySelectorAll('[data-system]').length,13);
$('none').click();assert($('flash').disabled);$('all').click();assert(!$('flash').disabled);
$('flash').click();assert($('back').hidden);$('flip').click();assert(!$('back').hidden);$('again').click();
for(let i=1;i<10;i++){$('flip').click();$('known').click();}assert($('review'));$('review').click();assert($('flip'));
$('quiz').click();for(let i=0;i<10;i++){
 const card=current(),choices=dom.window.document.querySelectorAll('[data-answer]');
 assert.equal(choices.length,4);assert.equal(new Set([...choices].map(c=>c.textContent.slice(4))).size,4);
 assert(card.options.every(option=>typeof option.answer==='string'&&option.answer.length>8),'Every choice must have comparable information in the question field.');
 const answerIndex=card.options.findIndex(option=>option.correct===(i%2===0)),chosen=card.options[answerIndex];choices[answerIndex].click();
 assert.equal(dom.window.document.querySelectorAll('.correct').length,1);assert([...choices].every(c=>c.disabled));
 assert(!$('feedback').hidden);assert($('feedback').querySelector('.explanation-correct').textContent.includes(card.name));
 assert($('feedback').querySelector('.explanation-correct blockquote').textContent.includes(card.answer));
 if(!chosen.correct){
  const wrong=$('feedback').querySelector('.explanation-wrong');
  assert(wrong.textContent.includes(chosen.name));assert(wrong.querySelector('blockquote').textContent.includes(chosen.answer));
  assert($('feedback').querySelector('.comparisonTip'));assert.equal($('feedback').querySelectorAll('a').length,2);
  assert($('feedback').querySelector('a').getAttribute('href').includes(encodeURIComponent(chosen.id)));
 }else{assert.equal($('feedback').querySelector('.explanation-wrong'),null);assert.equal($('feedback').querySelectorAll('a').length,1);}
 choices[answerIndex].click();$('next').click();
}assert($('workspace').textContent.includes('Resultado do teste'));assert($('workspace').textContent.includes('5 / 10'));assert($('review'));
$('base').value='female';$('base').dispatchEvent(new dom.window.Event('change'));await new Promise(r=>setTimeout(r,50));assert.equal(dom.window.document.querySelectorAll('[data-system]').length,7);$('flash').click();$('flip').click();assert(!$('back').hidden);
$('quiz').click();const femaleCard=current(),wrongIndex=femaleCard.options.findIndex(option=>!option.correct);
dom.window.document.querySelectorAll('[data-answer]')[wrongIndex].click();
assert($('feedback').querySelector('.explanation-wrong').textContent.includes(femaleCard.options[wrongIndex].name));
assert($('feedback').querySelector('.explanation-correct').textContent.includes(femaleCard.name));
assert([...$('feedback').querySelectorAll('a')].every(link=>link.getAttribute('href').startsWith('./female.html?part=')));
const marked=vm.runInContext('evidence("Nervo mediano (C7-T1)", "Nervo ulnar (C8-T1)")',context);
assert(marked.includes('<mark>mediano</mark>'));assert(marked.includes('<mark>C7</mark>'));assert(!marked.includes('<mark>T1</mark>'));
const hostile=dom.window.document.createElement('div');hostile.innerHTML=vm.runInContext('evidence("<img src=x onerror=boom>", "other")',context);assert.equal(hostile.querySelector('img'),null);
// Equivalent descriptions cannot be presented as distinguishing clues.
const duplicateProfiles=['Movimentação do braço.','MOVIMENTACAO DO BRACO!','Movimentação do braço','Movimentacao  do braco.'].map((description,i)=>({id:'test-'+i,factKey:'test-'+i,name:'Estrutura '+i,system:'reproductive',fact:{function:description}}));
vm.runInContext('profiles='+JSON.stringify(duplicateProfiles),context);$('quiz').click();
assert($('error').textContent.includes('descrições suficientemente distintas'));assert.equal(vm.runInContext('cards.length',context),0);
console.log('Flashcards, acertos, erros, comparação das duas fichas, destaque, links, revisão e ambas as bases verificados.');dom.window.close();
