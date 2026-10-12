const STOP_WORDS=new Set(['de','da','do','das','dos','e','of','the','a','o','os','as']);
// Alternate names only expand structures already present in the inventory.
const ALIASES=[
 ['patela','patella','rotula'],['ulna','cubito'],['fibula','peronio'],
 ['escapula','scapula','omoplata'],['femur','osso da coxa'],
 ['rim','rins','kidney'],['pulmao','pulmoes','lung','lungs'],
 ['tuba uterina','uterine tube','trompa de falopio','trompas de falopio','trompa uterina','trompas uterinas'],
 ['esquerdo','esquerda','esq','left'],['direito','direita','dir','right']
];
export function normalizeSearch(value){return String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');}
const tokens=value=>normalizeSearch(value).split(' ').filter(w=>w&&!STOP_WORDS.has(w));
const containsTerm=(text,term)=>(' '+text+' ').includes(' '+term+' ');

// Optimal-string-alignment distance also accepts an adjacent letter swap.
function editDistance(a,b,max){
 if(Math.abs(a.length-b.length)>max)return max+1;
 let older=null,previous=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){
  const row=[i];let minimum=i;
  for(let j=1;j<=b.length;j++){
   let cost=Math.min(row[j-1]+1,previous[j]+1,previous[j-1]+(a[i-1]===b[j-1]?0:1));
   if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])cost=Math.min(cost,older[j-2]+1);
   row[j]=cost;minimum=Math.min(minimum,cost);
  }
  if(minimum>max)return max+1;
  older=previous;previous=row;
 }
 return previous[b.length];
}
function tokenCost(query,word){
 if(query===word)return 0;
 if(word.startsWith(query))return .14+.08*(word.length-query.length)/word.length;
 if(query.length>=3&&word.includes(query))return .42;
 if(query.length<4)return Infinity;
 const max=query.length>=7?2:1;
 let distance=editDistance(query,word,max);
 if(distance<=max)return .65+distance/Math.max(query.length,word.length);
 // An unfinished word can itself contain a typo (e.g. "clavik" → clavícula).
 if(word.length>query.length){
  distance=editDistance(query,word.slice(0,query.length),max);
  if(distance<=max)return .84+distance/query.length;
 }
 return Infinity;
}
export function createAnatomySearch(parts){
 const entries=parts.map(part=>{
  const name=normalizeSearch(part.name),base=normalizeSearch(part.base),latin=normalizeSearch(part.latin),id=normalizeSearch(part.id);
  const primary=name.replace(/\b(lado|esquerdo|direito)\b/g,' ').trim().replace(/\s+/g,' ');
  const words=new Map();
  const add=(text,weight)=>{for(const word of tokens(text))words.set(word,Math.min(weight,words.get(word)??Infinity));};
  add(name,0);add(latin,.22);add(base,.26);add(id,.34);
  const aliases=[];
  for(const group of ALIASES){
   if(!group.some(term=>[name,base,latin].some(field=>containsTerm(field,term))))continue;
   const whole=group.some(term=>primary===term||base===term||latin===term);
   for(const term of group){add(term,whole?.1:.32);aliases.push({text:term,whole});}
  }
  return {part,name,primary,latin,base,words:[...words],aliases};
 }).sort((a,b)=>a.part.name.localeCompare(b.part.name,'pt-BR'));
 const cache=new Map();
 return function search(value,system='all'){
  const query=normalizeSearch(value),key=system+'\0'+query;
  if(String(value??'').trim()&&!query)return [];
  if(cache.has(key))return cache.get(key);
  const wanted=[...new Set(tokens(query))];
  if(query&&!wanted.length&&!query.includes(' '))wanted.push(query);
  const wordCosts=new Map();
  const matches=[];
  for(const entry of entries){
   if(system!=='all'&&entry.part.system!==system)continue;
   if(!query){matches.push({part:entry.part,score:0});continue;}
   if(!wanted.length)continue;
   let cost=0,valid=true;
   for(const word of wanted){
    let best=Infinity;
    for(const [candidate,weight] of entry.words){
     const costKey=word+'\0'+candidate;
     if(!wordCosts.has(costKey))wordCosts.set(costKey,tokenCost(word,candidate));
     best=Math.min(best,wordCosts.get(costKey)+weight);
     if(best===0)break;
    }
    if(!Number.isFinite(best)){valid=false;break;}
    cost+=best;
   }
   if(!valid)continue;
   let bonus=0;
   if(query===entry.name||query===entry.primary)bonus=35;
   else if(entry.name.startsWith(query))bonus=20;
   else if(containsTerm(entry.name,query))bonus=12;
   else if(query===entry.latin||query===entry.base)bonus=18;
   else if(entry.aliases.some(a=>a.text===query&&a.whole))bonus=22;
   // Prefer the organ/bone itself over a long name that only mentions it.
   const score=100-45*cost/wanted.length+bonus-.12*tokens(entry.name).length;
   matches.push({part:entry.part,score});
  }
  if(query)matches.sort((a,b)=>b.score-a.score||a.part.name.localeCompare(b.part.name,'pt-BR'));
  if(cache.size>=20)cache.delete(cache.keys().next().value);
  cache.set(key,matches);return matches;
 };
}
