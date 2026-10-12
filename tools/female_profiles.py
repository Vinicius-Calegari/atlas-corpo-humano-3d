import json,pathlib
ROOT=pathlib.Path(__file__).resolve().parents[1]
facts={}
ref='https://openstax.org/books/anatomy-and-physiology-2e/pages/27-2-anatomy-and-physiology-of-the-ovarian-reproductive-system'
rows='''
Ovary|Parede lateral da pelve, na região da fossa ovárica.|Córtex com folículos e medula vascular.|Relaciona-se à tuba uterina, mesovário, ligamento próprio e ligamento suspensor.|Produz oócitos e hormônios, incluindo estrógenos e progesterona.
Vagina|Canal fibromuscular entre o colo uterino e o vestíbulo.|Mucosa, camada muscular e adventícia; fórnices ao redor do colo.|Anterior à parede retal; posterior à bexiga e uretra.|Permite saída do fluxo menstrual e participa da relação sexual e do canal de parto.
Body of uterus|Parte principal do útero acima do istmo, na pelve.|Parede composta por endométrio, miométrio e revestimento externo.|Entre a bexiga e o reto; continuidade com fundo e colo.|Abriga a cavidade onde ocorre implantação e desenvolvimento gestacional.
Fundus of uterus|Parte superior do útero acima das entradas das tubas.|Parede uterina com miométrio e endométrio.|Entre os cornos uterinos, superior ao corpo.|Integra a parede muscular uterina e participa das contrações.
Cervix of uterus|Porção inferior do útero, parcialmente projetada na vagina.|Canal cervical, porção supravaginal e porção vaginal.|Entre corpo uterino e vagina; circundado pelos fórnices vaginais.|Comunica cavidade uterina e vagina; secreta muco e dilata durante o parto.
Isthmus of uterus|Transição estreita entre corpo uterino e colo.|Parede uterina de transição.|Superior ao colo e inferior ao corpo.|Participa da formação do segmento uterino inferior na gestação.
Internal os of uterus|Limite superior do canal cervical.|Orifício de comunicação com a cavidade uterina.|Entre istmo e canal cervical.|Permite comunicação entre cavidade uterina e colo.
External os of uterus|Abertura do canal cervical na porção vaginal do colo.|Orifício cujo formato varia com história obstétrica.|Abre-se na vagina.|Permite passagem de muco, fluxo menstrual e espermatozoides.
Anterior surface of uterus|Face uterina voltada à bexiga.|Parede anterior do corpo uterino.|O peritônio reflete-se para a bexiga formando a escavação vesicouterina.|Integra a parede do útero e suas relações anteriores.
Posterior surface of uterus|Face uterina voltada ao reto.|Parede posterior do corpo uterino.|Relaciona-se à escavação retouterina e alças intestinais.|Integra a parede do útero e suas relações posteriores.
Abdominal ostium of uterine tube|Extremidade aberta do infundíbulo da tuba.|Abertura circundada por fímbrias.|Comunica o lúmen tubário com a cavidade peritoneal.|Permite entrada do oócito na tuba após sua captação pelas fímbrias.
Ampulla of uterine tube|Porção longa e dilatada da tuba, entre istmo e infundíbulo.|Mucosa pregueada, musculatura lisa e serosa.|Sustentada pelo mesossalpinge; próxima ao ovário.|Local mais frequente de fecundação; participa do transporte do oócito e embrião inicial.
Fimbriae of uterine tube|Projeções da margem do infundíbulo.|Franjas móveis da extremidade tubária.|Próximas ao ovário; uma fímbria pode se ligar a ele.|Auxiliam a captação do oócito para o óstio abdominal.
Infundibulum of uterine tube|Extremidade lateral em funil da tuba.|Óstio abdominal e fímbrias.|Abre-se na cavidade peritoneal próximo ao ovário.|Recebe o oócito e o conduz à ampola.
Isthmus of uterine tube|Porção estreita entre ampola e parede uterina.|Lúmen estreito e parede muscular relativamente espessa.|Continua medialmente com a parte uterina da tuba.|Participa do transporte tubário por atividade ciliar e muscular.
Vesico-uterine pouch|Reflexão peritoneal entre bexiga e útero.|Recesso da cavidade peritoneal.|Anterior ao útero e posterior à bexiga.|Permite deslizamento entre órgãos; é uma referência topográfica peritoneal.
Areola|Área pigmentada em torno do mamilo.|Pele com glândulas areolares.|Circunda a base do mamilo.|Participa da proteção e lubrificação da região durante a lactação.
Areolar tubercles|Pequenas elevações na aréola.|Glândulas areolares e suas aberturas.|Na pele areolar ao redor do mamilo.|Secreções contribuem para lubrificação e proteção local.
Body of breast|Tecido mamário na parede torácica anterior.|Parênquima glandular, gordura e estroma conjuntivo.|Relaciona-se ao plano peitoral e à pele.|Abriga tecido que produz e conduz leite.
Lobes of mammary gland|Unidades glandulares distribuídas na mama.|Lóbulos e alvéolos conectados a ductos.|Separados por tecido conjuntivo e adiposo.|Produzem leite após diferenciação secretora apropriada.
Lactiferous ducts|Vias entre lobos glandulares e mamilo.|Sistema de ductos ramificados.|Abrem-se no mamilo.|Conduzem leite para a superfície do mamilo.
Lactiferous sinuses|Regiões subareolares identificadas como dilatações ductais na nomenclatura da fonte.|Segmentos do sistema ductal; a extensão e existência de grandes reservatórios constantes são discutidas.|Associados aos ductos próximos ao mamilo.|Integram a via de condução de leite; não são tratados aqui como reservatórios obrigatórios.
Nipple|Projeção central da mama.|Pele, músculo liso e aberturas ductais.|No centro da aréola.|Permite saída do leite e participa do reflexo neuroendócrino da lactação.
'''
for line in rows.strip().splitlines():
    name,location,components,relations,function=line.split('|')
    facts[name]=dict(location=location,components=components,relations=relations,function=function,kind='organ',profileLevel='structure',status='Resumo anatômico específico — sem revisão independente',references=[dict(title='OpenStax — anatomia reprodutiva',url=ref)])
ligaments='''
Broad ligament of uterus|Duplicatura peritoneal entre as laterais uterinas e a parede pélvica.|Mesométrio, mesossalpinge e mesovário.|Sustenta relações peritoneais dos órgãos; o suporte mecânico principal do útero depende também do assoalho pélvico e condensações fasciais.
Cardinal ligament|Condensação fascial entre colo uterino/vagina superior e parede lateral da pelve.|Tecido conjuntivo associado aos vasos uterinos.|Contribui para o suporte do colo e da vagina superior.
Mesosalpinx|Porção superior do ligamento largo associada à tuba.|Duplicatura peritoneal.|Relaciona e sustenta a tuba uterina.
Mesovarium|Prega peritoneal curta entre o ovário e o ligamento largo.|Duplicatura peritoneal relacionada ao hilo ovárico.|Conecta o ovário ao ligamento largo e acompanha sua entrada vascular.
Proper ovarian ligament|Entre polo uterino do ovário e corno uterino.|Faixa fibromuscular.|Mantém a conexão do ovário com o útero.
Round ligament of uterus|Do corno uterino ao canal inguinal e tecidos do lábio maior.|Cordão fibromuscular.|Auxilia a manutenção da anteversão uterina.
Suspensory ligament of ovary|Da região lateral da pelve ao ovário.|Prega peritoneal contendo vasos, linfáticos e nervos ováricos.|Conduz o pedículo neurovascular e conecta o ovário à parede pélvica.
Uterosacral ligament|Do colo uterino e vagina superior em direção ao sacro.|Condensação fascial fibromuscular.|Participa do suporte posterior do colo e vagina.
Suspensory ligaments of breast|Entre estroma mamário, derme e planos fasciais profundos.|Septos de tecido conjuntivo, chamados ligamentos de Cooper.|Contribuem para a sustentação e organização do tecido mamário.
'''
for line in ligaments.strip().splitlines():
    name,attachments,components,function=line.split('|')
    facts[name]=dict(attachments=attachments,location=attachments,components=components,function=function,kind='ligament',profileLevel='structure',status='Resumo anatômico específico — sem revisão independente')
renal='''
Fibrous capsule of kidney|Revestimento conjuntivo imediatamente externo ao parênquima renal.|Cápsula fibrosa.|Profunda à gordura perirrenal.|Protege e mantém a integridade superficial do rim.
Hilum of kidney|Fenda medial do rim que comunica com o seio renal.|Passagem de vasos, nervos, linfáticos e pelve renal.|Em geral, veia anterior, artéria intermediária e pelve posterior.|Permite comunicação entre o rim e seu pedículo.
Renal cortex|Camada externa do parênquima renal.|Corpúsculos renais, túbulos e vasos; estende-se pelas colunas renais.|Entre cápsula e medula.|Participa da filtração e do processamento tubular do filtrado.
Renal columns|Extensões do córtex entre pirâmides medulares.|Tecido cortical e trajetos vasculares.|Separam pirâmides adjacentes.|Organizam o parênquima e acomodam vasos interlobares.
Fundus of bladder, base|Base posterior da bexiga, conforme o segmento identificado na fonte.|Parede vesical.|Na mulher, relaciona-se à vagina e ao colo uterino.|Integra o reservatório urinário.
Fundus of bladder, dome|Cúpula superior da bexiga, embora a fonte a agrupe sob fundus.|Parede muscular vesical com revestimento peritoneal superior.|A posição varia com o enchimento; pode relacionar-se a alças intestinais.|Expande-se durante armazenamento urinário.
Neck of bladder|Parte inferior da bexiga em continuidade com a uretra.|Parede vesical e região de transição uretral.|Relaciona-se ao assoalho pélvico; nesta base não existe relação com próstata.|Participa da saída e continência da urina.
Trigone of bladder|Área triangular na face interna da base vesical.|Mucosa relativamente lisa entre dois óstios ureterais e o óstio uretral interno.|No fundo da bexiga.|Orienta as entradas ureterais e a saída uretral.
Ureteric orifice|Abertura de cada ureter no trígono.|Óstio associado ao trajeto intramural oblíquo.|Na base da bexiga.|Permite entrada de urina; a arquitetura intramural ajuda a limitar refluxo.
'''
for line in renal.strip().splitlines():
    name,location,components,relations,function=line.split('|')
    facts[name]=dict(location=location,components=components,relations=relations,function=function,kind='organ',profileLevel='structure',status='Resumo anatômico específico — sem revisão independente')
for i in range(1,12):
    for stem,location,function,relations in [
        ('Renal papilla','Ápice de uma pirâmide renal.','Entrega urina dos ductos papilares ao cálice menor.','Projeta-se em um cálice menor.'),
        ('Renal pyramid','Unidade cônica da medula renal.','Abriga túbulos retos e ductos coletores que conduzem e modificam a urina.','Base voltada ao córtex e ápice formando a papila.')]:
        facts[f'{stem}, {i}']=dict(location=location,components='Estrutura do parênquima renal; o número é um identificador da segmentação, não uma posição anatômica universal.',relations=relations,function=function,kind='organ',profileLevel='structure',status='Resumo específico da unidade renal; numeração da fonte')
(ROOT/'src/female-profiles.json').write_text(json.dumps(facts,ensure_ascii=False,indent=2))
print(len(facts),'fichas para a base feminina')
