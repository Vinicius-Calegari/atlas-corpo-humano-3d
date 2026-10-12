import json,pathlib
ROOT=pathlib.Path(__file__).resolve().parents[1]
facts=json.loads((ROOT/'src/additional-profiles.json').read_text())
def add(name,location,relations,function,components=None):
    facts[name]=dict(location=location,components=components or ('Sulco cortical; a malha da fonte pode incluir regiões adjacentes.' if 'sulcus' in name.lower() or name.startswith('Lat_Fis') or 'sulci' in name.lower() else 'Córtex e substância branca subjacente; a malha representa uma divisão macroscópica.'),relations=relations,function=function,kind='organ',profileLevel='structure',status='Resumo específico de neuroanatomia macroscópica; função distribuída em redes')
rows='''
Angular gyrus|Lóbulo parietal inferior, região posterior.|Contorna a extremidade posterior do sulco temporal superior; posterior ao supramarginal.|Participa de integração multimodal, linguagem, leitura e processamento semântico, com especialização variável.
Supramarginal gyrus|Parte anterior do lóbulo parietal inferior.|Contorna a extremidade posterior da fissura lateral; anterior ao angular.|Integra informação somatossensitiva, linguagem e planejamento de ações.
Superior parietal lobule|Superfície superior do lobo parietal.|Superior ao sulco intraparietal e posterior ao pós-central.|Participa de integração somatossensitiva e visuoespacial e orientação da ação.
Precuneus|Face medial do lobo parietal.|Entre ramo marginal do sulco do cíngulo, sulco parieto-occipital e subparietal.|Participa de redes associativas, processamento visuoespacial e aspectos de memória e autorreferência.
Precentral gyrus|Lobo frontal, imediatamente anterior ao sulco central.|Entre sulcos pré-central e central; continua medialmente no lóbulo paracentral.|Abriga importante parte do córtex motor primário, com organização somatotópica.
Postcentral gyrus|Lobo parietal, imediatamente posterior ao sulco central.|Entre sulcos central e pós-central.|Abriga importante parte do córtex somatossensitivo primário.
Middle frontal gyrus|Face lateral frontal.|Entre sulcos frontais superior e inferior.|Participa de redes de controle executivo, memória de trabalho e planejamento; funções variam por subregião.
Superior frontal gyrus|Região superior e medial do lobo frontal.|Superior ao sulco frontal superior, com continuação medial.|Participa de redes executivas e motoras, incluindo áreas mediais de planejamento.
Inferior temporal gyrus|Face inferolateral do lobo temporal.|Inferior ao sulco temporal inferior; próximo à face occipitotemporal.|Participa de processamento visual de objetos e redes associativas.
Middle temporal gyrus|Face lateral do lobo temporal.|Entre sulcos temporais superior e inferior.|Participa de redes semânticas, linguagem e integração visual, conforme subregião.
Superior temporal gyrus (Lateral part)|Face lateral superior temporal.|Inferior à fissura lateral e superior ao sulco temporal superior.|Participa de redes auditivas e de linguagem; o córtex auditivo primário situa-se principalmente nos giros transversos.
Transverse temporal gyri|Superfície superior do lobo temporal dentro da fissura lateral.|Giros de Heschl entre regiões do plano temporal.|Abriga importante parte do córtex auditivo primário; número e forma variam.
Temporal plane|Superfície superior do lobo temporal.|Relaciona-se aos giros temporais transversos e às regiões anterior e posterior a eles.|Integra áreas auditivas e associativas; a denominação da fonte reúne uma região de superfície.
Temporal pole|Extremidade anterior do lobo temporal.|Anterior às faces temporais lateral e medial.|Participa de integração semântica, socioemocional e límbica.
Occipital pole|Extremidade posterior do lobo occipital.|Convergência das faces medial, lateral e inferior occipitais.|Referência morfológica de áreas predominantemente visuais.
Cuneus|Face medial do lobo occipital.|Entre sulcos parieto-occipital e calcarino.|Inclui áreas de processamento visual; áreas primárias adjacentes ao calcarino.
Lingual gyrus|Face inferomedial occipital.|Inferior ao sulco calcarino e medial ao sulco colateral.|Participa de processamento visual e visual associativo.
Lateral occipitotemporal gyrus|Face inferior temporo-occipital.|Entre sulco colateral medialmente e occipitotemporal lateralmente; inclui região fusiforme.|Participa de processamento visual de alta ordem, com especialização regional para objetos, faces e palavras.
Medial occipitotemporal gyrus (Parahippocampal*)|Face inferomedial temporal.|Relacionado ao sulco colateral e à formação hipocampal; a fonte associa-o ao giro parahipocampal.|Participa de redes de memória e representação contextual/espacial.
Lateral occipital gyrus (Middle occipital gyrus*)|Face lateral occipital.|Região intermediária dos giros occipitais laterais; limites variam.|Participa de processamento visual associativo.
Superior occipital gyri|Região superior da superfície occipital.|Relacionam-se aos sulcos occipitais e ao limite parietal.|Participam de processamento visual; a divisão macroscópica é variável.
Inferior occipital gyrus and sulcus*|Parte inferior da face lateral occipital.|Região próxima à transição occipitotemporal.|Região cortical de processamento visual; o sulco é um limite topográfico.
Opercular part of inferior frontal gyrus|Parte posterior do giro frontal inferior.|Posterior ao ramo ascendente da fissura lateral.|Integra redes de linguagem e controle motor; na dominância usual participa da região de Broca.
Triangular part of inferior frontal gyrus|Parte intermediária do giro frontal inferior.|Entre ramos ascendente e anterior horizontal da fissura lateral.|Participa de redes de linguagem e controle semântico, sobretudo no hemisfério dominante.
Orbital part of  inferior frontal gyrus|Parte anterior/inferior do giro frontal inferior.|Anterior ao ramo horizontal da fissura lateral, junto à face orbital.|Participa de redes semânticas, decisão e regulação afetiva.
Orbital gyri|Face inferior do lobo frontal.|Separados pelos sulcos orbitais, laterais ao giro reto.|Participam de avaliação, decisão e integração afetiva em redes orbitofrontais.
Orbital gyri (Frontomarginal gyrus and sulcus*)|Margem anterior/inferior frontal, na transição para a superfície orbital.|Associada ao giro/sulco frontomarginal, com variação de forma.|Região de córtex pré-frontal associativo; o sulco é um limite morfológico.
Straight gyrus (Gyrus rectus)|Face inferior frontal medial.|Medial ao sulco olfatório.|Integra córtex orbitofrontal medial e suas redes associativas.
Insula (Subcentral gyrus and ant. and post. sulci*)|Região opercular/subcentral junto à extremidade inferior do sulco central, segundo a associação do rótulo da fonte.|O giro subcentral une regiões pré e pós-centrais; não corresponde sozinho a toda a ínsula.|Participa de transições sensório-motoras; o rótulo composto exige cuidado ao interpretar a malha.
Paracentral gyrus and sulcus*|Face medial na continuidade de giros pré e pós-centrais.|Lóbulo paracentral delimitado por sulco paracentral e ramo marginal do cíngulo.|Inclui representações motoras e sensitivas de membro inferior; o sulco é uma delimitação.
Transverse frontopolar gyrus and sulcus*|Polo frontal e sua superfície anterior.|Divisão transversal variável da região frontopolar.|Região pré-frontal associativa; o sulco serve como referência topográfica.
Central sulcus|Entre lobos frontal e parietal.|Separa giros pré-central e pós-central.|Marco de separação entre importantes regiões motoras e somatossensitivas.
Postcentral sulcus|Posterior ao giro pós-central.|Separa o giro pós-central de regiões parietais posteriores.|Delimitação topográfica parietal; o sulco não tem território nervoso próprio.
Precentral sulcus (Superior part)*|Porção superior do sulco pré-central.|Anterior ao giro pré-central e relacionada aos sulcos frontais superiores.|Delimita a região pré-central superior.
Precentral sulcus (inferior part)*|Porção inferior do sulco pré-central.|Anterior ao giro pré-central inferior e próxima ao giro frontal inferior.|Delimita a região pré-central inferior.
Superior frontal sulcus|Face lateral superior frontal.|Entre giros frontais superior e médio.|Limite topográfico entre regiões frontais.
Inferior frontal sulcus|Face lateral frontal.|Entre giros frontais médio e inferior.|Limite topográfico frontal.
Intraparietal sulcus|Face lateral parietal.|Separa principalmente lóbulos parietais superior e inferior.|Delimita regiões envolvidas em redes visuoespaciais e de ação.
Superior temporal sulcus|Face lateral temporal.|Entre giros temporais superior e médio.|Marco topográfico de regiões associativas temporais; bancos corticais participam de redes multissensoriais.
Inferior temporal sulcus|Face lateral temporal inferior.|Entre giros temporais médio e inferior.|Limite topográfico temporal.
Calcarine sulcus|Face medial do lobo occipital.|Entre cúneo e giro lingual; suas margens abrigam córtex visual primário.|Marco da organização macroscópica do córtex visual.
Parieto-occipital sulcus|Face medial posterior do hemisfério, com pequena extensão superior lateral.|Separa precúneo parietal e cúneo occipital.|Marca parte do limite parieto-occipital.
Collateral sulcus|Face inferior temporo-occipital.|Separa áreas mediais, como giros lingual/parahipocampal, da região occipitotemporal lateral.|Delimita regiões corticais inferiores e corresponde a relevo ventricular próximo.
 Posterior transverse collateral sulcus|Região posterior do sulco colateral na face inferior do hemisfério.|Ramo transversal posterior conforme a nomenclatura da fonte.|Referência topográfica occipitotemporal; sua forma e individualização são variáveis.
Occipitotemporal sulcus (Lateral part*)|Face inferior temporo-occipital.|Separa regiões occipitotemporais laterais de áreas temporais inferiores.|Delimitação da superfície cortical basal.
Anterior occipital sulcus*|Transição lateral temporo-occipital.|Sulco variável usado como marco anterior do lobo occipital lateral.|Referência topográfica; não estabelece sozinho um limite funcional.
Transverse occipital sulcus|Superfície superior/lateral occipital.|Relacionado ao término posterior do sulco intraparietal e aos giros occipitais.|Delimitação morfológica posterior variável.
Lunate sulcus|Face lateral occipital quando identificável.|Sulco variável de formato arqueado; não é constante no cérebro humano.|Referência morfológica, sem equivalência automática a um limite visual primário.
Olfactory sulcus|Face orbital frontal.|Entre giro reto e giros orbitais; acomoda bulbo/trato olfatório.|Referência topográfica do sistema olfatório basal.
Orbital sulci (H-shaped orbital sulci*)|Face orbital do lobo frontal.|Sulcos orbitais tipicamente organizados em padrão semelhante a H.|Separam giros orbitais; padrão individual variável.
Orbital sulci (Lateral Orbital sulcus*)|Parte lateral da superfície orbital frontal.|Participa da delimitação dos giros orbitais laterais.|Limite topográfico orbitofrontal.
Circular sulcus of insula|Periferia da ínsula.|Separa a ínsula dos opérculos frontal, parietal e temporal.|Delimita a superfície insular profunda à fissura lateral.
Paracentral sulcus|Face medial frontal próxima ao lóbulo paracentral.|Delimita anteriormente o lóbulo paracentral; relacionado ao sulco do cíngulo.|Marco do limite anterior da região paracentral.
Subparietal sulcus|Face medial parietal.|Entre precúneo e região do cíngulo posterior.|Delimitação entre regiões parietais mediais e límbicas.
Sulcus interm_prim-Jensen|Lóbulo parietal inferior.|Sulco intermediário primário, associado à separação de regiões supramarginal/angular conforme a fonte.|Marco topográfico variável do lóbulo parietal inferior.
Lat_Fis-ant-Horizont|Parte anterior da fissura lateral.|Ramo horizontal anterior entre porções orbital e triangular do giro frontal inferior.|Delimita partes do giro frontal inferior.
Lat_Fis-ant-Vertical|Parte anterior da fissura lateral.|Ramo ascendente/vertical entre porções triangular e opercular do giro frontal inferior.|Delimita partes do giro frontal inferior.
Lat_Fis-post|Face lateral do hemisfério, ramo posterior da fissura lateral.|Separa lobo temporal inferiormente de opérculos frontal/parietal superiormente.|Marco de separação lobar e acesso topográfico à ínsula.
'''
for line in rows.strip('\n').splitlines():add(*line.split('|'))
for name,position,relations in [
('Cingulate gyrus (Posteroventral part*)','Região posteroinferior do giro do cíngulo, incluindo sua transição pelo istmo.','Relaciona-se ao esplênio e à transição para o giro parahipocampal.'),
('Cingulate gyrus and sulcus (Middle anterior part)','Parte média anterior da região do cíngulo na face medial.','Superior ao corpo caloso; giro e sulco delimitam a superfície medial límbica.'),
('Cingulate gyrus and sulcus (Middle posterior part)','Parte média posterior da região do cíngulo na face medial.','Superior à porção posterior do corpo caloso e próxima à região paracentral/precúneo.'),
('Cingulate gyrus and sulcus (Posterior dorsal part)','Região dorsal posterior do giro e sulco do cíngulo.','Relacionada ao esplênio e ao sulco subparietal.'),
('Cingulate sulcus (Marginal part*)','Ramo marginal ascendente do sulco do cíngulo.','Delimita posteriormente o lóbulo paracentral e anteriormente o precúneo.')]:
    add(name,position,relations,'A região cortical cingulada integra redes de memória, emoção e controle; o sulco serve como limite topográfico. A divisão da malha não corresponde a uma área funcional isolada.')
cerebellum='''
Lingula of cerebellum|Parte anterior do vermis superior, associada ao véu medular superior.|Anterior ao lóbulo central.|Integra o córtex cerebelar e suas redes de coordenação motora.
Central lobule|Vermis superior anterior.|Entre língula e cúlmen.|Integra o lobo anterior cerebelar e circuitos sensório-motores.
Wing of central lobule|Extensão hemisférica lateral ao lóbulo central.|Relaciona-se ao lóbulo central do vermis.|Integra o córtex cerebelar anterior; não é um nervo periférico.
Culmen|Parte superior do vermis no lobo anterior.|Anterior à fissura primária.|Integra circuitos cerebelares sensório-motores.
Declive|Vermis superior posterior à fissura primária.|Entre cúlmen e fólio do vermis.|Integra o córtex cerebelar posterior e suas conexões.
Folium of vermis|Pequena lâmina do vermis superior posterior.|Próxima à fissura horizontal e entre declive e túber.|Integra córtex cerebelar; limites macroscópicos não definem função isolada.
Tuber of vermis|Vermis posterior/inferior.|Entre fólio e pirâmide do vermis.|Integra circuitos do lobo posterior cerebelar.
Pyramis of vermis|Vermis inferior posterior.|Entre túber e úvula.|Integra o córtex cerebelar inferior e suas conexões motoras.
Uvula of vermis|Vermis inferior.|Entre pirâmide e nódulo.|Participa de redes cerebelares relacionadas a controle postural e vestibular.
Nodule of vermis|Vermis inferior, componente mediano do lobo floculonodular.|Próximo ao teto do quarto ventrículo e conectado aos flóculos.|Integra processamento vestibular e controle do equilíbrio/olhar.
Flocculus|Pequeno lóbulo inferolateral do cerebelo.|Próximo ao pedúnculo cerebelar médio e ao complexo vestibular.|Participa da adaptação do reflexo vestibulo-ocular e estabilização do olhar.
Anterior quadrangular lobule|Superfície superior anterior do hemisfério cerebelar.|Anterior à fissura primária e lateral ao cúlmen.|Integra regiões sensório-motoras do lobo anterior cerebelar.
Posterior quadrangular lobule|Superfície superior do hemisfério posterior à fissura primária.|Relacionado ao declive do vermis.|Integra circuitos do lobo posterior; nomenclatura macroscópica clássica.
Superior semilunar lobule|Região posterolateral superior do hemisfério cerebelar.|Superior à fissura horizontal; associado à nomenclatura clássica de crus I.|Integra redes cerebelares de coordenação e associação.
Inferior semilunar lobule|Região posterolateral inferior do hemisfério cerebelar.|Inferior à fissura horizontal; associado à nomenclatura clássica de crus II.|Integra redes cerebelares associativas e motoras.
Gracile lobule|Superfície inferior do hemisfério cerebelar.|Entre regiões semilunar inferior e biventre na nomenclatura clássica.|Integra o lobo posterior cerebelar; a função não é restrita ao limite do lóbulo.
Biventral lobule|Superfície inferior do hemisfério cerebelar.|Lateral à pirâmide do vermis, próximo à tonsila.|Integra circuitos cerebelares sensório-motores.
Tonsil of cerebellum|Parte inferomedial de cada hemisfério cerebelar.|Lateral à úvula e próxima ao bulbo/forame magno.|Integra córtex cerebelar inferior; sua posição é relevante nas relações da fossa posterior.
'''
for line in cerebellum.strip().splitlines():
    name,location,relations,function=line.split('|')
    add(name,location,relations,function,'Lâminas de córtex cerebelar e substância branca subjacente; divisão macroscópica clássica.')
add('Superior cerebellar peduncle','Conexão superior entre cerebelo e mesencéfalo.','A maior parte das fibras eferentes cruza no mesencéfalo; inclui aferências como parte do trato espinocerebelar anterior.','Conduz principalmente saída cerebelar para núcleos rubro/talâmicos, além de componentes aferentes.','Feixe de substância branca, denominado braço conjuntivo.')
add('Peduncle of flocculus','Conexão de substância branca entre flóculo e regiões cerebelares mediais.','Relacionado ao véu medular inferior e ao lobo floculonodular.','Conecta o flóculo aos circuitos cerebelares vestibulares.','Feixe de substância branca.')
(ROOT/'src/additional-profiles.json').write_text(json.dumps(facts,ensure_ascii=False,indent=2))
print(len(facts),'perfis adicionais acumulados')
