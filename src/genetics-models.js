// All coordinates describe rotatable 3D educational geometry, not atomic models.
export const colors={mint:'#9cd7b5',blue:'#83bada',gold:'#f0cb76',pink:'#de91ab',purple:'#a699d8',muted:'#59797c',A:'#f0cb76',T:'#de91ab',G:'#9cd7b5',C:'#83bada',U:'#b5a0e3'};
export const complement=s=>[...s].map(b=>({A:'T',T:'A',G:'C',C:'G'}[b]??'N')).join('');
const bases='TCAG';
// NCBI translation table 1, in T/C/A/G order for each position.
const amino='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
const aminoNames={F:'Phe',L:'Leu',S:'Ser',Y:'Tyr','*':'Parada',C:'Cys',W:'Trp',P:'Pro',H:'His',Q:'Gln',R:'Arg',I:'Ile',M:'Met',T:'Thr',N:'Asn',K:'Lys',V:'Val',A:'Ala',D:'Asp',E:'Glu',G:'Gly'};
export function translate(sequence){
 const dna=sequence.replaceAll('U','T').toUpperCase(),result=[];
 for(let i=0;i+2<dna.length;i+=3){const codon=dna.slice(i,i+3),idx=bases.indexOf(codon[0])*16+bases.indexOf(codon[1])*4+bases.indexOf(codon[2]);const aa=/^[TCAG]{3}$/.test(codon)?amino[idx]:'?';result.push({codon,amino:aa,label:aminoNames[aa]||'?',position:i});if(aa==='*')break;}
 return result;
}
export const originalDNA='ATGGAACTGTAA';
export function mutation(kind='original'){
 const changes={original:{sequence:originalDNA,label:'Sem alteração',description:'Met–Glu–Leu e parada, no fragmento original.'},
  synonymous:{sequence:'ATGGAGCTGTAA',label:'Sinônima',description:'GAA→GAG. Ambos codificam Glu; o aminoácido é mantido neste fragmento.'},
  missense:{sequence:'ATGGCACTGTAA',label:'Missense',description:'GAA→GCA. Glu é substituído por Ala; o quadro de leitura continua.'},
  nonsense:{sequence:'ATGTAACTGTAA',label:'Nonsense',description:'GAA→TAA. Surge uma parada antes da parada original.'},
  insertion:{sequence:'ATGAGA ACTGTAA'.replaceAll(' ',''),label:'Inserção de uma base',description:'Uma A é inserida após ATG. As trincas seguintes são reorganizadas: ocorre frameshift.'},
  deletion:{sequence:'ATGAACTGTAA',label:'Deleção de uma base',description:'A G após ATG é removida. As trincas seguintes se reorganizam: ocorre frameshift.'},
  inframe:{sequence:'ATGCTGTAA',label:'Deleção de três bases',description:'A trinca GAA é removida. O quadro é preservado, mas Glu desaparece da cadeia.'}};
 const result=changes[kind]||changes.original;
 return {...result,translated:translate(result.sequence),codons:result.sequence.match(/.{1,3}/g)||[]};
}
export function punnett(pattern='recessive',mother, father){
 if(pattern==='xlinked'){
  mother=['XDXD','XDXd','XdXd'].includes(mother)?mother:'XDXd';father=['XDY','XdY'].includes(father)?father:'XDY';
  const mg=mother.match(/X[Dd]/g),fg=father.match(/X[Dd]|Y/g),cells=[];
  for(const m of mg)for(const f of fg){const xy=f==='Y',affected=xy?m==='Xd':m==='Xd'&&f==='Xd',carrier=!xy&&m!==f;cells.push({alleles:[m,f],genotype:m+f,display:[m,f].map(a=>a==='Y'?'Y':a==='XD'?'Xᴰ':'Xᵈ').join(''),status:affected?'Afetado no modelo':carrier?'Heterozigoto XX':'Sem a variante',kind:affected?'affected':carrier?'carrier':'unaffected',probability:25,xy});}
  return {mother,father,motherGametes:mg,fatherGametes:fg,cells,affected:cells.filter(c=>c.kind==='affected').length*25,carrier:cells.filter(c=>c.kind==='carrier').length*25,unaffected:cells.filter(c=>c.kind==='unaffected').length*25,xyAffected:cells.filter(c=>c.xy&&c.kind==='affected').length/2*100,xxHeterozygous:cells.filter(c=>!c.xy&&c.kind==='carrier').length/2*100};
 }
 mother=['AA','Aa','aa'].includes(mother)?mother:'Aa';father=['AA','Aa','aa'].includes(father)?father:(pattern==='dominant'?'aa':'Aa');
 const cells=[];
 for(const m of mother)for(const f of father){const genotype=[m,f].sort().join(''),affected=pattern==='dominant'?genotype!=='aa':genotype==='aa',carrier=pattern==='recessive'&&genotype==='Aa';cells.push({alleles:[m,f],genotype,display:genotype,status:affected?'Afetado no modelo':carrier?'Portador heterozigoto':'Não afetado no modelo',kind:affected?'affected':carrier?'carrier':'unaffected',probability:25});}
 return {mother,father,motherGametes:[...mother],fatherGametes:[...father],cells,affected:cells.filter(c=>c.kind==='affected').length*25,carrier:cells.filter(c=>c.kind==='carrier').length*25,unaffected:cells.filter(c=>c.kind==='unaffected').length*25};
}

function builder(){
 const shapes=[],labels=[],targets=[],stats={};
 const sphere=(p,r,color,id,extra={})=>shapes.push({type:'sphere',p,r,color,id,...extra});
 const tube=(a,b,r,color,id,extra={})=>shapes.push({type:'tube',a,b,r,color,id,...extra});
 const path=(points,r,color,id,extra={})=>{for(let i=1;i<points.length;i++)tube(points[i-1],points[i],r,color,id,extra);};
 const plane=(points,color,id,alpha=.25)=>shapes.push({type:'plane',points,color,id,alpha});
 const label=(p,text,color='#d6e7e2',size=13)=>labels.push({p,text,color,size});
 const target=(id,label,body,p)=>targets.push({id,label,body,p});
 return {shapes,labels,targets,stats,sphere,tube,path,plane,label,target};
}
function helix(b,{count=18,sequence='ATGCGTACGATCGTACGA',center=[0,0,0],radius=1.35,spacing=.6,phase=0,left=colors.mint,right=colors.blue,oldNew=false,highlight=false,baseLabels=true,idLeft='backbone',idRight='backbone',idBase='base'}){
 const strands=[[],[]],pairs=[];
 const offset=(x,y,z)=>[x+center[0],y+center[1],z+center[2]];
 for(let i=0;i<count;i++){
  const y=(i-(count-1)/2)*spacing,a=i*.61+phase,p=offset(Math.cos(a)*radius,y,Math.sin(a)*radius),q=offset(-Math.cos(a)*radius,y,-Math.sin(a)*radius),base=sequence[i%sequence.length],other=complement(base);strands[0].push(p);strands[1].push(q);pairs.push([base,other]);
  const mid=offset(0,y,0),factor=.28,pa=p.map((v,j)=>v+(mid[j]-v)*factor),qa=q.map((v,j)=>v+(mid[j]-v)*factor),active=highlight&&i>=5&&i<=12;
  b.sphere(p,.18,active?colors.gold:left,active?'gene':idLeft);b.sphere(q,.18,active?colors.gold:right,active?'gene':idRight);
  b.tube(p,pa,.07,left,idLeft);b.tube(q,qa,.07,right,idRight);
  b.tube(pa,mid,.145,colors[base],active?'gene':idBase);b.tube(mid,qa,.145,colors[other],active?'gene':idBase);
  if(baseLabels&&i%2===0){b.label(pa.map((v,j)=>v*.5+mid[j]*.5),base, '#f4f6ef',11);b.label(qa.map((v,j)=>v*.5+mid[j]*.5),other,'#f4f6ef',11);}
 }
 b.path(strands[0],.12,left,idLeft);b.path(strands[1],.12,right,idRight);
 b.label(strands[0][0].map((v,j)=>v+(j===1?-.7:0)),'5′',left,15);b.label(strands[0].at(-1).map((v,j)=>v+(j===1?.7:0)),'3′',left,15);
 b.label(strands[1][0].map((v,j)=>v+(j===1?-.7:0)),'3′',right,15);b.label(strands[1].at(-1).map((v,j)=>v+(j===1?.7:0)),'5′',right,15);
 if(oldNew)b.stats.strandOrigins=['parental','new'];
 b.stats.basePairs=pairs;
 return strands;
}
function chromosome(b,{center=[0,0,0],size=4,color=colors.purple,id='chromatid',centromereId='centromere',acro=false,banded=true,slim=false}){
 const [x,y,z]=center,p=size*(acro?.14:.36),q=size-p,w=size*(slim?.085:.18),r=size*(slim?.07:.115);
 for(const sign of [-1,1]){
  const top=[x+sign*w,y+p,z+.15*sign],mid=[x+sign*r*.3,y,z],bottom=[x-sign*w*.85,y-q,z-.15*sign];
  b.tube(top,mid,r,color,id);b.tube(mid,bottom,r,color,id);b.sphere(top,r,color,id);b.sphere(bottom,r,color,id);
  if(banded)for(let i=1;i<8;i++){
   const t=i/8,point=mid.map((v,j)=>v+(bottom[j]-v)*t),step=r*.28;
   b.tube(point.map((v,j)=>v-(j===1?step:0)),point.map((v,j)=>v+(j===1?step:0)),r*1.025,i%3===0?'#ede1f0':'#8578b0',id);
  }
 }
 b.sphere([x,y,z+.03],r*1.15,colors.gold,centromereId);
}
function dnaScene(b,state){
 helix(b,{highlight:state.step===1});
 b.target('backbone','Esqueleto açúcar–fosfato',null,[1.3,0,0]);b.target('base','Pares de bases',null,[0,1,0]);
 if(state.step===1)b.target('gene','Região de um gene',null,[0,0,0]);
 b.label([0,7,0],state.step===1?'UM RECORTE DE GENE':'DUPLA HÉLICE',colors.mint,12);
}
function chromatinScene(b,state){
 if(state.step===0){helix(b,{idLeft:'dna',idRight:'dna',idBase:'dna'});b.target('dna','DNA',null,[0,0,0]);return;}
 if(state.step===1){
  const points=[];
  for(let j=0;j<4;j++){
   const center=[(j-1.5)*3.2,Math.sin(j)*.8,Math.cos(j)*1.2];
   for(let k=0;k<8;k++){const a=k*Math.PI/4;b.sphere([center[0]+Math.cos(a)*.65,center[1]+Math.sin(a)*.65,center[2]],.42,colors.purple,'histone');}
   for(let k=0;k<=48;k++){const a=k/48*Math.PI*3.5;points.push([center[0]+Math.cos(a)*1.25,center[1]+Math.sin(a)*1.25,center[2]+(k/48-.5)*1.4]);}
  }
  b.path(points,.12,colors.mint,'dna');b.target('histone','Histonas',null,[1.6,0,0]);b.target('dna','DNA na cromatina',null,[0,0,0]);b.label([0,3,0],'NUCLEOSSOMOS',colors.mint,12);
 }else{
  chromosome(b,{center:[0,1,0],size:9});b.target('chromatid','Cromátides-irmãs',null,[-1.5,-2,0]);b.target('centromere','Centrômero',null,[0,1,0]);b.label([-3.3,3.5,0],'p · braço curto');b.label([3.3,-3.1,0],'q · braço longo');b.label([0,5.4,0],'UM CROMOSSOMO DUPLICADO',colors.mint,12);
 }
}
function replicationScene(b,state){
 const step=state.step||0;
 if(step===0){helix(b,{count:14,left:colors.blue,right:colors.blue,idLeft:'old',idRight:'old',idBase:'old'});}
 else if(step===1){
  for(let side=0;side<2;side++){
   const p=[];for(let i=0;i<14;i++){const y=(i-6.5)*.58,a=i*.61+side*Math.PI;p.push([(side?2.3:-2.3)+Math.cos(a)*.6,y,Math.sin(a)*.6]);b.sphere(p.at(-1),.18,colors.blue,'old');}
   b.path(p,.12,colors.blue,'old');b.label([side?2.3:-2.3,5,0],side?'FITA PARENTAL 2':'FITA PARENTAL 1',colors.blue,12);
  }
 }else{
  const count=step===2?8:14;
  helix(b,{count,sequence:'ATGCGTACGATCGT',center:[-3,0,0],radius:.92,spacing:.58,left:colors.blue,right:colors.gold,idLeft:'old',idRight:'new',idBase:'new',baseLabels:false,oldNew:true});
  helix(b,{count,sequence:complement('ATGCGTACGATCGT'),center:[3,0,0],radius:.92,spacing:.58,left:colors.gold,right:colors.blue,idLeft:'new',idRight:'old',idBase:'new',baseLabels:false,oldNew:true});
  b.stats.daughters=[{parentalStrands:1,newStrands:1},{parentalStrands:1,newStrands:1}];
  b.label([-3,5.4,0],step===2?'SÍNTESE':'MOLÉCULA 1',colors.mint,12);b.label([3,5.4,0],step===2?'SÍNTESE':'MOLÉCULA 2',colors.mint,12);
 }
 b.target('old','Fita parental',null,[-2,0,0]);if(step>=2)b.target('new','Fita nova',null,[2,0,0]);
}
function sequenceRail(b,sequence,y,z,id,{start=-6,spacing=1.07,label=true,changed=[]}={}){
 const points=[];
 [...sequence].forEach((base,i)=>{const p=[start+i*spacing,y,z+Math.sin(i*.8)*.2];points.push(p);b.sphere(p,.3,colors[base]||colors.muted,id);if(label)b.label([p[0],p[1],p[2]+.4],base,'#142625',14);if(changed.includes(i))b.sphere([p[0],p[1]-.55,p[2]],.07,colors.gold,id);});
 b.path(points,.09,colors.muted,id);return points;
}
function expressionScene(b,state){
 const step=state.step||0;
 sequenceRail(b,originalDNA,2.3,0,'dna');sequenceRail(b,complement(originalDNA),.9,0,'dna');
 for(let i=0;i<12;i++)b.tube([-6+i*1.07,.9,0],[-6+i*1.07,2.3,0],.055,colors.muted,'dna');
 b.label([-6.9,2.3,0],'5′');b.label([6.9,2.3,0],'3′');b.label([-6.9,.9,0],'3′');b.label([6.9,.9,0],'5′');b.label([0,3.7,0],'DNA · CODIFICADORA / MOLDE',colors.mint,12);
 b.target('dna','DNA do fragmento',null,[0,1.6,0]);
 if(step>=1){
  const rna=originalDNA.replaceAll('T','U');sequenceRail(b,step===1?rna.slice(0,6):rna,-2.3,0,'rna');b.target('rna','RNA mensageiro',null,[0,-2.3,0]);b.label([0,-3.3,0],'RNA · 5′ → 3′',colors.purple,12);
  if(step===1){b.sphere([-.6,.5,-.4],1.3,colors.purple,'polymerase',{alpha:.65});b.sphere([-.5,-.3,0],.7,colors.purple,'polymerase');b.target('polymerase','RNA polimerase',null,[-.5,.5,0]);b.label([2.1,-.5,0],'RNA polimerase',colors.purple,12);}
 }
 if(step===3){
  b.sphere([-.6,-2.65,-.6],1.05,colors.blue,'ribosome',{alpha:.65});b.sphere([-.6,-1.4,-.45],1.32,colors.blue,'ribosome',{alpha:.65});b.target('ribosome','Ribossomo',null,[-.6,-2,0]);
  const aminoPoints=[[-1,-4.1,0],[-2.5,-4.9,.6],[-4,-4.35,1.1]];
  b.path(aminoPoints,.1,colors.gold,'protein');['Met','Glu','Leu'].forEach((s,i)=>{b.sphere(aminoPoints[i],.4,colors.gold,'protein');b.label(aminoPoints[i].map((v,j)=>v+(j===1?-.75:0)),s,colors.gold,12);});
  b.target('protein','Cadeia de aminoácidos',null,[-2.5,-4.9,.6]);b.label([5,-4.5,0],'UAA · PARADA',colors.pink,12);
 }
}
function mutationsScene(b,state){
 const m=mutation(state.variant);
 sequenceRail(b,originalDNA,2.6,0,'original');sequenceRail(b,m.sequence,-1.5,.2,'variant',{changed:m.sequence===originalDNA?[]:[3,4,5]});
 b.label([0,4.1,0],'ORIGINAL',colors.mint,12);b.label([0,.1,0],m.label.toUpperCase(),colors.gold,12);
 for(const [sequence,y,id] of [[originalDNA,1.5,'original'],[m.sequence,-2.6,'variant']]){
  for(let i=0;i<sequence.length;i+=3){const x=-6+(i+1)*1.07;b.tube([x-1,y,.2],[x+1,y,.2],.04,colors.muted,id);}
  translate(sequence).forEach((a,i)=>{const x=-6+(i*3+1)*1.07;b.sphere([x,y-1.1,.2],.32,a.amino==='*'?colors.pink:colors.gold,id);b.label([x,y-1.95,.2],a.label,a.amino==='*'?colors.pink:colors.gold,13);});
 }
 b.target('original','Sequência original',null,[0,2.6,0]);b.target('variant','Sequência alterada',m.description,[0,-1.5,0]);b.stats.mutation=m;
}
const chromosomeLengths=[5,4.9,4.6,4.5,4.25,4.05,3.8,3.6,3.45,3.35,3.35,3.2,2.8,2.65,2.55,2.45,2.3,2.2,1.9,1.85,1.45,1.6,3.5];
function karyotypeScene(b,state){
 const trisomy=Number(state.trisomy)||0,xy=state.sex==='XY',count=46+(trisomy?1:0);
 for(let i=1;i<=23;i++){
  const row=Math.floor((i-1)/8),col=(i-1)%8,cx=(col-3.5)*3.2,cy=5.2-row*6.1,len=chromosomeLengths[i-1]*.72,id='chr-'+i,n=i===trisomy?3:2;
  const separation=n===3?.82:1.25;
  for(let j=0;j<n;j++)chromosome(b,{center:[cx+(j-(n-1)/2)*separation,cy,Math.sin(i*.65)*.15],size:i===23&&xy&&j===1?1.55:len,color:j===2?colors.gold:i===23?colors.pink:colors.purple,id,centromereId:id,acro:[13,14,15,21,22].includes(i),banded:false,slim:true});
  b.label([cx,cy-len-.4,0],i===23?(xy?'X Y':'X X'):String(i),i===trisomy?colors.gold:'#c3d3ce',13);
  b.target(id,i===23?'Cromossomos sexuais '+(xy?'XY':'XX'):'Cromossomo '+i,i===trisomy?'Três cópias do cromossomo '+i+'. A cópia adicional está em dourado.':'Duas cópias no grupo '+(i===23?'sexual':i)+'. Cada X desenhado representa um cromossomo duplicado.',[cx,cy-1,0]);
 }
 b.stats.chromosomeCount=count;b.stats.trisomy=trisomy;b.label([0,9.2,0],count+' CROMOSSOMOS · '+(trisomy?'TRISSOMIA '+trisomy:'ARRANJO TÍPICO'),colors.mint,14);
}
function inheritanceScene(b,state){
 const result=punnett(state.pattern,state.mother,state.father),statusColors={affected:colors.pink,carrier:colors.gold,unaffected:colors.mint};
 for(let i=0;i<4;i++){
  const cell=result.cells[i],x=(i%2?3:-3),y=(i<2?2.3:-2.3),z=.2;
  b.plane([[x-2.6,y-1.9,-.7],[x+2.6,y-1.9,-.7],[x+2.6,y+1.9,-.7],[x-2.6,y+1.9,-.7]],statusColors[cell.kind],'cell-'+i,.12);
  for(let j=0;j<2;j++){const p=[x+(j?.55:-.55),y+.3,z+j*.7];b.sphere(p,.63,cell.alleles[j].includes('d')||cell.alleles[j]==='a'?colors.pink:colors.mint,'cell-'+i);b.label([p[0],p[1],p[2]+.75],cell.alleles[j]==='XD'?'Xᴰ':cell.alleles[j]==='Xd'?'Xᵈ':cell.alleles[j],'#142625',18);}
  b.label([x,y-1,1],cell.display+' · 25%',statusColors[cell.kind],15);b.target('cell-'+i,cell.display+' · 25%',cell.status+'. Uma combinação equiprovável de gametas.',[x,y,1]);
 }
 result.fatherGametes.forEach((g,i)=>b.label([i?3:-3,5.5,0],(g==='XD'?'Xᴰ':g==='Xd'?'Xᵈ':g)+' · paterno',colors.blue,12));
 result.motherGametes.forEach((g,i)=>b.label([-7.2,i?-2.3:2.3,0],g==='XD'?'Xᴰ':g==='Xd'?'Xᵈ':g,colors.gold,15));
 b.stats.punnett=result;
}
function duchenneScene(b,state){
 const impaired=state.step===1;
 b.plane([[-7,.1,-3],[7,.1,-3],[7,.1,3],[-7,.1,3]],colors.blue,'membrane',.3);
 for(let row=0;row<2;row++)for(let i=-6;i<=6;i++)for(let j=-2;j<=2;j++){
  const x=i,z=j*1.05,y=row?.3:-.15;b.sphere([x,y,z],.15,colors.blue,'membrane');b.tube([x,y,z],[x,row?0:.02,z],.07,colors.muted,'membrane');
 }
 const actin=[];for(let i=0;i<24;i++){const p=[-6.5+i*.56,-3.25+Math.sin(i*.7)*.24,Math.cos(i*.7)*.25];actin.push(p);b.sphere(p,.29,colors.pink,'actin');}b.path(actin,.11,colors.pink,'actin');
 for(const x of [-3.7,3.2]){
  b.tube([x,-.75,0],[x,1,0],.43,colors.purple,'complex');b.sphere([x,1.1,0],.57,colors.purple,'complex');
  if(!impaired){const p=[[x-1.6,-3.1,0],[x-1.1,-2.5,.2],[x-.6,-1.85,.2],[x,-.75,0]];b.path(p,.18,colors.gold,'dystrophin');p.forEach(s=>b.sphere(s,.2,colors.gold,'dystrophin'));}
  else{for(let k=0;k<4;k++)b.sphere([x-1.5+k*.45,-3+k*.56,-.2],.11,colors.muted,'dystrophin',{alpha:.5});}
  const extracellular=[[x,1.65,0],[x-1,2.5,.8],[x+1,3.1,-.6],[x+2.2,2.6,.4]];b.path(extracellular,.14,colors.mint,'matrix');extracellular.forEach(p=>b.sphere(p,.23,colors.mint,'matrix'));
 }
 b.label([0,4.2,0],'MATRIZ EXTRACELULAR',colors.mint,12);b.label([0,-4.4,0],'INTERIOR DA FIBRA · ACTINA',colors.pink,12);b.label([0,1,3.5],'SARCOLEMA',colors.blue,12);b.label([0,-1.8,2],impaired?'LIGAÇÃO COMPROMETIDA':'DISTROFINA',impaired?colors.pink:colors.gold,12);
 b.target('actin','Citoesqueleto de actina',null,[0,-3.25,0]);b.target('dystrophin','Distrofina',impaired?'Os pontos mostram a ligação ausente ou comprometida no esquema. Não representam fragmentos reais da proteína.':null,[-4.2,-2,0]);b.target('membrane','Sarcolema',null,[0,0,0]);b.target('complex','Complexo da membrana',null,[3.2,1,0]);b.target('matrix','Matriz extracelular',null,[4,2.5,0]);
}
const scenes={dna:dnaScene,chromatin:chromatinScene,replication:replicationScene,expression:expressionScene,mutations:mutationsScene,karyotype:karyotypeScene,inheritance:inheritanceScene,duchenne:duchenneScene};
export function createScene(topic,state={}){const b=builder();(scenes[topic]||scenes.dna)(b,state);return {shapes:b.shapes,labels:b.labels,targets:b.targets,stats:b.stats};}
