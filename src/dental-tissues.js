/**
 * Fichas didáticas da macro e microanatomia dentária.
 * São descrições gerais, NÃO meshes segmentadas nem coordenadas clínicas.
 * Referências: ADA MouthHealthy (https://www.mouthhealthy.org/all-topics-a-z/tooth)
 * e NCBI StatPearls Teeth (https://www.ncbi.nlm.nih.gov/books/NBK557543/).
 */
export const TOOTH_TISSUE_CARDS = Object.freeze([
 {
  id:'crown',title:'Coroa',type:'Macroanatomia',side:'left',anchor:'crown',color:'#f4d6a2',
  role:'Permite cortar, perfurar ou triturar alimentos conforme o tipo dentário.',
  location:'Parte anatômica revestida por esmalte; pode não coincidir com a coroa clínica visível quando há alteração da margem gengival.',
  detail:'Apresenta borda incisal ou superfície oclusal, além das faces vestibular, lingual/palatina, mesial e distal.',
  note:'Coroa anatômica e coroa clínica são conceitos diferentes.'
 },
 {
  id:'neck',title:'Colo (região cervical)',type:'Macroanatomia',side:'left',anchor:'neck',color:'#b7d6a6',
  role:'Delimita a transição entre coroa e raiz e constitui referência para a inserção e a saúde gengival.',
  location:'Região da junção cemento-esmalte (JCE), próxima à margem gengival.',
  detail:'A JCE marca a interface entre o esmalte coronário e o cemento radicular.',
  note:'A posição da gengiva pode variar em relação à JCE.'
 },
 {
  id:'root',title:'Raiz ou raízes',type:'Macroanatomia',side:'left',anchor:'root',color:'#d9ad90',
  role:'Mantém o dente no alvéolo por meio do ligamento periodontal e distribui forças mastigatórias.',
  location:'Porção radicular normalmente alojada no osso alveolar e revestida por cemento.',
  detail:'Abriga o sistema de canais radiculares, com comunicação neurovascular pelo forame apical.',
  note:'Número, curvatura e canais das raízes variam entre dentes e indivíduos.'
 },
 {
  id:'enamel',title:'Esmalte',type:'Tecido mineralizado',side:'left',anchor:'crown',color:'#e9e5cc',
  role:'Protege a dentina coronária contra desgaste e desafios químicos e mecânicos.',
  location:'Camada externa da coroa anatômica.',
  detail:'É o tecido mais mineralizado do organismo. O esmalte maduro não possui vasos ou nervos e não se regenera biologicamente.',
  note:'É vulnerável à desmineralização ácida; pode ocorrer remineralização superficial.'
 },
 {
  id:'dentin',title:'Dentina',type:'Tecido mineralizado',side:'right',anchor:'center',color:'#edca80',
  role:'Forma a maior parte do volume dentário, sustenta o esmalte e transmite estímulos pela rede de túbulos dentinários.',
  location:'Abaixo do esmalte na coroa e do cemento na raiz, envolvendo a cavidade pulpar.',
  detail:'Formada por odontoblastos; pode apresentar dentina primária, secundária e terciária.',
  note:'A exposição de túbulos pode contribuir para hipersensibilidade dentinária.'
 },
 {
  id:'cementum',title:'Cemento',type:'Tecido mineralizado',side:'right',anchor:'root',color:'#c9b5a3',
  role:'Reveste a raiz e oferece inserção às fibras do ligamento periodontal.',
  location:'Superfície externa da raiz, sobre a dentina radicular.',
  detail:'Integra o periodonto de sustentação e auxilia a conexão do dente com o osso alveolar.',
  note:'Diferentemente do esmalte, pode continuar sendo depositado ao longo da vida.'
 },
 {
  id:'pulp',title:'Polpa dentária',type:'Tecido conjuntivo',side:'right',anchor:'center',color:'#e99b9f',
  role:'Participa da formação de dentina, nutrição, sensibilidade e resposta de defesa do complexo dentino-pulpar.',
  location:'Interior da câmara pulpar e dos canais radiculares.',
  detail:'Tecido conjuntivo vivo, com vasos, nervos, fibroblastos e odontoblastos na periferia.',
  note:'A forma e o número dos canais variam; não estão individualizados no modelo 3D desta base.'
 }
]);

export function rootMorphologyNote(fdi){
 const unit=Number(fdi)%10;
 const quadrant=Math.floor(Number(fdi)/10);
 const upper=quadrant===1||quadrant===2;
 if(unit===1||unit===2||unit===3)return 'Geralmente apresenta uma raiz; anomalias e variações são possíveis.';
 if(unit===4)return upper?'O primeiro pré-molar superior frequentemente possui duas raízes, mas também pode apresentar uma.':'O primeiro pré-molar inferior geralmente possui uma raiz, com variações de raízes e canais.';
 if(unit===5)return 'O segundo pré-molar geralmente apresenta uma raiz, embora haja variações de canais e número de raízes.';
 if(unit===6||unit===7)return upper?'Molares superiores geralmente apresentam três raízes (mesiovestibular, distovestibular e palatina), com variações.':'Molares inferiores geralmente apresentam duas raízes (mesial e distal), com variações.';
 return 'A morfologia radicular exige observação individual; este modelo não demonstra canais internos.';
}
export function cardsForTooth(part){
 if(part?.category!=='teeth'||!part.fdi)return [];
 return TOOTH_TISSUE_CARDS.map(card=>card.id==='root'?{...card,note:rootMorphologyNote(part.fdi)}:{...card});
}
