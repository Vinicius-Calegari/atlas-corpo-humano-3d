import json,pathlib
ROOT=pathlib.Path(__file__).resolve().parents[1]
facts=json.loads((ROOT/'src/female-profiles.json').read_text())
def organ(name,location,components,relations,function):
    facts[name]=dict(location=location,components=components,relations=relations,function=function,kind='organ',profileLevel='structure',status='Resumo específico da estrutura feminina — sem revisão independente')
rows='''
Caecum|Primeira porção do intestino grosso na região ileocecal.|Bolsa cecal, óstio ileal e implantação do apêndice.|Geralmente na fossa ilíaca direita; posição variável.|Recebe conteúdo ileal e participa do processamento do conteúdo colônico.
Ileum|Porção distal do intestino delgado.|Alças com parede intestinal, vilosidades e agregados linfoides.|Ligado ao mesentério e contínuo com o ceco.|Absorve nutrientes, especialmente sais biliares e vitamina B12 no segmento terminal.
Terminal ileum|Segmento final do íleo próximo à junção ileocecal.|Parede ileal e região da abertura no ceco.|Na região ileocecal, próximo ao mesoapêndice/ceco.|Participa da absorção de sais biliares e vitamina B12 e entrega conteúdo ao ceco.
Ileal papilla|Projeção da junção ileocecal na cavidade do ceco.|Lábios da abertura ileal e tecidos associados.|Entre íleo terminal e ceco.|Integra a passagem do conteúdo ileal e ajuda a limitar retorno colônico.
Rectum|Intestino grosso pélvico entre cólon sigmoide e canal anal.|Parede retal, ampola e flexuras.|Posterior à vagina e útero nesta base.|Armazena temporariamente fezes e participa da defecação.
Left colic flexure|Transição entre cólon transverso e descendente.|Curvatura do cólon, também chamada flexura esplênica.|Próxima ao baço e ao diafragma esquerdo.|Conduz conteúdo entre segmentos colônicos.
Right colic flexure|Transição entre cólon ascendente e transverso.|Curvatura do cólon, também chamada flexura hepática.|Inferior ao fígado direito.|Conduz conteúdo entre segmentos colônicos.
Superior part of duodenum|Primeira porção duodenal após o piloro.|Parede duodenal; porção proximal inclui o bulbo.|Próxima à cabeça pancreática e ligamento hepatoduodenal.|Recebe conteúdo gástrico e inicia seu processamento duodenal.
Descending part of duodenum|Segunda porção duodenal à direita da cabeça pancreática.|Parede duodenal com papilas em sua face medial.|Relaciona-se às entradas biliar e pancreática.|Recebe bile e secreções pancreáticas para digestão.
Horizontal part of duodenum|Terceira porção duodenal cruzando a linha média.|Parede duodenal.|Anterior à aorta/cava e posterior aos vasos mesentéricos superiores.|Conduz e processa conteúdo intestinal.
Ascending part of duodenum|Quarta porção duodenal à esquerda da linha média.|Parede duodenal e transição duodenojejunal.|Termina na flexura duodenojejunal.|Conduz conteúdo ao jejuno.
Head of pancreas|Porção pancreática na curvatura duodenal.|Parênquima exócrino e endócrino e ductos.|Circundada pelo duodeno, próxima a vias biliares.|Produz enzimas digestivas e hormônios no conjunto pancreático.
Neck of pancreas|Ponte entre cabeça e corpo pancreáticos.|Parênquima e ductos.|Anterior à confluência que forma a veia porta.|Conecta porções pancreáticas e participa de secreções pancreáticas.
Body of pancreas|Porção pancreática transversal posterior ao estômago.|Parênquima, ductos e vasos.|Cruza a região posterior abdominal em direção ao baço.|Participa da produção de secreções digestivas e hormônios.
Tail of pancreas|Extremidade pancreática esquerda.|Parênquima e ductos.|Próxima ao hilo esplênico, no ligamento esplenorrenal.|Participa das funções endócrinas e exócrinas pancreáticas.
Uncinate process of pancreas|Projeção inferior da cabeça pancreática.|Parênquima pancreático.|Passa posteriormente aos vasos mesentéricos superiores.|Integra o tecido secretor pancreático.
Hepatopancreatic ampulla|União terminal do ducto colédoco com ducto pancreático principal, quando presente.|Canal comum de extensão variável.|Abre-se na papila duodenal maior; configuração pode variar.|Conduz bile e secreção pancreática ao duodeno.
Sphincter of ampulla|Ao redor da via hepatopancreática terminal.|Músculo liso do complexo esfincteriano de Oddi.|Relaciona-se à ampola e vias ductais terminais.|Regula a passagem de secreções ao duodeno.
Common hepatic duct|Via biliar formada pela união dos ductos hepáticos direito e esquerdo.|Parede ductal e lúmen.|Une-se ao ducto cístico para formar o colédoco.|Conduz bile hepática para a via biliar extra-hepática.
Right hepatic duct|Drenagem biliar de segmentos hepáticos direitos.|Via biliar intra/extra-hepática proximal.|Converge com o ducto esquerdo, com variações.|Conduz bile de grande parte do fígado direito.
Left hepatic duct|Drenagem biliar de segmentos hepáticos esquerdos.|Via biliar intra/extra-hepática proximal.|Converge com o ducto direito, com variações.|Conduz bile de grande parte do fígado esquerdo.
Cystic duct|Entre colo da vesícula e via hepática comum.|Canal biliar com pregas mucosas.|Participa da formação do colédoco.|Permite enchimento e esvaziamento da vesícula.
Caudate lobe|Face posterior/visceral do fígado.|Lobo anatômico que corresponde principalmente ao segmento I.|Entre sulco da cava e fissura do ligamento venoso.|Participa das funções hepáticas e possui organização vascular própria.
Quadrate lobe|Face visceral inferior do fígado.|Lobo anatômico associado em grande parte ao segmento IV.|Entre fossa da vesícula e fissura do ligamento redondo, anterior à porta.|Participa das funções hepáticas; limites externos diferem dos funcionais.
Porta hepatis|Hilo transversal na face visceral hepática.|Passagem de ramos portais/arteriais, vias biliares, linfáticos e nervos.|Entre lobos quadrado e caudado.|Permite entrada e saída dos elementos do pedículo hepático.
Bare area of liver|Área posterior do fígado sem revestimento peritoneal.|Superfície hepática e tecido conjuntivo de ligação.|Em contato com diafragma, delimitada por reflexões do ligamento coronário.|Define uma relação direta hepato-diafragmática.
Diaphragmatic surface of liver|Face superior/anterior convexa do fígado.|Superfície revestida em grande parte por peritônio.|Relacionada ao diafragma.|Integra a forma externa e as relações do fígado.
Diaphragmatic surface of spleen|Face convexa superolateral do baço.|Superfície esplênica peritoneal.|Relacionada ao diafragma e costelas esquerdas.|Define a relação do baço com a parede torácica esquerda.
Hilum of spleen|Face visceral medial do baço.|Passagem de vasos, nervos e linfáticos.|Relacionado a ligamentos gastroesplênico/esplenorrenal e cauda pancreática.|Permite comunicação neurovascular do baço.
Fibrous capsule of liver|Revestimento conjuntivo superficial do fígado.|Cápsula fibrosa com continuidade aos planos portais.|Profunda ao revestimento peritoneal onde presente.|Protege e organiza o parênquima hepático.
'''
for line in rows.strip().splitlines():organ(*line.split('|'))
for name,target in [('Colic impression of liver','flexura cólica direita'),('Duodenal impression of liver','duodeno'),('Gastric impression of liver','estômago'),('Oesophageal impression of liver','esôfago abdominal'),('Renal impression of liver','rim direito'),('Suprarenal impression of liver','glândula suprarrenal direita'),('Colic impression of spleen','flexura cólica esquerda'),('Gastric impression of spleen','estômago'),('Renal impression of spleen','rim esquerdo')]:
    organ(name,'Face visceral do '+('fígado.' if 'liver' in name else 'baço.'),'Depressão/relevo da superfície do órgão.','Relacionada ao '+target+'.','Referência topográfica da relação entre os órgãos; a impressão não é um órgão separado.')
for name,attachment,function in [
('Falciform ligament','Da parede abdominal anterior/diafragma à superfície hepática; margem livre contém o ligamento redondo.','Relaciona o fígado à parede anterior e separa externamente áreas direita e esquerda.'),
('Coronary ligament','Reflexões peritoneais entre fígado e diafragma, delimitando a área nua.','Mantém relações hepato-diafragmáticas.'),
('Left triangular ligament','Encontro esquerdo das lâminas do ligamento coronário.','Conecta a região hepática esquerda ao diafragma.'),
('Round ligament of liver','Da região umbilical à fissura do ligamento redondo, dentro da margem livre do falciforme.','Remanescente fibroso da veia umbilical fetal; referência anatômica.'),
('Ligamentum venosum','Fissura entre regiões caudada e esquerda do fígado.','Remanescente do ducto venoso fetal.'),
('Hepatoduodenal ligament','Entre porta hepática e porção superior do duodeno.','Contém a tríade portal e conecta fígado/duodeno como parte do omento menor.')]:
    facts[name]=dict(location=attachment,attachments=attachment,components='Duplicatura peritoneal.' if 'venosum' not in name and 'Round' not in name else 'Cordão fibroso remanescente fetal.',function=function,kind='ligament',profileLevel='structure',status='Resumo anatômico específico')
arteries='''
Cystic artery|Geralmente artéria hepática direita, com variações.|Segue ao colo/parede da vesícula na região hepatocística.|Vesícula biliar.
Right hepatic artery|Geralmente artéria hepática própria, com variantes de origem.|Segue no pedículo hepático para territórios direitos.|Grande parte do fígado direito e geralmente vesícula por ramo cístico.
Left hepatic artery|Geralmente artéria hepática própria, com variantes.|Segue ao território hepático esquerdo.|Parênquima hepático esquerdo e territórios segmentares associados.
Intermediate branch of left hepatic artery|Sistema arterial hepático esquerdo, conforme a organização da fonte.|Segue ao território intermediário/medial hepático.|Território segmentar medial associado; ramificação variável, sem equivalência universal de nome.
Uterine artery|Geralmente divisão anterior da ilíaca interna.|Segue na base do ligamento largo; cruza superiormente ao ureter próximo ao colo e ascende junto ao útero.|Útero e ramos para colo, vagina superior e conexões tubárias/ováricas.
Descending aorta, upper|Continuação do arco aórtico.|Segmento superior da aorta descendente torácica.|Parede e vísceras torácicas por ramos; continua para segmentos inferiores.
Descending aorta, lower|Continuação da aorta descendente superior.|Segmento inferior da montagem, incluindo região abdominal conforme a peça.|Órgãos e parede abdominal e membros inferiores por seus ramos/continuações.
'''
for line in arteries.strip().splitlines():
    name,vesselOrigin,course,territory=line.split('|')
    facts[name]=dict(vesselOrigin=vesselOrigin,course=course,territory=territory,function='Conduz sangue arterial ao território indicado.',kind='artery',profileLevel='structure',status='Resumo específico; origem e ramificação podem variar')
veins='''
Ileocolic vein|Região ileocecal, apêndice e cólon ascendente proximal.|Acompanha o território ileocólico.|Veia mesentérica superior.
Left colic vein|Cólon descendente e região cólica esquerda.|Segue no mesocólon para o sistema mesentérico inferior.|Veia mesentérica inferior.
Superior anorectal vein|Reto superior e vias retais portais.|Ascende no mesorreto.|Veia mesentérica inferior.
Middle anorectal veins|Região retal média, com anastomoses.|Seguem pelas paredes pélvicas laterais.|Sistema ilíaco interno.
Inferior anorectal veins|Canal anal inferior e região perianal.|Acompanham ramos retais inferiores.|Veias pudendas internas e sistema ilíaco interno.
Median sacral vein|Região sacrococcígea anterior.|Ascende próxima à linha média anterior ao sacro.|Geralmente veia ilíaca comum esquerda ou confluência ilíaca, com variação.
Cystic veins|Vesícula biliar.|Pequenas vias da parede/colo da vesícula.|Sistema porta e/ou sinusoides hepáticos próximos.
Left hepatic vein|Territórios hepáticos esquerdos.|Segue no fígado para a região da cava.|Veia cava inferior, muitas vezes por tronco comum com veia hepática média.
Right hepatic vein|Territórios hepáticos direitos.|Segue para a cava posterior ao fígado.|Veia cava inferior.
Intermediate hepatic vein|Territórios hepáticos centrais, associado à veia hepática média na nomenclatura da fonte.|Segue pelo plano de divisão funcional hepática.|Veia cava inferior, frequentemente com tronco comum com a esquerda.
Left branch of hepatic portal vein|Recebe sangue do tronco portal para distribuição no fígado esquerdo.|Segue transversalmente e depois à região umbilical, com ramos segmentares.|Ramos portais e sinusoides hepáticos; é uma veia de distribuição, não saída hepática.
Right branch of hepatic portal vein|Recebe sangue do tronco portal para distribuição no fígado direito.|Divide-se em ramos direitos segmentares.|Sinusoides hepáticos através de ramos portais.
Inferior vena cava, upper|Territórios inferiores ao diafragma e tributárias hepáticas/renais conforme o segmento.|Parte superior da cava na montagem.|Átrio direito.
Inferior vena cava, lower|Membros inferiores e pelve por veias ilíacas, além de tributárias abdominais inferiores.|Parte inferior da cava, ascendente à direita da aorta.|Continuação superior da cava e átrio direito.
Uterine veins|Útero por plexos venosos uterinos.|Seguem lateralmente no tecido parametrial.|Veias ilíacas internas; comunicação com plexos vaginais/ováricos.
'''
for line in veins.strip().splitlines():
    name,territory,course,drainage=line.split('|')
    facts[name]=dict(territory=territory,course=course,drainage=drainage,function='Conduz sangue venoso pela via indicada.',kind='vein',profileLevel='structure',status='Resumo anatômico específico')
for i in range(1,4):
    facts[f'Sigmoid arteries, {i}']=dict(vesselOrigin='Artéria mesentérica inferior.',course='Segue no mesocólon sigmoide formando arcadas; o número identifica a segmentação da fonte.',territory='Cólon sigmoide.',function='Irriga o cólon sigmoide.',kind='artery',profileLevel='structure',status='Resumo do ramo sigmoideo; numeração não universal')
    facts[f'Sigmoid veins, {i}']=dict(territory='Cólon sigmoide.',course='Acompanha vias do mesocólon sigmoide; o número identifica a segmentação da fonte.',drainage='Veia mesentérica inferior.',function='Drena sangue do cólon sigmoide ao sistema porta.',kind='vein',profileLevel='structure',status='Resumo do ramo sigmoideo; numeração não universal')
for bone,location,landmarks,articulations,attachments in [
('Ilium','Porção superior do osso do quadril.','Crista ilíaca, espinhas ilíacas, fossa ilíaca e face auricular.','Participa do acetábulo e da articulação sacroilíaca.','Fixações de glúteos, ilíaco, músculos abdominais e ligamentos pélvicos.'),
('Ischium','Porção posteroinferior do osso do quadril.','Tuberosidade isquiática, espinha isquiática e incisura isquiática menor.','Participa do acetábulo e da união com ílio/púbis.','Isquiotibiais na tuberosidade e ligamentos sacrotuberal/sacroespinal.'),
('Pubis','Porção anteroinferior do osso do quadril.','Corpo, ramos superior/inferior, crista, tubérculo e pecten.','Sínfise púbica e participação no acetábulo.','Músculos adutores, reto abdominal e ligamentos pélvicos/inguinal, conforme o ponto.')]:
    for layer,pt in [('compact bone','camada cortical compacta'),('spongy bone','compartimento trabecular esponjoso')]:
        facts[f'{bone}, {layer}']=dict(location=location+' A peça selecionada mostra a '+pt+'.',landmarks=landmarks+' Esses acidentes pertencem ao osso completo.',articulations=articulations,attachments=attachments,function='Integra a estrutura pélvica para suporte e transferência de carga.',kind='bone',profileLevel='structure',status='Resumo da camada óssea; acidentes descritos para o osso completo')
facts['Lumbar vertebra, L6']=dict(location='Sexta vértebra classificada como lombar na fonte; variante numérica/transicional.',landmarks='Corpo, arco, processos espinhoso, transversos e articulares.',articulations='Vértebras adjacentes e transição sacral, conforme a classificação da fonte.',attachments='Músculos e ligamentos vertebrais; pontos dependem da morfologia transicional.',function='Participa de suporte e proteção na coluna inferior.',kind='bone',profileLevel='structure',status='Variante da montagem; não implica seis vértebras lombares em todas as pessoas')
(ROOT/'src/female-profiles.json').write_text(json.dumps(facts,ensure_ascii=False,indent=2))
print(len(facts),'perfis específicos femininos')
