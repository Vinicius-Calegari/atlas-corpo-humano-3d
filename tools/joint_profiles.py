import json,pathlib,re
ROOT=pathlib.Path(__file__).resolve().parents[1]
facts=json.loads((ROOT/'src/additional-profiles.json').read_text()) if (ROOT/'src/additional-profiles.json').exists() else {}
def add(name,attachments,function,location=None,components='Tecido conjuntivo fibroso.'):
    facts[name]=dict(attachments=attachments,location=location or attachments,components=components,function=function,kind='ligament',profileLevel='structure',status='Resumo anatômico específico — sem revisão independente')
rows='''
Anterior ligament of fibular head|Face anterior da cabeça da fíbula e região lateral da tíbia proximal.|Reforça anteriormente a articulação tibiofibular proximal.
Posterior ligament of fibular head|Face posterior da cabeça da fíbula e tíbia proximal.|Reforça posteriormente a articulação tibiofibular proximal.
Anterior sternoclavicular ligament|Face anterior da extremidade esternal da clavícula e manúbrio.|Reforça a cápsula esternoclavicular anteriormente.
Posterior sternoclavicular ligament|Face posterior da extremidade esternal da clavícula e manúbrio.|Reforça a cápsula esternoclavicular posteriormente.
Interclavicular ligament|Extremidades esternais das clavículas, passando sobre a incisura jugular.|Reforça superiormente as articulações esternoclaviculares.
Anterior talocalcaneal ligament|Regiões anteriores adjacentes do tálus e calcâneo.|Auxilia estabilidade da articulação talocalcaneal.
Posterior talocalcaneal ligament|Regiões posteriores adjacentes do tálus e calcâneo.|Reforça a conexão posterior entre os dois ossos.
Lateral talocalcaneal ligament|Processo lateral do tálus e face lateral do calcâneo.|Reforça lateralmente a articulação subtalar.
Medial talocalcaneal ligament|Região medial do tálus e sustentáculo do tálus no calcâneo.|Reforça medialmente a conexão talocalcaneal.
Arcuate popliteal ligament|Cabeça da fíbula, arqueando sobre o poplíteo para a cápsula posterior do joelho.|Reforça a região posterolateral do joelho.
Oblique popliteal ligament|Expansão do tendão do semimembranáceo para a cápsula posterior, em direção superolateral.|Reforça a cápsula posterior do joelho e limita hiperextensão.
Popliteofibular ligament|Região musculotendínea do poplíteo e cabeça da fíbula.|Contribui para estabilidade posterolateral do joelho.
Calcaneocuboid ligament|Calcâneo e cuboide junto à articulação calcaneocuboidea.|Reforça a conexão entre os dois ossos; a designação da fonte não distingue todos os feixes.
Cuneocuboid interosseous ligament|Cuneiforme lateral e cuboide, em suas superfícies interósseas.|Estabiliza a conexão entre tarso medial e lateral.
Cuneometatarsal interosseous ligaments|Faces interósseas de cuneiformes e bases metatarsais correspondentes.|Estabilizam as articulações tarsometatarsais.
Deep transverse metacarpal ligament|Placas palmares das articulações metacarpofalângicas dos dedos II a V.|Mantém a relação transversal entre cabeças metacarpais permitindo mobilidade dos dedos.
Deep transverse metatarsal ligament|Placas plantares junto às cabeças metatarsais.|Mantém a relação transversal do antepé.
Dorsal radiocarpal ligament|Região dorsal do rádio distal e ossos do carpo, sobretudo triquetro.|Reforça a cápsula dorsal e limita movimentos excessivos do punho.
Dorsal ulnocarpal ligament|Região ulnar dorsal e cápsula ulnocarpal, com fixação distal no carpo.|Reforça a região ulnodorsal do punho; feixes variam entre descrições anatômicas.
Dorsal scaphotriquetral ligament|Região dorsal do escafoide e triquetro, através da cápsula intercarpal dorsal.|Integra a estabilidade dorsal entre fileiras carpais.
Palmar scaphotriquetral ligament|Faces palmares do escafoide e triquetro, no complexo ligamentar mediocarpal.|Auxilia estabilidade palmar do carpo.
Pisotriquetral ligament|Pisiforme e triquetro em torno da articulação pisotriquetral.|Reforça a cápsula pisotriquetral.
Radial collateral ligament of wrist joint|Processo estiloide do rádio e região lateral do carpo, especialmente escafoide e trapézio.|Reforça o lado radial da articulação do punho.
Ulnar collateral ligament of wrist joint|Processo estiloide da ulna e região do triquetro/pisiforme.|Reforça o lado ulnar da articulação do punho.
Radioscaphocapitate ligament|Rádio distal, região do escafoide e capitato.|Estabiliza o carpo palmar e participa do suporte ao escafoide.
Ulnocapitate ligament|Complexo ulnar palmar do punho e capitato.|Integra a estabilidade ulnocarpal palmar.
Ulnolunate ligament|Complexo fibrocartilaginoso triangular e face palmar do semilunar.|Reforça a relação entre região ulnar do punho e semilunar.
Ulnotriquetral ligament|Complexo fibrocartilaginoso triangular e face palmar do triquetro.|Reforça a conexão ulnocarpal palmar.
Triquetrocapitate ligament|Triquetro e capitato na face palmar do carpo.|Estabiliza a articulação mediocarpal.
Scaphotrapeziotrapezoidal ligament|Escafoide, trapézio e trapezoide.|Estabiliza a articulação entre estes ossos da coluna radial do carpo.
Radiate carpal ligament|Feixes palmares irradiados da região do capitato para ossos carpais adjacentes.|Integra a estabilidade ligamentar palmar do carpo.
Palmar radio-ulnar ligament|Margem palmar da incisura ulnar do rádio e região da cabeça/processo estiloide da ulna.|Estabiliza a articulação radioulnar distal durante pronação e supinação.
Superior glenohumeral ligament|Região superior do lábio glenoidal e área do colo anatômico do úmero junto ao tubérculo menor.|Auxilia estabilidade superior e inferior com o braço aduzido.
Middle glenohumeral ligament|Margem/lábio glenoidal anterior e colo anatômico anterior do úmero.|Auxilia estabilidade anterior do ombro em posições intermediárias de abdução; pode ser variável.
Inferior glenohumeral ligament|Lábio glenoidal inferior e colo anatômico do úmero.|Principal complexo capsular de contenção em abdução; inclui bandas anterior e posterior e bolsa axilar.
Inferior pubic ligament|Margens inferiores dos púbis sob a sínfise.|Reforça a sínfise púbica inferiormente e compõe o arco púbico.
Superior pubic ligament|Margens superiores dos púbis junto à sínfise.|Reforça superiormente a sínfise púbica.
Intercornual ligament|Cornos sacrais e coccígeos.|Reforça a região posterior da união sacrococcígea.
Intersesamoid ligament|Sesamoides medial e lateral da primeira articulação metatarsofalângica.|Mantém a conexão entre os sesamoides na placa plantar.
Intra-articular ligament of head of rib|Crista da cabeça da costela e disco intervertebral adjacente.|Divide a cavidade da articulação da cabeça nas costelas que articulam com dois corpos vertebrais.
Radiate ligament of head of rib|Cabeça da costela, corpos vertebrais adjacentes e disco intervertebral.|Reforça a cápsula anterior da articulação da cabeça da costela.
Costotransverse ligament|Colo da costela e processo transverso da vértebra correspondente.|Estabiliza a articulação costotransversária.
Lateral thyrohyoid ligament|Corno superior da cartilagem tireóidea e corno maior do hioide.|Reforça lateralmente a membrana tireo-hióidea.
Median thyrohyoid ligament|Região mediana da cartilagem tireóidea e corpo do hioide.|Reforça a parte mediana da membrana tireo-hióidea.
Median cricothyroid ligament|Arco da cartilagem cricóidea e margem inferior da cartilagem tireóidea na linha média.|Conecta as cartilagens e reforça a região anterior do cone elástico.
Talonavicular ligament|Dorso do colo do tálus e margem dorsal do navicular.|Reforça dorsalmente a articulação talonavicular.
Transverse tibiofibular ligament|Região distal posterior da tíbia e da fíbula.|Integra o reforço posterior da sindesmose e aprofunda a pinça do tornozelo.
Meniscopatellar ligament|Margem anterior do menisco e região patelar, através de expansões retinaculares.|Auxilia a relação entre menisco e aparelho extensor; a identificação dos feixes varia.
Cricopharyngeal ligament|Área posterior da cartilagem cricóidea e estruturas fibrosas da parede faringoesofágica.|Contribui para a fixação fibrosa na transição faringoesofágica; conferir a delimitação da peça na fonte.
Frenula capsulae|Pregas retinaculares da cápsula do quadril ao longo do colo femoral.|Acompanham vasos retinaculares e conectam a cápsula ao colo.
'''
for line in rows.strip().splitlines():
    add(*line.split('|'))
capsules={
'acromioclavicular joint':'Extremidade acromial da clavícula e acrômio',
'elbow joint':'Úmero distal e regiões proximais da ulna e do rádio; a parte radial relaciona-se ao ligamento anular',
'glenohumeral joint':'Margem da cavidade glenoidal e colo anatômico do úmero, com extensão inferior',
'hip joint':'Margem acetabular e colo femoral; anteriormente alcança a linha intertrocantérica e posteriormente fixa-se mais proximalmente no colo',
'interphalangeal joint of great toe':'Margens articulares das duas falanges do hálux',
'knee joint':'Margens do fêmur distal, tíbia proximal e patela; apresenta continuidades com retináculos e recessos sinoviais',
'radiocarpal joint':'Rádio distal, disco articular e fileira proximal do carpo',
'sternoclavicular joint':'Extremidade esternal da clavícula, manúbrio e primeira cartilagem costal',
'superior tibiofibular joint':'Margens articulares da cabeça da fíbula e côndilo lateral da tíbia',
'temporomandibular joint':'Margens da fossa mandibular e tubérculo articular do temporal e colo do côndilo mandibular',
'distal interphalangeal joints':'Margens das articulações entre falanges médias e distais da mão',
'distal interphalangeal joints of foot':'Margens das articulações entre falanges médias e distais dos dedos do pé',
'metacarpophalangeal joints':'Cabeças metacarpais e bases das falanges proximais',
'metatarsophalangeal joints':'Cabeças metatarsais e bases das falanges proximais',
'proximal interphalangeal joints':'Margens das articulações entre falanges proximais e médias da mão',
'proximal interphalangeal joints of foot':'Margens das articulações entre falanges proximais e médias dos dedos do pé'}
for joint,attachment in capsules.items():
    name=('Articular capsules of ' if joint.endswith('joints') or 'joints of' in joint else 'Articular capsule of ')+joint
    add(name,attachment+'.','Envolve a articulação indicada, limita deslocamentos extremos e contém seu ambiente sinovial.',components='Camada fibrosa externa e membrana sinovial interna; inserções e recessos variam conforme a articulação.')
discs={
'Articular disc of acromioclavicular joint':('Entre acrômio e extremidade acromial da clavícula.','Disco fibrocartilaginoso frequentemente incompleto ou variável.'),
'Articular disc of distal radio-ulnar joint':('Entre a região distal da ulna e o carpo; fixa-se à incisura ulnar do rádio e à região ulnar.','Fibrocartilagem do complexo triangular; separa a articulação radioulnar distal da radiocarpal.'),
'Articular disc of sternoclavicular joint':('Entre clavícula e manúbrio/primeira cartilagem costal.','Disco fibrocartilaginoso fixado à cápsula que divide a cavidade em dois compartimentos.'),
'Articular disc of temporomandibular joint':('Entre côndilo mandibular e superfície articular temporal.','Tecido conjuntivo fibroso denso, com regiões de fibrocartilagem; divide espaços sinoviais superior e inferior.'),
'Interpubic disc':('Entre as superfícies sinfisiais dos dois púbis.','Fibrocartilagem interposta entre superfícies revestidas por cartilagem hialina.'),
'Pubic symphysis':('União mediana anterior dos dois púbis.','Articulação cartilaginosa secundária com disco interpubiano e ligamentos de reforço.'),
'Sacrococcygeal symphysis':('União do ápice sacral com a base do cóccix.','Articulação cartilaginosa com disco e ligamentos; pode apresentar fusão.'),
'Triradiate cartilage':('Encontro de ílio, ísquio e púbis no acetábulo imaturo.','Cartilagem de crescimento em forma de Y, presente antes da fusão pélvica.')}
for name,(location,components) in discs.items():
    add(name,location,'Contribui para adaptação, transferência de carga e/ou crescimento, conforme sua organização.',components=components)
series={
'Dorsal carpometacarpal ligaments':'Faces dorsais dos ossos da fileira distal do carpo e bases metacarpais',
'Palmar carpometacarpal ligaments':'Faces palmares dos ossos da fileira distal do carpo e bases metacarpais',
'Dorsal intercarpal ligaments':'Faces dorsais de ossos carpais adjacentes',
'Interosseous metacarpal ligaments':'Faces interósseas de bases metacarpais adjacentes',
'Dorsal metacarpal ligaments':'Faces dorsais das bases metacarpais adjacentes',
'Palmar metacarpal ligaments':'Faces palmares das bases metacarpais adjacentes',
'Dorsal cuneonavicular ligaments':'Faces dorsais do navicular e dos cuneiformes',
'Plantar cuneonavicular ligaments':'Faces plantares do navicular e dos cuneiformes',
'Dorsal intercuneiform ligaments':'Faces dorsais de cuneiformes adjacentes',
'Plantar intercuneiform ligaments':'Faces plantares de cuneiformes adjacentes',
'Intercuneiform interosseous ligaments':'Faces interósseas de cuneiformes adjacentes',
'Dorsal tarsometatarsal ligaments':'Faces dorsais de cuneiformes/cuboide e bases metatarsais',
'Plantar tarsometatarsal ligaments':'Faces plantares de cuneiformes/cuboide e bases metatarsais',
'Dorsal metatarsal ligaments':'Faces dorsais de bases metatarsais adjacentes',
'Plantar metatarsal ligaments':'Faces plantares de bases metatarsais adjacentes',
'Metatarsal interosseous ligaments':'Faces interósseas de bases metatarsais adjacentes',
'Plantar cuneocuboid ligament':'Faces plantares do cuneiforme lateral e do cuboide'}
for name,attachments in series.items():add(name,attachments+'.','Reforça as uniões ósseas indicadas e limita deslocamentos entre elas; a malha pode reunir vários feixes.')
for name in ['Collateral interphalangeal ligaments of foot','Collateral interphalangeal ligaments of hand','Collateral metacarpophalangeal ligaments','Collateral metatarsophalangeal ligaments']:
    site='pé' if 'foot' in name or 'metatars' in name else 'mão'
    proximal='cabeças metatarsais' if 'metatars' in name else 'cabeças metacarpais' if 'metacar' in name else 'cabeça da falange proximal à articulação'
    distal='bases das falanges proximais' if 'metacar' in name or 'metatars' in name else 'base da falange distal à articulação'
    add(name,f'Lados medial e lateral da articulação, das {proximal} às {distal}, no {site}.','Limita desvio lateral e estabiliza a articulação digital; fixações acessórias relacionam-se às placas palmares/plantares.')
for name in ['Palmar interphalangeal ligaments','Plantar interphalangeal ligaments','Plantar metatarsophalangeal ligaments']:
    add(name,('Placas palmares' if 'Palmar' in name else 'Placas plantares')+' na face anterior/inferior das articulações digitais indicadas, fixadas firmemente à base da falange distal à articulação.','Limita hiperextensão e protege a articulação durante carga e movimento.',components='Tecido fibrocartilaginoso associado à cápsula.')
for name in ['Anterior meniscotibial ligament (Lateral meniscus)','Anterior meniscotibial ligament (Medial meniscus)','Posterior meniscotibial ligament (Lateral meniscus)','Posterior meniscotibial ligament (Medial meniscus)']:
    meniscus='lateral' if 'Lateral' in name else 'medial'
    position='anterior' if name.startswith('Anterior') else 'posterior'
    add(name,f'Margem periférica {position} do menisco {meniscus} e tíbia adjacente.','Mantém a conexão meniscotibial permitindo mobilidade fisiológica do menisco.')
for name in ['External intercostal membrane','Internal intercostal membrane']:
    external=name.startswith('External')
    add(name,'Continuação fibrosa '+('anterior dos intercostais externos, próxima às cartilagens costais e ao esterno.' if external else 'posterior dos intercostais internos, entre ângulo costal e região vertebral.'),'Fecha o trecho do espaço intercostal onde não há ventre muscular correspondente.',components='Lâmina fibrosa que continua o músculo intercostal indicado.')
add('Quadrangular membrane','Entre epiglote e cartilagem aritenóidea na parede lateral da laringe.','Sustenta o vestíbulo laríngeo; sua margem inferior contribui para o ligamento vestibular.',components='Membrana fibroelástica; margem superior associada à prega ariepiglótica.')
facts['Infrapatellar fat pad']=dict(location='Posterior ao ligamento patelar e inferior à patela.',components='Tecido adiposo intracapsular e extrassinovial.',relations='Relaciona-se à membrana sinovial anterior e à superfície anterior da tíbia proximal.',function='Acomoda mudanças de forma e movimento da região anterior do joelho.',kind='organ',profileLevel='structure',status='Resumo específico — sem revisão independente')
(ROOT/'src/additional-profiles.json').write_text(json.dumps(facts,ensure_ascii=False,indent=2))
print(len(facts),'perfis adicionais')
