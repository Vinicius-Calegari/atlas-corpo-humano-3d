// Three-dimensional educational geometry. Coordinates are illustrative, not molecular dynamics.
export const palette={C:'#9daeb6',O:'#e79091',H:'#eaf2ec',N:'#83bada',P:'#f0cb76',mint:'#9cd7b5',blue:'#83bada',gold:'#f0cb76',pink:'#de91ab',purple:'#a699d8',muted:'#59797c'};
export function glycolysisBalance(){return {carbonsIn:6,pyruvates:2,carbonsPerPyruvate:3,atpSpent:2,atpMade:4,atpNet:2,nadh:2};}
export function krebsBalance(turns=1){const n=turns===2?2:1;return {turns:n,nadh:3*n,fadh2:n,gtp:n,co2:2*n};}
export function betaBalance(carbons=16,cycles=0){
 if(!Number.isInteger(carbons)||carbons<4||carbons>20||carbons%2)throw new Error('Use uma cadeia saturada par de 4 a 20 carbonos.');
 const totalCycles=carbons/2-1,done=Math.max(0,Math.min(totalCycles,Math.floor(cycles))),complete=done===totalCycles;
 return {carbons,totalCycles,done,remainingCarbons:complete?0:carbons-done*2,acetylCoA:complete?carbons/2:done,nadh:done,fadh2:done,complete};
}
export function relativeHydrogen(pH,reference=7.4){return 10**(reference-pH);}
export function hydrogenNanomolar(pH){return 10**(9-pH);}
// Hypothetical enzyme: catalysis requires A− (pKa 6) AND BH+ (pKa 8).
// Independent ionization equilibria; normalized to the maximum at pH 7.
export function enzymeIonization(ph=7){
 const pH=Number.isFinite(Number(ph))?Math.max(3,Math.min(11,Number(ph))):7;
 const acidDeprotonated=1/(1+10**(6-pH)),basicProtonated=1/(1+10**(pH-8));
 return {pH,acidDeprotonated,basicProtonated,activityFactor:acidDeprotonated*basicProtonated/(1/1.1)**2};
}
export function enzymeKinetics(substrate=2,temperature='reference',ph=7){
 const factors={cold:.5,reference:1,hot:.05},ionization=enzymeIonization(ph);
 const vmax=100*(factors[temperature]??1)*ionization.activityFactor,km=2,s=Math.max(0,Number(substrate)||0);
 return {substrate:s,vmax,km,rate:vmax*s/(km+s),fraction:s/(km+s),denatured:temperature==='hot',...ionization};
}
export const krebsIntermediates=[['Citrato',6],['Isocitrato',6],['α-cetoglutarato',5],['Succinil-CoA',4],['Succinato',4],['Fumarato',4],['Malato',4],['Oxaloacetato',4]];
function builder(){
 const shapes=[],labels=[],targets=[],stats={};
 const sphere=(p,r,color,id,extra={})=>shapes.push({type:'sphere',p,r,color,id,...extra});
 const tube=(a,b,r,color,id,extra={})=>shapes.push({type:'tube',a,b,r,color,id,...extra});
 const path=(points,r,color,id)=>{for(let i=1;i<points.length;i++)tube(points[i-1],points[i],r,color,id);};
 const plane=(points,color,id,alpha=.22)=>shapes.push({type:'plane',points,color,id,alpha});
 const label=(p,text,color='#d6e7e2',size=13)=>labels.push({p,text,color,size});
 const target=(id,label,body=null,p=[0,0,0])=>{if(!targets.some(t=>t.id===id))targets.push({id,label,body,p});};
 const arrow=(a,c,color=palette.mint,id)=>{tube(a,c,.05,color,id);const d=c.map((v,i)=>v-a[i]),len=Math.hypot(...d),u=d.map(v=>v/(len||1)),wing=[-u[1]*.24,u[0]*.24,0];tube(c,c.map((v,i)=>v-u[i]*.45+wing[i]),.05,color,id);tube(c,c.map((v,i)=>v-u[i]*.45-wing[i]),.05,color,id);};
 return {shapes,labels,targets,stats,sphere,tube,path,plane,label,target,arrow};
}
function atom(b,element,p,id,small=false){b.sphere(p,small?.18:element==='H'?.22:.36,palette[element],id,{element});}
function bond(b,a,c,id,double=false){b.tube(a,c,.07,palette.muted,id);if(double)b.tube(a.map((v,i)=>v+(i===2?.15:0)),c.map((v,i)=>v+(i===2?.15:0)),.045,palette.muted,id);}
function water(b,p,id='water',scale=1){const h1=[p[0]-.65*scale,p[1]+.47*scale,p[2]+.15*scale],h2=[p[0]+.65*scale,p[1]+.47*scale,p[2]-.15*scale];b.sphere(p,.27*scale,palette.O,id,{element:'O'});b.sphere(h1,.16*scale,palette.H,id,{element:'H'});b.sphere(h2,.16*scale,palette.H,id,{element:'H'});b.tube(p,h1,.045*scale,palette.muted,id);b.tube(p,h2,.045*scale,palette.muted,id);}
function carbonCluster(b,n,center,id,color=palette.C){
 const points=[];for(let i=0;i<n;i++){const p=[center[0]+(i-(n-1)/2)*.44,center[1]+(i%2?.13:-.13),center[2]+Math.sin(i)*.12];b.sphere(p,.2,color,id);points.push(p);}b.path(points,.055,color,id);return points;
}
function symbol(b,p,text,color,id,r=.36){b.sphere(p,r,color,id);b.label([p[0],p[1],p[2]+r*1.6],text,'#132528',11);}
function glycogen(b,center=[0,0,0],count=15,unitId='glucose',linkId='linear',branchId='branch'){
 const points=[];
 for(let i=0;i<9&&i<count;i++)points.push([center[0]+(i-4)*1.3,center[1]+Math.sin(i*.75)*.25,center[2]+Math.cos(i*.75)*.3]);
 b.path(points,.1,palette.mint,linkId);
 for(let i=9;i<count;i++){const j=i-9,root=j<3?points[2]:points[6],k=j%3+1,p=[root[0]+(j<3?-.2:.2)*k,root[1]+(j<3?1:-1)*k*1.2,root[2]+k*.4];const prev=k===1?root:points.at(-1);b.tube(prev,p,.1,k===1?palette.gold:palette.mint,k===1?branchId:linkId);points.push(p);}
 points.forEach(p=>{symbol(b,p,'Glc',palette.mint,unitId,.44);});return points;
}
function carbohydrates(b,s){
 if(s.step===1){glycogen(b);b.target('glucose','Unidades de glicose');b.target('linear','Ligação α(1→4)');b.target('branch','Ramificação α(1→6)');b.label([0,5,0],'GLICOGÊNIO · UNIDADES COMPLETAS',palette.mint,12);return;}
 const ring=[[-1.65,.85,.25],[0,1.65,-.35],[1.65,.85,.25],[1.65,-.85,-.25],[0,-1.65,.35],[-1.65,-.85,-.25]],c6=[-3,-1.1,1.1],atoms=[];
 const add=(e,p,id)=>{atom(b,e,p,id);atoms.push(e);};
 ring.forEach((p,i)=>{add(i===0?'O':'C',p,i===0?'oxygen':'carbon');bond(b,p,ring[(i+1)%6],'carbon');});
 add('C',c6,'carbon');bond(b,ring[5],c6,'carbon');
 for(let i=1;i<=4;i++){const p=ring[i],len=Math.hypot(p[0],p[1]),o=[p[0]+p[0]/len*1.1,p[1]+p[1]/len*1.1,p[2]+(i%2?.75:-.75)],h=[o[0]+.45,o[1]+.5,o[2]+.25];add('O',o,'oxygen');add('H',h,'hydrogen');bond(b,p,o,'oxygen');bond(b,o,h,'oxygen');const ch=[p[0],p[1],p[2]+(i%2?-.9:.9)];add('H',ch,'hydrogen');bond(b,p,ch,'carbon');}
 const o6=[-4.1,-.6,1.6],h6=[-4.7,-.1,1.7];add('O',o6,'oxygen');add('H',h6,'hydrogen');bond(b,c6,o6,'oxygen');bond(b,o6,h6,'oxygen');
 for(const [p,c] of [[[ring[5][0],ring[5][1]-.8,ring[5][2]-.65],ring[5]],[[-3.2,-1.9,1.5],c6],[[-3,-1.2,.15],c6]]){add('H',p,'hydrogen');bond(b,c,p,'carbon');}
 b.stats.formula=Object.fromEntries(['C','H','O'].map(e=>[e,atoms.filter(x=>x===e).length]));b.label([0,4.3,0],'GLICOSE · C₆H₁₂O₆',palette.mint,14);b.label([0,-4.1,0],'TOPOLOGIA ILUSTRATIVA · CONFORMAÇÃO NÃO CALCULADA',palette.muted,10);
 b.target('carbon','Carbonos');b.target('oxygen','Oxigênios');b.target('hydrogen','Hidrogênios');
}
function lipidMolecule(b,phospholipid=false){
 const centers=[[-4,-1.5,0],[-4,0,0],[-4,1.5,0]];centers.forEach(p=>atom(b,'C',p,'glycerol'));b.path(centers,.09,palette.C,'glycerol');
 for(let j=0;j<(phospholipid?2:3);j++){
  const center=centers[j],o=[-2.8,center[1],.15];atom(b,'O',o,'ester');bond(b,center,o,'ester');const chain=[];
  for(let i=0;i<9;i++){const p=[-1.6+i*.8,center[1]+(i%2?.32:0)+(phospholipid&&j===1&&i>4?(i-4)*.24:0),Math.sin(i*.7)*.18];atom(b,'C',p,'tail');chain.push(p);}b.path(chain,.07,palette.C,'tail');bond(b,o,chain[0],'ester');const carbonyl=[chain[0][0],chain[0][1]-.95,chain[0][2]];atom(b,'O',carbonyl,'ester');bond(b,chain[0],carbonyl,'ester',true);
 }
 if(phospholipid){symbol(b,[-4,3.1,0],'P',palette.P,'head',.6);b.tube(centers[2],[-4,3.1,0],.1,palette.O,'head');symbol(b,[-2.8,4.2,0],'polar',palette.blue,'head',.65);b.tube([-4,3.1,0],[-2.8,4.2,0],.1,palette.blue,'head');b.target('head','Cabeça polar');}
 b.target('glycerol','Esqueleto de glicerol');b.target('tail','Caudas de ácidos graxos');b.target('ester','Ligações éster');
}
function lipids(b,s){
 if(s.step<2){lipidMolecule(b,s.step===1);b.label([0,-3.8,0],s.step===1?'CABEÇA POLAR + DUAS CAUDAS':'GLICEROL + TRÊS ÁCIDOS GRAXOS',palette.mint,12);return;}
 for(let side=0;side<2;side++)for(let i=-5;i<=5;i++)for(let j=-1;j<=1;j++){
  const x=i*1.15,z=j*1.4,y=side?-2.2:2.2,p=[x,y,z];b.sphere(p,.27,palette.blue,'head');
  for(const dx of [-.13,.13]){const tail=[];for(let k=0;k<7;k++)tail.push([x+dx+Math.sin(k*.7)*.08,y+(side?1:-1)*k*.3,z+(dx>0?.16:-.16)]);b.path(tail,.065,palette.gold,'tail');}
 }
 b.label([0,3.8,0],'MEIO AQUOSO',palette.blue,12);b.label([0,-3.8,0],'MEIO AQUOSO',palette.blue,12);b.label([0,0,3],'INTERIOR APOLAR',palette.gold,12);b.target('head','Cabeças polares');b.target('tail','Caudas apolares');
}
function aminoAcid(b,name='alanine'){
 const alpha=[0,0,0],n=[-1.7,.7,.2],c=[1.7,.7,-.2],o1=[2.4,1.65,-.2],o2=[2.5,-.3,-.2],h=[0,.1,1.2],r=[0,-1.55,-.4],atoms=[];
 const add=(e,p,id)=>{atom(b,e,p,id);atoms.push(e);};add('C',alpha,'alpha');add('N',n,'amino');add('C',c,'carboxyl');add('O',o1,'carboxyl');add('O',o2,'carboxyl');add('H',h,'alpha');
 for(const p of [n,c,h,r])bond(b,alpha,p,'alpha');bond(b,c,o1,'carboxyl',true);bond(b,c,o2,'carboxyl');
 for(const p of [[-2.4,1.4,.2],[-2.45,.1,.4],[-1.6,.85,1.1]]){add('H',p,'amino');bond(b,n,p,'amino');}
 if(name==='glycine')add('H',r,'side');else{add('C',r,'side');for(const p of [[-.85,-1.9,-.45],[.85,-1.9,-.45],[0,-1.6,-1.3]]){add('H',p,'side');bond(b,r,p,'side');}}
 b.label([-2.2,2.7,0],'NH₃⁺',palette.blue,15);b.label([2.45,2.75,0],'COO⁻',palette.pink,15);b.label([0,-3,0],name==='glycine'?'R = H · GLICINA':'R = CH₃ · ALANINA',palette.gold,13);b.label([0,3.8,0],'AMINOÁCIDO LIVRE · FORMA ZWITTERIÔNICA',palette.mint,12);
 b.target('alpha','Carbono α');b.target('amino','Grupo amino');b.target('carboxyl','Grupo carboxila');b.target('side','Cadeia lateral');b.stats.formula=Object.fromEntries(['C','H','N','O'].map(e=>[e,atoms.filter(a=>a===e).length]));
}
function fold(b,center=[0,0,0],id='fold',color=palette.mint){const points=[];for(let i=0;i<70;i++){const a=i*.3,p=[center[0]+Math.cos(a)*(1.4+.25*Math.sin(i*.1)),center[1]+(i-34.5)*.085,center[2]+Math.sin(a)*1.2];points.push(p);if(i%3===0)b.sphere(p,.17,color,id);}b.path(points,.13,color,id);return points;}
function proteins(b,s){
 if(s.step===0){aminoAcid(b,s.amino);return;}
 if(s.step===1){
  const points=[[-5,0,0],[-3.3,0,0],[-1.6,.2,0],[.15,.1,0],[1.9,0,0],[3.5,.1,0],[5,0,0]],elements=['N','C','C','N','C','C','O'];
  points.forEach((p,i)=>atom(b,elements[i],p,i===2||i===3?'peptide':i===0?'amino':i===6?'carboxyl':'alpha'));
  for(let i=1;i<points.length;i++)bond(b,points[i-1],points[i],i===3?'peptide':'alpha');
  for(const i of [2,5]){const o=[points[i][0],1.6,0];atom(b,'O',o,'carboxyl');bond(b,points[i],o,'carboxyl',true);}
  for(const i of [1,4]){const r=[points[i][0],-1.65,.3];symbol(b,r,'R',palette.purple,'side',.4);bond(b,points[i],r,'side');}
  b.label([-.7,2.6,0],'–CO–NH– · LIGAÇÃO PEPTÍDICA',palette.gold,13);b.label([0,-3,0],'CADEIA ILUSTRATIVA · HIDROGÊNIOS OMITIDOS',palette.muted,11);b.target('peptide','Ligação peptídica');b.target('amino','Extremidade amino');b.target('carboxyl','Grupos carbonila / carboxila');b.target('alpha','Carbonos α');b.target('side','Cadeias laterais');
 }else if(s.step===2){fold(b);b.label([0,4.5,0],'UMA CADEIA DOBRADA',palette.mint,13);b.target('fold','Polipeptídeo dobrado');}
 else{fold(b,[-1.9,0,0],'subunit',palette.mint);fold(b,[1.9,0,.3],'subunit',palette.purple);b.label([0,4.5,0],'ASSOCIAÇÃO DE SUBUNIDADES',palette.mint,13);b.target('subunit','Subunidades associadas');}
}
function muscle(b,s){
 const step=s.step||0,z=step>=3?5.8:7.2,thinLength=4.9,thickLength=6.2,attached=step===2||step===3;
 for(const x of [-z,z]){b.plane([[x,-2.4,-1.4],[x,2.4,-1.4],[x,2.4,1.4],[x,-2.4,1.4]],palette.blue,'z',.2);b.tube([x,-2.4,0],[x,2.4,0],.11,palette.blue,'z');b.label([x,3.05,0],'Z',palette.blue,14);}
 b.tube([-thickLength/2,0,0],[thickLength/2,0,0],.34,palette.gold,'myosin');
 for(const side of [-1,1])for(const row of [-1,1]){
  const points=[],trop=[],start=side*z;
  for(let i=0;i<=23;i++){const x=start-side*thinLength*i/23,a=i*.8,p=[x,row*1.5+Math.sin(a)*.14,Math.cos(a)*.2];b.sphere(p,.2,palette.pink,'actin');points.push(p);trop.push([x,row*1.5+(step===0?-.09:.33),.2]);if(i%7===2){const t=[x,row*1.5+.4,.15];b.sphere(t,.18,palette.purple,'troponin');if(step>0){symbol(b,[x,row*1.5+.7,.15],'Ca',palette.mint,'calcium',.14);}}}
  b.path(points,.05,palette.pink,'actin');b.path(trop,.055,step===0?palette.purple:palette.muted,'tropomyosin');
 }
 for(const side of [-1,1])for(const row of [-1,1])for(let i=0;i<4;i++){
  const x=side*(1.1+i*.57),base=[x,0,0],head=[x+(step===3?-side*.5:side*.38),row*(attached?1.36:.85),.15];b.tube(base,head,.095,palette.gold,'myosin');b.sphere(head,.22,palette.gold,'myosin');
 }
 b.label([0,3.7,0],'SARCÔMERO · FILAMENTOS DESLIZANTES',palette.mint,13);b.label([0,-3.1,0],step===4?'ATP SE LIGA → PONTE SE DESLIGA':step===5?'ATP → ADP + Pi → CABEÇA REPOSICIONADA':step===3?'Pi / ADP SÃO LIBERADOS · GOLPE DE FORÇA':step===2?'CABEÇA COM ADP + Pi FORMA A PONTE':step===1?'Ca²⁺ → TROPONINA':'LOCAIS DE LIGAÇÃO RECOBERTOS',palette.gold,12);
 symbol(b,[0,-1.5,.8],step===4?'ATP':step===5?'ADP':step===3?'Pi':'ADP',palette.gold,'atp',.35);
 for(const [id,label] of [['actin','Actina'],['myosin','Miosina'],['troponin','Troponina'],['tropomyosin','Tropomiosina'],['z','Linhas Z'],['atp','ATP, ADP e Pi']])b.target(id,label);if(step>0)b.target('calcium','Ca²⁺');
 b.stats.sarcomereLength=z*2;b.stats.thinLength=thinLength;b.stats.thickLength=thickLength;b.stats.crossBridgeAttached=attached;
}
function glycolysis(b,s){
 const step=s.step||0;carbonCluster(b,6,[0,4,0],'glucose');b.label([0,5.3,0],'GLICOSE · 6C',palette.mint,13);
 if(step>=1){b.arrow([0,3.4,0],[0,1.6,0],palette.mint,'glucose');b.label([3,2.8,0],'−2 ATP',palette.gold,13);symbol(b,[2,1.8,.1],'ATP',palette.gold,'atp');b.target('atp','ATP');}
 if(step>=2){for(const x of [-3.2,3.2]){carbonCluster(b,3,[x,0,0],step>=3?'pyruvate':'triose');b.arrow([0,1.1,0],[x,.45,0],palette.mint,'triose');b.label([x,-1,0],step>=3?'PIRUVATO · 3C':'TRIOSE · 3C',palette.blue,12);}b.target('triose','Intermediários de três carbonos');}
 if(step>=3){b.label([0,-2.5,0],'+4 ATP · +2 NADH',palette.gold,14);for(const x of [-1.2,1.2])symbol(b,[x,-3.5,0],'NADH',palette.blue,'nadh',.43);b.target('nadh','NADH');b.target('pyruvate','Piruvatos');}
 if(step===4){b.label([0,-5,0],s.fate==='lactate'?'LACTATO · NAD⁺ REGENERADO':'ACETIL-CoA · ETAPA SEPARADA',palette.mint,12);b.target('pyruvate',s.fate==='lactate'?'Piruvato → lactato':'Piruvato → acetil-CoA');}
 b.target('glucose','Glicose');b.stats.balance=glycolysisBalance();
}
function krebs(b,s){
 const positions=krebsIntermediates.map((_,i)=>{const a=Math.PI/2-i*Math.PI/4;return [Math.cos(a)*5,Math.sin(a)*5,Math.sin(i*.7)*.4];});
 krebsIntermediates.forEach(([name,n],i)=>{const p=positions[i],id='intermediate-'+i;carbonCluster(b,n,p,id,i===Number(s.intermediate)?palette.gold:palette.C);b.label([p[0],p[1]+(p[1]>0?.85:-.85),p[2]],name+' · '+n+'C',i===Number(s.intermediate)?palette.gold:palette.mint,11);b.target(id,name+' · '+n+' carbonos',name+' é um intermediário do ciclo. A contagem indicada refere-se a carbonos, não à fórmula química completa.',p);const next=positions[(i+1)%8],a=p.map((v,j)=>v+(next[j]-v)*.24),c=p.map((v,j)=>v+(next[j]-v)*.73);b.arrow(a,c,palette.muted,id);});
 carbonCluster(b,2,[-1,1,0],'acetyl',palette.gold);b.label([-1,2.1,0],'ACETIL-CoA · 2C',palette.gold,12);b.target('acetyl','Acetil-CoA');
 b.label([0,-.2,0],s.turns===2?'DUAS VOLTAS':'UMA VOLTA',palette.mint,12);const r=krebsBalance(s.turns);b.label([0,-1.1,0],r.nadh+' NADH · '+r.fadh2+' FADH₂',palette.blue,12);b.label([0,-2,0],r.gtp+' GTP equivalente · '+r.co2+' CO₂',palette.gold,11);
 for(const [x,y] of [[6.7,1.9],[6.6,-2]]){symbol(b,[x,y,0],'CO₂',palette.pink,'co2',.36);}b.target('co2','CO₂');symbol(b,[-6.7,1.9,0],'NADH',palette.blue,'carrier',.37);b.target('carrier','Carreadores de elétrons');b.stats.balance=r;b.stats.intermediates=krebsIntermediates;
}
function oxidative(b,s){
 const step=s.step||0;b.plane([[-8,0,-2],[8,0,-2],[8,0,2],[-8,0,2]],palette.blue,'membrane',.24);b.label([0,4.6,0],'ESPAÇO INTERMEMBRANAR',palette.blue,12);b.label([0,-4.5,0],'MATRIZ MITOCONDRIAL',palette.mint,12);
 const complexes=[[-6,0,0],[-2.7,0,0],[.8,0,0],[4,0,0]];
 complexes.forEach((p,i)=>{b.tube([p[0],-1.05,p[2]],[p[0],1,p[2]],.4,palette.purple,'complex');b.sphere([p[0],1,p[2]],.45,palette.purple,'complex');b.label([p[0],1.85,0],['I','II','III','IV'][i],palette.gold,16);if(i!==1&&step>=1)b.arrow([p[0]+.5,-1.4,0],[p[0]+.5,2.6,0],palette.pink,'proton');});
 symbol(b,[-1.2,-1.6,1],'Q',palette.gold,'carrier');for(const i of [0,1])b.arrow([complexes[i][0],-.9,0],[-1.2,-1.6,1],palette.gold,'carrier');b.arrow([-.8,-1.6,1],[.8,-.8,0],palette.gold,'carrier');symbol(b,[2.5,1,1],'c',palette.gold,'carrier');b.arrow([1.1,1,0],[2.2,1,1],palette.gold,'carrier');b.arrow([2.8,1,1],[4,.7,0],palette.gold,'carrier');
 b.label([-6,-2.8,0],'NADH',palette.blue,12);b.label([-2.7,-2.8,0],'FADH₂',palette.blue,12);
 for(let i=0;i<(step>=1?16:4);i++)symbol(b,[-6.5+i*.82,3.1+Math.sin(i)*.17,Math.cos(i)*.5],'H⁺',palette.pink,'proton',.16);
 const sx=7;b.tube([sx,-1.7,0],[sx,1,0],.2,palette.mint,'synthase');b.sphere([sx,-1.8,0],.72,palette.mint,'synthase');b.sphere([sx,1,0],.55,palette.mint,'synthase');b.label([sx,-3,0],'ATP SINTASE',palette.mint,11);if(step>=2){b.arrow([sx,3,0],[sx,-.5,0],palette.pink,'proton');b.label([5.8,-3.9,0],'ADP + Pi → ATP',palette.gold,11);}
 symbol(b,[4,-1.95,.1],step===2?'H₂O':'O₂',palette.blue,'oxygen',.4);b.label([4,-3,0],'ACEPTOR FINAL',palette.blue,10);
 for(const [id,label] of [['membrane','Membrana interna'],['complex','Complexos I–IV'],['proton','Prótons H⁺'],['synthase','ATP sintase'],['oxygen','O₂ / água']])b.target(id,label);b.target('carrier','CoQ e citocromo c','Carreadores conectam complexos; elétrons dos complexos I e II convergem para a coenzima Q, antes de III e IV.');b.stats.protonPumpingComplexes=[1,3,4];
}
function beta(b,s){
 const r=betaBalance(Number(s.carbons)||16,Number(s.cycles)||0);b.label([0,4.2,0],'ACILA SATURADA PAR · '+r.carbons+'C',palette.mint,13);
 if(r.remainingCarbons){const p=[];for(let i=0;i<r.remainingCarbons;i++){const q=[(i-(r.remainingCarbons-1)/2)*.65,1.8+(i%2?.22:-.22),Math.sin(i*.5)*.3];b.sphere(q,.22,palette.C,'chain');p.push(q);}b.path(p,.07,palette.C,'chain');b.label([0,3.2,0],r.remainingCarbons+'C AINDA NA CADEIA',palette.C,12);b.target('chain','Cadeia restante');}
 for(let i=0;i<r.acetylCoA;i++){const x=(i%5-2)*2,y=-.7-Math.floor(i/5)*1.8;carbonCluster(b,2,[x,y,0],'acetyl',palette.gold);b.label([x,y-.7,0],'2C',palette.gold,11);}if(r.acetylCoA)b.target('acetyl','Acetil-CoA formado');
 b.label([0,-5,0],r.done+' / '+r.totalCycles+' CICLOS · '+r.acetylCoA+' ACETIL-CoA',palette.gold,13);symbol(b,[-4,-3.8,0],'NADH',palette.blue,'carrier',.37);symbol(b,[4,-3.8,0],'FADH₂',palette.blue,'carrier',.4);b.target('carrier','Carreadores de elétrons');b.stats.balance=r;
}
function anabolism(b,s){
 const protein=s.synthesis==='protein',step=s.step||0;
 if(!protein){const n=[4,10,15][step];glycogen(b,[0,0,0],n,'product','product','product');b.target('product','Glicogênio em construção');for(const x of [-3,0,3])symbol(b,[x,4,.3],'Glc',palette.gold,'unit',.4);b.label([0,5.2,0],'GLICOSE ATIVADA → RESERVA',palette.mint,12);}
 else{
  b.sphere([0,0,-.7],1.2,palette.blue,'ribosome',{alpha:.8});b.sphere([0,1.3,-.5],1.45,palette.blue,'ribosome',{alpha:.8});b.tube([-6,.1,.1],[6,.1,.1],.12,palette.purple,'ribosome');b.label([4,1.1,.1],'RNA MENSAGEIRO',palette.purple,11);
  const n=[2,8,16][step],p=[];for(let i=0;i<n;i++){const q=[-1.4-i*.32,-.4-i*.2,Math.sin(i*.7)*.7];p.push(q);b.sphere(q,.23,i%2?palette.mint:palette.gold,'product');}b.path(p,.07,palette.mint,'product');b.target('product','Cadeia polipeptídica');b.target('ribosome','Ribossomo');symbol(b,[4,-2,0],'AA',palette.gold,'unit',.4);b.label([4,-3,0],'AMINOÁCIDO',palette.gold,11);
 }
 b.target('unit',protein?'Aminoácidos':'Glicose ativada');symbol(b,[0,-4.3,0],'energia',palette.gold,'energy',.45);b.target('energy','Energia para a síntese');
}
function membrane(b){b.plane([[0,-3,-2],[0,3,-2],[0,3,2],[0,-3,2]],palette.blue,'membrane',.25);for(let i=-3;i<=3;i++)for(const z of [-1.4,0,1.4]){b.sphere([-.16,i*.8,z],.14,palette.blue,'membrane');b.sphere([.16,i*.8,z],.14,palette.blue,'membrane');}b.target('membrane','Barreira seletiva');}
function waterScene(b,s){
 const mode=s.transport||'osmosis',step=s.step||0;
 if(mode==='calcium'){
  b.plane([[-2.3,-3,-2],[-2.3,3,-2],[-2.3,3,2],[-2.3,-3,2]],palette.blue,'membrane',.25);b.label([-4.7,4,0],'RETÍCULO',palette.blue,13);b.label([2.7,4,0],'SARCOPLASMA',palette.mint,13);
  for(let i=0;i<8;i++){const x=step===0?-4.5:step===1?-3+i*.7:1+(i%4)*.9;symbol(b,[x,(i%4-1.5)*.7,Math.floor(i/4)*.7],'Ca',palette.mint,'calcium',.25);}b.arrow([-4,0,0],[2,0,0],palette.mint,'pump');b.label([2,-3.7,0],'Ca²⁺ → TROPONINA',palette.mint,12);b.target('calcium','Ca²⁺');b.target('pump','Liberação de Ca²⁺','O canal do retículo libera Ca²⁺ para o sarcoplasma. A cena não representa entrada pela membrana externa.');b.target('membrane','Membrana do retículo');return;
 }
 membrane(b);b.label([-4,4,0],mode==='osmosis'?'MAIS SOLUTO':'INTRACELULAR',palette.mint,12);b.label([4,4,0],mode==='osmosis'?'MENOS SOLUTO':'EXTRACELULAR',palette.blue,12);
 if(mode==='osmosis'){
  for(let i=0;i<10;i++)b.sphere([-3-(i%3)*.85,(Math.floor(i/3)-1.5)*.85,Math.sin(i)*.9],.23,palette.gold,'solute');for(let i=0;i<3;i++)b.sphere([3+i*.8,-1.3,0],.23,palette.gold,'solute');
  for(let i=0;i<7;i++){const x=i<3?-1.3-i*.3:step===0?2+(i-3)*.7:step===1?.8-(i-3)*.2:-1.3-(i-3)*.35;water(b,[x,(i%3-1)*1.2,Math.cos(i)*.9],'water',.55);}b.arrow([3,-2.9,0],[-3,-2.9,0],palette.mint,'water');b.label([0,-4,0],'FLUXO LÍQUIDO DE ÁGUA',palette.mint,12);b.target('water','Água');b.target('solute','Soluto não penetrante');
 }else{
  b.tube([-.65,-.8,0],[.65,.8,0],.45,palette.purple,'pump');
  if(mode==='pump'){
   for(let i=0;i<3;i++){const x=step===0?-2.4:step===1?0:2.4;symbol(b,[x,1.2+i*.65,.25],'Na',palette.gold,'sodium',.3);}
   for(let i=0;i<2;i++){const x=step===0?2.4:step===1?0:-2.4;symbol(b,[x,-1.5-i*.7,.25],'K',palette.purple,'potassium',.3);}
   b.arrow([-2,.8,0],[2,.8,0],palette.gold,'sodium');b.arrow([2,-1,0],[-2,-1,0],palette.purple,'potassium');b.label([0,-4,0],'3 Na⁺ FORA · 2 K⁺ DENTRO · 1 ATP',palette.gold,12);b.target('potassium','K⁺');b.stats.pump={sodiumOut:3,potassiumIn:2,atp:1};
  }else{
   for(let i=0;i<6;i++){const x=step===0?2.4+(i%2)*.75:step===1?1.5-i*.65:-2.4-(i%2)*.65;symbol(b,[x,(Math.floor(i/2)-1)*.75,.2],'Na',palette.gold,'sodium',.28);}b.arrow([2,0,0],[-2,0,0],palette.gold,'sodium');b.label([0,-4,0],'Na⁺ ENTRA POR CANAL → DESPOLARIZAÇÃO',palette.gold,12);
  }
  b.target('sodium','Na⁺');b.target('pump',mode==='pump'?'Na⁺/K⁺-ATPase':'Canal de Na⁺',mode==='pump'?'Transporte ativo usando ATP para manter gradientes.':'Fluxo por canal aberto a favor do gradiente eletroquímico; não é a bomba de Na⁺/K⁺.');
 }
}
function acidbase(b,s){
 // CO2 and water, carbonic acid, bicarbonate and H+: different chemical scales kept separate.
 const co=[-5,1.5,0];atom(b,'C',co,'co2');for(const dx of [-1.1,1.1]){const o=[co[0]+dx,co[1],0];atom(b,'O',o,'co2');bond(b,co,o,'co2',true);}water(b,[-5,-1.5,0]);b.label([-5,3,0],'CO₂ + H₂O',palette.blue,13);
 const addAcid=(center,id,acid)=>{atom(b,'C',center,id);for(let i=0;i<3;i++){const a=i*Math.PI*2/3,p=[center[0]+Math.cos(a)*1.2,center[1]+Math.sin(a)*1.2,0];atom(b,'O',p,id);bond(b,center,p,id,i===0);if(i===1||i===2&&acid){const h=[p[0]+Math.cos(a)*.7,p[1]+Math.sin(a)*.7,0];atom(b,'H',h,id);bond(b,p,h,id);}}};
 const ph=Number.isFinite(Number(s.ph))?Number(s.ph):7.4,more=ph<7.4,less=ph>7.4,ratio=relativeHydrogen(ph);
 addAcid([0,0,0],'water',true);addAcid([5,1,0],'bicarbonate',false);b.label([0,2.6,0],'H₂CO₃',palette.mint,13);b.label([5,3,0],'HCO₃⁻',palette.mint,13);b.arrow([-3.1,.15,0],[-1.6,.15,0],palette.muted,'co2');b.arrow([-1.6,-.15,0],[-3.1,-.15,0],palette.muted,'co2');b.arrow([1.7,.15,0],[3.2,.15,0],less?palette.blue:palette.muted,'bicarbonate');b.arrow([3.2,-.15,0],[1.7,-.15,0],more?palette.pink:palette.muted,'bicarbonate');
 // Density is qualitative, compressed logarithmically; exact ratios appear in the readout.
 const count=Math.max(1,Math.min(20,Math.round(10+(7.4-ph)*9)));
 for(let i=0;i<20;i++){const p=[3.4+(i%5)*.7,-1.7-Math.floor(i/5)*.55,.2],visible=i<count;b.sphere(p,.2,visible?palette.pink:palette.muted,'hydrogen',{alpha:visible?1:.12});if(visible)b.label([p[0],p[1],p[2]+.3],'H⁺','#132528',10);}
 b.label([0,4.2,0],'pH '+ph.toFixed(2).replace('.',',')+' · H⁺ '+ratio.toFixed(2).replace('.',',')+'×',more?palette.pink:less?palette.blue:palette.gold,14);
 b.label([-2.2,-2.9,0],more?'ADIÇÃO DE H⁺: TAMPÃO CAPTA':less?'REMOÇÃO DE H⁺: TAMPÃO REPÕE':'TAMPÃO CAPTA OU LIBERA H⁺',more?palette.pink:palette.blue,10);
 b.label([0,-4.5,0],'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻',palette.mint,13);b.target('co2','CO₂');b.target('water','Água e ácido carbônico','H₂O participa do equilíbrio; H₂CO₃ é ácido carbônico. As formas são esquemáticas.');b.target('bicarbonate','Bicarbonato');b.target('hydrogen','H⁺','Menor pH corresponde a mais H⁺. A densidade de símbolos é qualitativa; confira a razão exata no controle acima.');b.stats.relativeHydrogen=ratio;b.stats.hydrogenNanomolar=hydrogenNanomolar(ph);
}
function enzymes(b,s){
 const step=s.step||0,k=enzymeKinetics(s.substrate,s.temperature,s.enzymePh),points=[];
 if(k.denatured){for(let i=0;i<36;i++){const p=[(i-17.5)*.3,Math.sin(i*.6)*1.1,Math.cos(i*.4)];points.push(p);b.sphere(p,.2,palette.muted,'enzyme');}b.path(points,.11,palette.muted,'enzyme');}
 else{
  for(let i=0;i<44;i++){const y=1-2*(i+.5)/44,r=Math.sqrt(1-y*y),a=i*2.399963,p=[Math.cos(a)*r*2.3,y*2.3,Math.sin(a)*r*2.3];if(p[0]>1.6&&Math.abs(p[1])<1.1)continue;b.sphere(p,.53,palette.mint,'enzyme');points.push(p);}
 }
 for(const [y,occupancy,text] of [[-.85,1-k.acidDeprotonated,k.acidDeprotonated>.5?'A⁻':'AH'],[.85,k.basicProtonated,k.basicProtonated>.5?'BH⁺':'B']]){
  b.sphere([1.5,y,1.1],.3,k.denatured?palette.muted:palette.gold,'active');
  b.sphere([2.12,y,1.3],.24,palette.pink,'active',{alpha:.08+.92*occupancy});
  b.label([3.3,y*2.25,1.3],text+' · H⁺ '+Math.round(occupancy*100)+'%',palette.gold,12);
 }
 const sx=step===0?4.5:1.8;
 if(step<2){symbol(b,[sx,0,1.2],'S',palette.purple,'substrate',.45);symbol(b,[sx,.65,1.2],'S',palette.purple,'substrate',.38);b.tube([sx,0,1.2],[sx,.65,1.2],.12,palette.purple,'substrate');b.target('substrate','Substrato');}
 else{symbol(b,[3.8,-1.4,1.1],'P1',palette.purple,'product',.4);symbol(b,[5,1.2,1.1],'P2',palette.purple,'product',.4);b.target('product','Produtos liberados');}
 b.label([0,3.5,0],k.denatured?'ESTRUTURA ALTERADA · MODELO HIPOTÉTICO':'ENZIMA HIPOTÉTICA · pH '+k.pH.toFixed(1).replace('.',','),palette.mint,12);
 const activity=k.vmax/100;b.tube([-2.4,-2.8,0],[2.4,-2.8,0],.16,palette.muted,'active');if(activity>0)b.tube([-2.4,-2.8,.1],[-2.4+4.8*activity,-2.8,.1],.16,activity>.65?palette.mint:palette.pink,'active');
 b.label([0,-3.4,0],'ATIVIDADE RELATIVA · '+Math.round(activity*100)+'%',palette.gold,13);b.label([0,-4.1,0],'E + S ⇌ ES → E + P',palette.mint,12);b.target('enzyme','Enzima');b.target('active','Sítio ativo','Neste exemplo, a catálise requer A⁻ e BH⁺. O pH muda a proporção dessas formas. A esfera rosa representa a ocupação por H⁺ e a barra mostra a atividade relativa; os grupos e os valores são hipotéticos.');b.stats.kinetics=k;
}
const scenes={carbohydrates,lipids,proteins,muscle,glycolysis,krebs,oxidative,beta,anabolism,water:waterScene,acidbase,enzymes};
export function createBiochemistryScene(topic,state={}){state={step:0,...state};const b=builder();(scenes[topic]||scenes.carbohydrates)(b,state);return {shapes:b.shapes,labels:b.labels,targets:b.targets,stats:b.stats,camera:{yaw:topic==='lipids'&&state.step===2?-.38:-.22,pitch:['muscle','oxidative','water'].includes(topic)?-.2:-.07}};}
