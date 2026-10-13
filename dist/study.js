const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const systemNames={skeletal:'Esquelético',joints:'Articular',muscular:'Muscular',cardiovascular:'Cardiovascular',lymphatic:'Linfático',nervous:'Nervoso',sensory:'Órgãos dos sentidos',digestive:'Digestório',respiratory:'Respiratório',urinary:'Urinário',endocrine:'Endócrino',reproductive:'Reprodutor',integumentary:'Tegumentar / regiões'};
const fields={function:'Função / ação',origin:'Origem muscular',insertion:'Inserção muscular',innervation:'Inervação',location:'Localização',landmarks:'Acidentes anatômicos',articulations:'Articulações',attachments:'Fixações / relações',neuralOrigin:'Origem neural',course:'Trajeto',territory:'Território',vesselOrigin:'Origem vascular',drainage:'Drenagem',components:'Partes e composição',relations:'Relações anatômicas'};
const comparisonHints={function:'Compare a ação ou função descrita e as regiões ou estruturas envolvidas.',origin:'Compare os locais de origem indicados nas duas fichas.',insertion:'Compare os pontos de inserção indicados nas duas fichas.',innervation:'Compare os nervos citados e, quando informadas, as raízes nervosas.',location:'Compare as regiões e as referências de posição.',landmarks:'Compare os acidentes anatômicos citados.',articulations:'Compare as estruturas com as quais cada alternativa se articula.',attachments:'Compare os locais de fixação e as relações descritas.',neuralOrigin:'Compare a origem neural indicada para cada estrutura.',course:'Compare os locais por onde cada estrutura passa.',territory:'Compare os territórios descritos nas duas fichas.',vesselOrigin:'Compare os vasos de origem citados.',drainage:'Compare as vias e os locais de drenagem.',components:'Compare as partes que compõem cada estrutura.',relations:'Compare as estruturas vizinhas e as relações de posição.'};
const usable=value=>typeof value==='string'&&value.trim().length>8&&!/não cadastrad|identificação pendente|indisponível|conferir a delimitação/i.test(value);
const descriptionKey=value=>String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
let data,profiles=[],pool=[],cards=[],mode='flash',index=0,score=0,again=[],answered=false,ticket=0,firstLoad=true,loading=false;
const studyParams=new URL(location.href).searchParams;
if(['male','female','genetics','biochemistry'].includes(studyParams.get('base')))$('base').value=studyParams.get('base');
const isCurated=()=>['genetics','biochemistry'].includes(data?.kind);
const subjectName=()=>data?.kind==='biochemistry'?'bioquímica':'genética';
const topicRoute=()=>data?.kind==='biochemistry'?'./biochemistry.html':'./genetics.html';
const categoryName=id=>isCurated()?data.topics.find(t=>t.id===id)?.title||id:systemNames[id];
function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function selected(){return new Set([...document.querySelectorAll('[data-system]:checked')].map(e=>e.dataset.system));}
function updatePool(){if(loading)return;const systems=selected();pool=isCurated()?data.cards.filter(c=>systems.has(c.topic)).map(c=>({...c,system:c.topic,name:c.prompt,label:'Recordar o conceito'})):profiles.filter(p=>systems.has(p.system)).flatMap(p=>Object.entries(fields).filter(([key])=>usable(p.fact?.[key])).map(([key,label])=>({...p,key,label,answer:p.fact[key]})));$('pool').textContent=pool.length.toLocaleString('pt-BR')+(isCurated()?' flashcards e '+data.questions.filter(q=>systems.has(q.topic)).length+' questões nos temas selecionados.':' cartões disponíveis nos sistemas selecionados.');$('flash').disabled=!pool.length;$('quiz').disabled=isCurated()?!data.questions.some(q=>systems.has(q.topic)):!pool.length;}
function alternatives(card,systems=selected()){
 const seen=new Set([card.name]),answerKey=descriptionKey(card.answer);
 return profiles.filter(p=>systems.has(p.system)&&p.factKey!==card.factKey&&p.name!==card.name&&usable(p.fact?.[card.key])&&descriptionKey(p.fact[card.key])!==answerKey).filter(p=>{if(seen.has(p.name))return false;seen.add(p.name);return true;});
}
async function load(){
 const current=++ticket;loading=true;$('flash').disabled=$('quiz').disabled=true;$('error').textContent='';$('workspace').innerHTML='<p class="muted">Carregando conteúdo…</p>';
 try{const response=await fetch(new URL('data/'+$('base').value+'.json', document.baseURI).href);if(!response.ok)throw new Error('Não foi possível carregar o conteúdo.');const next=await response.json();if(current!==ticket)return;data=next;
  if(isCurated()){
   profiles=[];const requested=firstLoad&&data.topics.some(t=>t.id===studyParams.get('topic'))?studyParams.get('topic'):null;
   $('systems').innerHTML=data.topics.map(t=>'<label><input type="checkbox" data-system="'+t.id+'" '+(!requested||requested===t.id?'checked':'')+'>'+esc(t.title)+'<small>'+data.cards.filter(c=>c.topic===t.id).length+'</small></label>').join('');
  }else{
   const seen=new Set();profiles=data.parts.filter(p=>{if(!p.factKey||seen.has(p.factKey))return false;seen.add(p.factKey);return true;}).map(p=>({...p,name:p.name.replace(/ — lado (esquerdo|direito)$/,''),fact:data.facts[p.factKey]}));
   $('systems').innerHTML=Object.entries(data.counts.systems).map(([sys,n])=>'<label><input type="checkbox" data-system="'+sys+'" '+(sys==='muscular'||sys==='reproductive'?'checked':'')+'>'+esc(systemNames[sys])+'<small>'+n+'</small></label>').join('');
  }
  if($('categoryLegend'))$('categoryLegend').textContent=isCurated()?'Temas de '+subjectName():'Sistemas para estudar';
  if($('studyNote'))$('studyNote').textContent=isCurated()?'Questões de '+subjectName()+' com explicações próprias, referências para consulta e acesso aos modelos 3D.':'Fichas sem revisão profissional independente. Malhas bilaterais e partes da mesma ficha são agrupadas para evitar cartões repetidos.';
  $('systems').onchange=updatePool;loading=false;updatePool();$('workspace').innerHTML='<p class="eyebrow">SESSÃO PRONTA</p><h2>Escolha seus '+(isCurated()?'temas':'sistemas')+' e um modo</h2><p>'+(isCurated()?'Flashcards para rever conceitos. Teste com perguntas de '+subjectName()+', explicação de cada alternativa e links para os modelos 3D.':'Flashcards para recordar as fichas. Teste para identificar estruturas a partir de seus dados anatômicos.')+'</p>';
  const autoMode=firstLoad&&isCurated()?studyParams.get('mode'):null;firstLoad=false;if(['flash','quiz'].includes(autoMode))start(autoMode);
 }catch(e){if(current!==ticket)return;loading=false;firstLoad=false;data=null;profiles=[];pool=[];$('systems').innerHTML='';$('error').textContent=e.message;$('workspace').innerHTML='<p>O conteúdo não pôde ser carregado. Troque a base para tentar novamente.</p>';}
}
function start(nextMode){if(loading)return;updatePool();if(!pool.length){$('error').textContent=isCurated()?'Selecione pelo menos um tema de '+subjectName()+'.':'Selecione pelo menos um sistema com fichas.';return;}mode=nextMode;index=0;score=0;again=[];answered=false;$('error').textContent='';let available=pool;if(mode==='quiz'&&isCurated()){
  const systems=selected();available=data.questions.filter(q=>systems.has(q.topic)).map(q=>({...q,system:q.topic,name:q.prompt,label:'Aplicar o conceito',answer:q.choices.find(c=>c.correct).text+'. '+q.choices.find(c=>c.correct).explanation}));
 }else if(mode==='quiz'){
  // A description is usable only when it identifies one profile in the chosen pool.
  const answerOwners=new Map();for(const c of pool){const key=c.key+'\0'+descriptionKey(c.answer);if(!answerOwners.has(key))answerOwners.set(key,new Set());answerOwners.get(key).add(c.factKey);}
  const systems=selected();available=pool.filter(c=>answerOwners.get(c.key+'\0'+descriptionKey(c.answer)).size===1&&alternatives(c,systems).length>=3);
 }
cards=shuffle(available).slice(0,Number($('amount').value));if(!cards.length){$('error').textContent='Não há descrições suficientemente distintas para um teste neste conjunto. Amplie os sistemas ou use flashcards.';return;}render();}
function frame(card){return '<div class="row"><span class="eyebrow">'+esc(mode==='flash'?'FLASHCARD':'TESTE')+'</span><span class="muted">'+(index+1)+' / '+cards.length+'</span><button id="restart" style="margin-left:auto">Nova sessão</button></div><div class="progress"><span style="width:'+(index/cards.length*100)+'%"></span></div><p class="muted">'+esc(categoryName(card.system))+' · '+esc(card.label)+'</p>';}
function render(){if(index>=cards.length){finish();return;}answered=false;const c=cards[index];let html=frame(c);if(mode==='flash'){html+='<div class="card"><p class="eyebrow">'+esc(c.label)+'</p><h2>'+esc(c.name)+'</h2><p id="back" hidden>'+esc(c.answer)+'</p><p id="front" class="muted">Recorde a resposta antes de virar o cartão.</p></div><div class="row"><button class="primary" id="flip">Virar cartão</button><button id="known" hidden>Lembrei</button><button id="again" hidden>Rever</button></div><p class="muted" id="reviewCount">'+again.length+' cartões para revisar ao final.</p>';}else{
 if(isCurated()){
  c.options=shuffle(c.choices.map(choice=>({...choice,name:choice.text,answer:choice.explanation})));
  html+='<div class="card"><h2>'+esc(c.prompt)+'</h2></div><div class="options">'+c.options.map((p,i)=>'<button data-answer="'+i+'">'+String.fromCharCode(65+i)+' · '+esc(p.name)+'</button>').join('')+'</div><div id="feedback" hidden class="feedback"></div><button id="next" hidden class="primary">Próxima questão</button>';
 }else{
 const candidates=alternatives(c);
 const sameSystem=shuffle(candidates.filter(p=>p.system===c.system));const others=shuffle(candidates.filter(p=>p.system!==c.system));const distractors=[...sameSystem,...others].slice(0,3);c.options=shuffle([{name:c.name,id:c.id,factKey:c.factKey,answer:c.answer,correct:true},...distractors.map(p=>({name:p.name,id:p.id,factKey:p.factKey,answer:p.fact[c.key],correct:false}))]);
 html+='<div class="card"><h2>Qual estrutura corresponde a esta informação?</h2><p>'+esc(c.answer)+'</p></div><div class="options">'+c.options.map((p,i)=>'<button data-answer="'+i+'">'+String.fromCharCode(65+i)+' · '+esc(p.name)+'</button>').join('')+'</div><div id="feedback" hidden class="feedback"></div><button id="next" hidden class="primary">Próxima questão</button>';
 }}if(isCurated()&&mode==='flash')html+='<p><a href="'+topicRoute()+'?topic='+encodeURIComponent(c.system)+'" target="_blank" rel="noopener">Explorar este tema em 3D ↗</a></p>';$('workspace').innerHTML=html;$('restart').onclick=()=>start(mode);if(mode==='flash'){$('flip').onclick=()=>{$('back').hidden=false;$('front').hidden=true;$('flip').hidden=true;$('known').hidden=$('again').hidden=false;};$('known').onclick=()=>{index++;render();};$('again').onclick=()=>{again.push(c);index++;render();};}else{document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>answer(Number(b.dataset.answer)));$('next').onclick=()=>{index++;render();};}}
function evidence(text,comparison){
 if(!comparison)return esc(text);
 const other=new Set((comparison.match(/[\p{L}\p{N}]+/gu)||[]).map(descriptionKey));
 return text.split(/([\p{L}\p{N}]+)/gu).map(word=>/^[\p{L}\p{N}]+$/u.test(word)&&!other.has(descriptionKey(word))?'<mark>'+esc(word)+'</mark>':esc(word)).join('');
}
function atlasLink(option,label){return '<a target="_blank" rel="noopener" href="'+($('base').value==='female'?'./female.html':'./')+'?part='+encodeURIComponent(option.id)+'">'+esc(label)+' ↗</a>';}
function explanation(card,chosen){
 if(isCurated())return curatedExplanation(card,chosen);
 const correct=card.options.find(option=>option.correct);
 let html='<p class="feedbackVerdict">'+(chosen.correct?'Você acertou.':'Você marcou <strong>'+esc(chosen.name)+'</strong>. A resposta desta questão é <strong>'+esc(card.name)+'</strong>.')+'</p>';
 if(!chosen.correct){
  html+='<section class="explanation-wrong"><h3>Por que '+esc(chosen.name)+' não corresponde à pergunta?</h3><p>A questão compara <strong>'+esc(card.label.toLowerCase())+'</strong>. Para a alternativa que você marcou, a ficha informa:</p><blockquote>'+evidence(chosen.answer,card.answer)+'</blockquote><p>Essa é a descrição de '+esc(chosen.name)+', e não a descrição usada neste enunciado. Compare com a ficha da resposta correta abaixo.</p><p>'+atlasLink(chosen,'Conferir '+chosen.name+' no atlas')+'</p></section>';
 }
 html+='<section class="explanation-correct"><h3>Por que '+esc(card.name)+' é a resposta correta?</h3><p>Na ficha de <strong>'+esc(card.name)+'</strong>, o campo <strong>'+esc(card.label.toLowerCase())+'</strong> registra exatamente a informação apresentada na pergunta:</p><blockquote>'+evidence(card.answer,chosen.correct?null:chosen.answer)+'</blockquote><p>'+atlasLink(correct,'Conferir '+card.name+' no atlas')+'</p></section>';
 if(!chosen.correct)html+='<div class="comparisonTip"><strong>Como diferenciar:</strong> '+esc(comparisonHints[card.key])+' Os termos que mudam entre as duas descrições estão destacados.</div>';
 return html;
}
function curatedExplanation(card,chosen){
 const correct=card.options.find(option=>option.correct);
 let html='<p class="feedbackVerdict">'+(chosen.correct?'Você acertou.':'Você marcou <strong>'+esc(chosen.name)+'</strong>. A resposta correta é <strong>'+esc(correct.name)+'</strong>.')+'</p>';
 if(!chosen.correct)html+='<section class="explanation-wrong"><h3>Por que a alternativa marcada está incorreta?</h3><blockquote>'+esc(chosen.name)+'</blockquote><p>'+esc(chosen.explanation)+'</p></section>';
 html+='<section class="explanation-correct"><h3>Por que esta é a resposta correta?</h3><blockquote>'+esc(correct.name)+'</blockquote><p>'+esc(correct.explanation)+'</p></section><p><a href="'+topicRoute()+'?topic='+encodeURIComponent(card.system)+'" target="_blank" rel="noopener">Rever '+esc(categoryName(card.system))+' em 3D ↗</a></p>';
 html+='<details><summary>Conferir nas fontes</summary>'+(card.sources||[]).map(id=>data.sources[id]).filter(Boolean).map(s=>'<p><a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.label)+' ↗</a></p>').join('')+'</details>';
 return html;
}
function answer(i){if(answered)return;const c=cards[index],chosen=c.options[i];if(!chosen)return;answered=true;if(chosen.correct)score++;else again.push(c);document.querySelectorAll('[data-answer]').forEach(b=>{const opt=c.options[Number(b.dataset.answer)];b.disabled=true;if(opt.correct)b.classList.add('correct');else if(Number(b.dataset.answer)===i)b.classList.add('wrong');});$('feedback').hidden=false;$('feedback').innerHTML=explanation(c,chosen);$('next').hidden=false;}
function finish(){let saved=false;try{localStorage.setItem('atlas-study-last',JSON.stringify({base:$('base').value,mode,date:new Date().toISOString(),total:cards.length,correct:mode==='quiz'?score:null,review:again.length}));saved=true;}catch{}$('workspace').innerHTML='<p class="eyebrow">SESSÃO CONCLUÍDA</p><h2>'+(mode==='quiz'?'Resultado do teste':'Flashcards concluídos')+'</h2>'+(mode==='quiz'?'<p class="score">'+score+' / '+cards.length+'</p><p>'+Math.round(score/cards.length*100)+'% de acertos.</p>':'<p>'+cards.length+' cartões estudados.</p>')+'<p>'+again.length+' itens '+(mode==='quiz'?'errados para revisar.':'marcados para revisão.')+'</p><div class="row">'+(again.length?'<button class="primary" id="review">Revisar esses itens</button>':'')+'<button id="new">Nova sessão</button></div>'+(saved?'<p class="muted">O resultado desta sessão foi salvo neste navegador.</p>':'');$('new').onclick=()=>start(mode);if(again.length)$('review').onclick=()=>{cards=shuffle(again);again=[];index=0;score=0;mode='flash';render();};}
$('all').onclick=()=>{document.querySelectorAll('[data-system]').forEach(c=>c.checked=true);updatePool();};$('none').onclick=()=>{document.querySelectorAll('[data-system]').forEach(c=>c.checked=false);updatePool();};$('base').onchange=load;$('flash').onclick=()=>start('flash');$('quiz').onclick=()=>start('quiz');load();
