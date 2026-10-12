import {createScene,mutation,originalDNA,punnett,translate,colors} from './genetics-models.js';
import {GeneticsRenderer} from './genetics-renderer.js';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const data=JSON.parse($('geneticsPayload').textContent);
const settings=new Map();let topic,scene,renderer;
function initialState(id){return {step:0,variant:'synonymous',trisomy:'0',sex:'XX',pattern:'recessive',mother:'Aa',father:'Aa'};}
const state=()=>settings.get(topic.id);
const displayAllele=s=>s.replaceAll('XD','Xᴰ').replaceAll('Xd','Xᵈ');
const sequenceText=s=>(s.match(/.{1,3}/g)||[]).join(' ');
function sourceLinks(ids){return ids.map(id=>data.sources[id]).filter(Boolean).map(s=>'<a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.label)+' ↗</a>').join('');}
function chooseTopic(id,updateURL=true){
 topic=data.topics.find(t=>t.id===id)||data.topics[0];if(!settings.has(topic.id))settings.set(topic.id,initialState(topic.id));
 document.querySelectorAll('[data-topic]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===topic.id)));
 $('groupLabel').textContent=topic.group;$('modelTitle').textContent=topic.title;$('geneticsCanvas').setAttribute('aria-label','Modelo 3D de '+topic.title+'. Arraste para girar; setas giram, + e − ajustam o zoom; 0 restaura a vista.');
 const lessonURL='./study.html?base=genetics&topic='+encodeURIComponent(topic.id);
 $('lesson').innerHTML='<p class="eyebrow">'+esc(topic.subtitle)+'</p><h2>'+esc(topic.title)+'</h2><p class="summary">'+esc(topic.intro)+'</p><ul>'+topic.points.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul><div class="callout"><h3>Conexão com a Fisioterapia</h3><p>'+esc(topic.clinic)+'</p></div><div class="exam"><strong>Para lembrar na prova</strong><p>'+esc(topic.exam)+'</p></div><div class="lessonActions"><a class="primary" href="'+lessonURL+'&mode=flash">Flashcards deste tema</a><a href="'+lessonURL+'&mode=quiz">Testar este tema ↗</a></div><section class="partPanel"><label for="partChooser">Explore uma estrutura</label><select id="partChooser"></select><div id="partInfo" aria-live="polite"></div></section><details class="sourceLinks"><summary>Fontes para conferir e aprofundar</summary>'+sourceLinks(topic.sources)+'</details>';
 updateControls();updateScene();
 if(updateURL){const url=new URL(location.href);url.searchParams.set('topic',topic.id);history.replaceState(null,'',url);}
}
function updateScene(){
 scene=createScene(topic.id,state());renderer?.setScene(scene,topic.id);
 $('partChooser').innerHTML='<option value="">Selecione ou toque no modelo</option>'+scene.targets.map(t=>'<option value="'+esc(t.id)+'">'+esc(t.label)+'</option>').join('');
 $('partChooser').onchange=()=>selectPart($('partChooser').value);
 $('partInfo').innerHTML='<p style="margin-top:10px">Escolha uma estrutura para entender seu papel.</p>';
}
function selectPart(id){
 const target=scene.targets.find(t=>t.id===id);if(!target){renderer?.select(null);return;}
 const component=topic.components[id],label=component?.[0]||target.label,body=target.body||component?.[1]||topic.components.chromosome?.[1]||'';
 $('partChooser').value=id;$('partInfo').innerHTML='<h3>'+esc(label)+'</h3><p>'+esc(body)+'</p>';renderer?.select(id);
}
function updateControls(){
 const s=state();let html='';
 if(topic.steps.length>1){html='<div class="stepBar"><button id="prevStep" aria-label="Etapa anterior" '+(s.step===0?'disabled':'')+'>←</button><p><span class="activeStep">Etapa '+(s.step+1)+' de '+topic.steps.length+'</span><strong>'+esc(topic.steps[s.step])+'</strong></p><button id="nextStep" aria-label="Próxima etapa" '+(s.step===topic.steps.length-1?'disabled':'')+'>→</button></div>';}
 if(topic.id==='dna')html+='<div class="legend">'+Object.entries({A:colors.A,T:colors.T,G:colors.G,C:colors.C}).map(([base,color])=>'<span style="--swatch:'+color+'">'+base+'</span>').join('')+'</div>';
 if(topic.id==='replication')html+='<div class="legend"><span style="--swatch:'+colors.blue+'">Fita parental</span><span style="--swatch:'+colors.gold+'">Fita nova</span></div>';
 if(topic.id==='expression')html+='<div class="sequence">DNA 5′ '+sequenceText(originalDNA)+' 3′<br>RNA 5′ '+sequenceText(originalDNA.replaceAll('T','U'))+' 3′<br>Met → Glu → Leu → parada</div>';
 if(topic.id==='mutations'){
  const m=mutation(s.variant);html='<div class="controlRow"><label for="variant">Tipo de variante<select id="variant">'+['original','synonymous','missense','nonsense','insertion','deletion','inframe'].map(id=>'<option value="'+id+'" '+(s.variant===id?'selected':'')+'>'+esc(mutation(id).label)+'</option>').join('')+'</select></label></div><p class="scenarioText">'+esc(m.description)+'</p><div class="sequence">Original: '+sequenceText(originalDNA)+'<br>Alterado: '+sequenceText(m.sequence)+'<br>Resultado: '+m.translated.map(a=>a.label).join(' → ')+'</div><p class="scenarioText">Fragmento didático no código padrão. Em frameshift, a sequência exibida é parcial e pode terminar sem um códon de parada.</p>';
 }
 if(topic.id==='karyotype'){
  const variants={'0':'Arranjo típico','21':'Down · trissomia 21','18':'Edwards · trissomia 18','13':'Patau · trissomia 13'};
  html='<div class="controlRow"><label for="trisomy">Cenário cromossômico<select id="trisomy">'+Object.entries(variants).map(([id,label])=>'<option value="'+id+'" '+(s.trisomy===id?'selected':'')+'>'+label+'</option>').join('')+'</select></label><label for="sexChromosomes">Cromossomos sexuais<select id="sexChromosomes"><option value="XX" '+(s.sex==='XX'?'selected':'')+'>XX</option><option value="XY" '+(s.sex==='XY'?'selected':'')+'>XY</option></select></label></div><p class="scenarioText"><strong>'+(s.trisomy==='0'?'46':'47')+' cromossomos</strong> · '+esc(variants[s.trisomy])+'. '+(s.trisomy==='0'?'22 pares autossômicos e '+s.sex+'.':'A cópia adicional do cromossomo '+s.trisomy+' está em dourado.')+'</p><p class="scenarioText">Tamanhos e bandas simplificados. Estas vistas não representam formas em mosaico ou por translocação.</p>';
 }
 if(topic.id==='inheritance'){
  const patterns={dominant:'Autossômica dominante',recessive:'Autossômica recessiva',xlinked:'Ligada ao X recessiva'},r=punnett(s.pattern,s.mother,s.father),mothers=s.pattern==='xlinked'?['XDXD','XDXd','XdXd']:['AA','Aa','aa'],fathers=s.pattern==='xlinked'?['XDY','XdY']:['AA','Aa','aa'];
  const select=(id,label,options,val)=>'<label for="'+id+'">'+label+'<select id="'+id+'">'+options.map(value=>'<option value="'+value+'" '+(val===value?'selected':'')+'>'+displayAllele(value)+'</option>').join('')+'</select></label>';
  html='<div class="controlRow"><label for="pattern">Padrão de herança<select id="pattern">'+Object.entries(patterns).map(([id,label])=>'<option value="'+id+'" '+(s.pattern===id?'selected':'')+'>'+label+'</option>').join('')+'</select></label></div><div class="controlRow">'+select('mother','Genótipo materno',mothers,r.mother)+select('father','Genótipo paterno',fathers,r.father)+'</div><table class="punnettTable"><caption class="screenReader">Combinações de gametas, cada célula com probabilidade de 25%</caption><thead><tr><th scope="col">Materno ↓ / paterno →</th>'+r.fatherGametes.map(g=>'<th scope="col">'+displayAllele(g)+'</th>').join('')+'</tr></thead><tbody>'+[0,1].map(i=>'<tr><th scope="row">'+displayAllele(r.motherGametes[i])+'</th>'+r.cells.slice(i*2,i*2+2).map(c=>'<td class="'+c.kind+'">'+c.display+' · 25%<small>'+c.status+'</small></td>').join('')+'</tr>').join('')+'</tbody></table><div class="probabilities"><span><strong>'+r.affected+'%</strong>Afetados no modelo</span><span><strong>'+r.carrier+'%</strong>Heterozigotos portadores</span><span><strong>'+r.unaffected+'%</strong>'+(s.pattern==='xlinked'?'Sem a variante':'Demais não afetados')+'</span></div><p class="scenarioText">'+(s.pattern==='xlinked'?'Entre XY: '+r.xyAffected+'% afetados. Entre XX: '+r.xxHeterozygous+'% heterozigotos. Xᵈ indica o alelo associado; pessoas heterozigotas podem apresentar manifestações na prática.':s.pattern==='dominant'?'A indica o alelo associado à condição dominante. O modelo considera penetrância completa.':'a indica o alelo associado à condição recessiva; Aa é portador no modelo.')+'</p><p class="scenarioText">Cada gestação é independente. Os cálculos supõem gametas equiprováveis e o padrão XX/XY; não estimam o risco de uma família real.</p>';
 }
 if(topic.id==='duchenne')html+='<div class="legend"><span style="--swatch:'+colors.pink+'">Actina</span><span style="--swatch:'+colors.gold+'">Distrofina</span><span style="--swatch:'+colors.blue+'">Sarcolema</span><span style="--swatch:'+colors.purple+'">Complexo</span><span style="--swatch:'+colors.mint+'">Matriz</span></div>';
 $('sceneControls').innerHTML=html;
 const change=fn=>{fn();updateControls();updateScene();};
 if($('prevStep'))$('prevStep').onclick=()=>change(()=>s.step=Math.max(0,s.step-1));
 if($('nextStep'))$('nextStep').onclick=()=>change(()=>s.step=Math.min(topic.steps.length-1,s.step+1));
 if($('variant'))$('variant').onchange=e=>change(()=>s.variant=e.target.value);
 if($('trisomy'))$('trisomy').onchange=e=>change(()=>s.trisomy=e.target.value);
 if($('sexChromosomes'))$('sexChromosomes').onchange=e=>change(()=>s.sex=e.target.value);
 if($('pattern'))$('pattern').onchange=e=>change(()=>{s.pattern=e.target.value;s.mother=s.pattern==='xlinked'?'XDXd':'Aa';s.father=s.pattern==='xlinked'?'XDY':s.pattern==='dominant'?'aa':'Aa';});
 if($('mother'))$('mother').onchange=e=>change(()=>s.mother=e.target.value);
 if($('father'))$('father').onchange=e=>change(()=>s.father=e.target.value);
}
let lastGroup='';$('topics').innerHTML=data.topics.map((t,i)=>{const group=t.group!==lastGroup?'<p class="topicGroup">'+esc(t.group)+'</p>':'';lastGroup=t.group;return group+'<button class="topicBtn" data-topic="'+t.id+'" aria-pressed="false"><span class="num">'+String(i+1).padStart(2,'0')+'</span><span>'+esc(t.title)+'<small>'+esc(t.subtitle)+'</small></span></button>';}).join('');
document.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>chooseTopic(b.dataset.topic));
$('footnote').textContent=data.note+' A cobertura segue os tópicos fornecidos para Genética em Fisioterapia; o plano da sua disciplina pode incluir outros assuntos.';
try{renderer=new GeneticsRenderer($('geneticsCanvas'),selectPart);}catch(e){$('error').hidden=false;$('error').textContent='O desenho interativo não pôde iniciar. Tente atualizar o navegador. O conteúdo e os cartões continuam disponíveis.';}
$('resetView').onclick=()=>renderer?.setView('front');$('sideView').onclick=()=>renderer?.setView('side');$('topView').onclick=()=>renderer?.setView('top');$('zoomIn').onclick=()=>renderer?.changeZoom(1.2);$('zoomOut').onclick=()=>renderer?.changeZoom(1/1.2);
$('spin').onclick=()=>{const enabled=$('spin').getAttribute('aria-pressed')!=='true';$('spin').setAttribute('aria-pressed',String(enabled));$('spin').textContent=enabled?'Pausar giro':'Girar';renderer?.spin(enabled);};
const requested=new URL(location.href).searchParams.get('topic');chooseTopic(requested||'dna',false);
window.addEventListener('popstate',()=>chooseTopic(new URL(location.href).searchParams.get('topic')||'dna',false));
