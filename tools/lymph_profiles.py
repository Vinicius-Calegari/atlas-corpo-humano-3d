import json,pathlib
ROOT=pathlib.Path(__file__).resolve().parents[1]
facts=json.loads((ROOT/'src/additional-profiles.json').read_text())
rows='''
(Anterior tibial node)|Ao longo dos vasos tibiais anteriores.|Planos profundos anteriores da perna.|Linfonodos poplíteos.
(Fibular node)|Ao longo dos vasos fibulares.|Planos profundos laterais da perna.|Linfonodos poplíteos.
(Posterior tibial node)|Ao longo dos vasos tibiais posteriores.|Planos profundos posteriores da perna.|Linfonodos poplíteos.
(Intermediate deep inguinal node)|Cadeia inguinal profunda junto à veia femoral.|Membro inferior por vias profundas e grupos inguinais superficiais.|Linfonodos ilíacos externos.
(Proximal deep inguinal node)|Parte proximal da cadeia inguinal profunda, próxima ao canal femoral.|Vias profundas e superficiais do membro inferior; parte da drenagem genital externa.|Linfonodos ilíacos externos.
(Lateral lacunar node)|Região lacunar lateral junto ao canal femoral.|Territórios da cadeia inguinal profunda; grupo variável.|Linfonodos ilíacos externos.
Anterior axillary nodes|Parede anterior da axila junto aos vasos torácicos laterais.|Parede torácica anterior e grande parte da mama.|Linfonodos axilares centrais e apicais.
Posterior axillary nodes|Parede posterior da axila junto aos vasos subescapulares.|Parede torácica posterior e região escapular.|Linfonodos axilares centrais e apicais.
Lateral axillary nodes|Parede lateral da axila junto aos vasos axilares.|Maior parte da drenagem linfática do membro superior.|Linfonodos axilares centrais e apicais.
Central axillary nodes|Gordura central da axila.|Linfa dos grupos axilares periféricos.|Linfonodos axilares apicais.
Apical axillary nodes|Ápice da axila, medial à veia axilar.|Demais grupos axilares e vias que acompanham a veia cefálica.|Tronco linfático subclávio.
Interpectoral nodes|Entre os músculos peitoral maior e menor.|Mama e região peitoral.|Linfonodos axilares centrais/apicais.
Infraclavicular nodes|Região deltopeitoral próxima à veia cefálica.|Via superficial lateral do membro superior e área peitoral.|Grupo axilar apical e tronco subclávio.
Brachial nodes|Cadeia associada aos vasos do braço.|Membro superior; a fonte distingue esta cadeia do grupo axilar lateral.|Grupos axilares.
Cubital nodes|Próximos ao cotovelo, especialmente região medial.|Mão e antebraço por vias superficiais e profundas.|Cadeias braquiais e axilares.
Supratrochlear nodes|Proximais ao epicôndilo medial do úmero, junto à veia basílica.|Face medial da mão e antebraço por vias superficiais.|Linfonodos axilares.
Deep popliteal nodes|Fossa poplítea junto aos vasos poplíteos.|Planos profundos do pé e perna e parte da drenagem superficial lateral.|Linfonodos inguinais profundos.
Superficial popliteal nodes|Plano superficial da fossa poplítea, associado à safena parva.|Região lateral do pé e perna posterior por vias superficiais.|Grupo poplíteo profundo e cadeia inguinal profunda.
Inferior superficial inguinal nodes|Grupo vertical superficial junto à safena magna proximal.|Maior parte do membro inferior superficial.|Grupos inguinais profundos e ilíacos externos.
Superolateral superficial inguinal nodes|Grupo superior lateral paralelo ao ligamento inguinal.|Parede abdominal inferior lateral e áreas glúteas superficiais.|Linfonodos inguinais profundos/ilíacos externos.
Superomedial superficial inguinal nodes|Grupo superior medial próximo à junção safenofemoral.|Períneo e genitais externos superficiais, com exceções como glande.|Linfonodos inguinais profundos/ilíacos externos.
Obturator nodes|Parede lateral da pelve junto aos vasos obturatórios.|Vísceras pélvicas e estruturas da região obturatória, com sobreposição.|Cadeias ilíacas internas e externas.
Superior gluteal nodes|Junto aos vasos glúteos superiores.|Região glútea profunda superior.|Linfonodos ilíacos internos.
Inferior gluteal nodes|Junto aos vasos glúteos inferiores.|Região glútea profunda inferior.|Linfonodos ilíacos internos.
Lateral sacral nodes|Junto aos vasos sacrais laterais e face anterior do sacro.|Parede posterior e vísceras da pelve, incluindo vias retais.|Cadeias ilíacas internas/comuns e lombares.
Prevesical nodes|Anterior à bexiga.|Parede vesical anterior e área pré-vesical.|Cadeias ilíacas externas/internas.
Lateral vesical nodes|Laterais à bexiga.|Parede vesical lateral.|Cadeias ilíacas externas/internas.
Postvesical nodes|Posteriores à bexiga.|Região vesical posterior e tecidos pélvicos próximos.|Cadeias ilíacas internas/externas.
Pararectal nodes|Ao redor do reto no tecido perirretal.|Parede retal.|Cadeia mesentérica inferior e ilíaca interna, conforme nível.
Inferior epigastric nodes|Ao longo dos vasos epigástricos inferiores.|Parede abdominal anterior inferior profunda.|Linfonodos ilíacos externos.
Cystic node|Próximo ao colo da vesícula biliar.|Vesícula biliar.|Linfonodos hepáticos.
Coeliac nodes|Ao redor do tronco celíaco.|Vias dos órgãos do intestino anterior, incluindo estômago, fígado, baço e parte do pâncreas/duodeno.|Troncos intestinais e vias para cisterna do quilo/ducto torácico, com variação.
Right gastric nodes|Ao longo da artéria gástrica direita.|Região direita da curvatura menor do estômago.|Cadeias hepáticas e celíacas.
Right gastro-omental nodes|Ao longo dos vasos gastro-omentais direitos.|Região direita da curvatura maior e omento maior.|Grupos pilóricos/hepáticos e celíacos.
Splenic nodes|Ao longo dos vasos esplênicos e próximo ao hilo do baço.|Baço, parte do pâncreas e vias gástricas próximas.|Linfonodos celíacos.
Superior pancreatic nodes|Margem superior do pâncreas.|Pâncreas superior e vias associadas.|Cadeias esplênicas/celíacas.
Inferior pancreatic nodes|Margem inferior do pâncreas.|Pâncreas inferior e vias associadas.|Cadeias mesentéricas superiores e celíacas.
Superior pancreaticoduodenal nodes|Junto às arcadas pancreaticoduodenais superiores.|Cabeça pancreática e duodeno proximal.|Cadeias hepáticas/celíacas.
(Suprapyloric node)|Acima do piloro.|Região pilórica superior do estômago.|Cadeias hepáticas/celíacas.
(Subpyloric nodes)|Abaixo do piloro.|Região pilórica inferior do estômago.|Cadeias pancreaticoduodenais/hepáticas e celíacas.
(Retropyloric nodes)|Posteriores ao piloro.|Região posterior do piloro e vias duodenais próximas.|Cadeias pancreaticoduodenais e celíacas.
Appendicular nodes|No mesoapêndice.|Apêndice vermiforme.|Linfonodos ileocólicos.
Precaecal nodes|Anterior ao ceco.|Parede anterior do ceco.|Linfonodos ileocólicos.
Retrocaecal nodes|Posterior ao ceco.|Parede posterior do ceco e área ileocecal.|Linfonodos ileocólicos.
Ileocolic nodes|Ao longo dos vasos ileocólicos.|Íleo terminal, ceco, apêndice e cólon ascendente proximal.|Cadeia mesentérica superior.
Right colic nodes|Ao longo dos vasos cólicos direitos.|Cólon ascendente.|Cadeia mesentérica superior.
Middle colic nodes|Ao longo dos vasos cólicos médios.|Cólon transverso, especialmente seus dois terços proximais.|Cadeia mesentérica superior.
Left colic nodes|Ao longo dos vasos cólicos esquerdos.|Cólon descendente e transverso distal.|Cadeia mesentérica inferior.
Sigmoid nodes|No mesocólon sigmoide junto aos vasos sigmoideos.|Cólon sigmoide.|Cadeia mesentérica inferior.
Juxta-intestinal mesenteric nodes|Próximos à parede intestinal no mesentério.|Segmentos adjacentes do intestino delgado.|Grupos mesentéricos intermediários/centrais.
Central superior mesenteric nodes|Raiz do mesentério junto aos vasos mesentéricos superiores.|Cadeias do intestino médio.|Troncos intestinais.
Paracolic superior mesenteric nodes|Próximos ao cólon em territórios da mesentérica superior.|Segmentos cólicos do intestino médio.|Cadeias cólicas e mesentéricas superiores.
Parasternal nodes|Junto aos vasos torácicos internos.|Parede torácica anterior, parte da mama e vias superiores da parede abdominal.|Troncos broncomediastinais e vias mediastinais.
Intercostal nodes|Partes posteriores dos espaços intercostais.|Parede torácica profunda.|Ducto torácico ou vias direitas, conforme lado e nível.
Superior diaphragmatic nodes|Face superior do diafragma.|Diafragma e vias toracoabdominais adjacentes.|Cadeias mediastinais/paraesternais.
Inferior diaphragmatic nodes|Face inferior do diafragma.|Diafragma e territórios subdiafragmáticos adjacentes.|Cadeias lombares/celíacas, conforme localização.
Prepericardial nodes|Anterior ao pericárdio.|Pericárdio e estruturas mediastinais anteriores.|Vias mediastinais e broncomediastinais.
Lateral pericardial nodes|Laterais ao pericárdio.|Pericárdio e tecidos mediastinais adjacentes.|Vias mediastinais e broncomediastinais.
Brachiocephalic nodes|Mediastino superior junto aos vasos braquiocefálicos.|Estruturas mediastinais anteriores/superiores.|Troncos broncomediastinais.
Juxta-oesophageal nodes|Junto ao esôfago torácico.|Esôfago e estruturas mediastinais posteriores.|Ducto torácico e cadeias mediastinais, com vias longitudinais.
Paratracheal thoracic nodes|Ao lado da traqueia no tórax.|Traqueia e linfa das cadeias traqueobrônquicas.|Troncos broncomediastinais.
Superior tracheobronchial nodes|Ângulos superiores entre traqueia e brônquios principais.|Pulmões e vias brônquicas por cadeias inferiores/hilares.|Linfonodos paratraqueais e troncos broncomediastinais.
Inferior tracheobronchial nodes|Abaixo da bifurcação traqueal, na região subcarinal.|Vias brônquicas e pulmonares de ambos os lados.|Cadeias traqueobrônquicas superiores/paratraqueais.
Intrapulmonary nodes|No interior do pulmão, junto às ramificações brônquicas.|Parênquima e vias pulmonares locais.|Grupos broncopulmonares e traqueobrônquicos.
Node of arch of azygos vein|Próximo ao arco da veia ázigos no mediastino direito.|Vias pulmonares/mediastinais direitas próximas.|Cadeias paratraqueais e broncomediastinais.
Node of ligamentum arteriosum|Próximo ao ligamento arterioso sob o arco aórtico.|Vias pulmonares/mediastinais esquerdas próximas.|Cadeias mediastinais e broncomediastinais esquerdas.
Subaortic nodes|Inferiores ao arco aórtico, próximos à janela aortopulmonar.|Vias pulmonares e mediastinais esquerdas.|Cadeias mediastinais e broncomediastinais.
Occipital nodes|Região posterior do couro cabeludo junto aos vasos occipitais.|Couro cabeludo posterior.|Cadeias cervicais profundas.
Mastoid nodes|Sobre a região mastoidea, posteriores à aurícula.|Couro cabeludo posterolateral e parte da aurícula.|Cadeias cervicais profundas.
Pre-auricular nodes|Anterior à aurícula.|Região temporal, aurícula anterior e territórios oculares laterais.|Cadeias parotídeas/cervicais profundas.
Infra-auricular nodes|Inferiores à aurícula na região parotídea.|Áreas auriculares e parotídeas próximas.|Cadeias cervicais profundas.
Superficial parotid nodes|Superfície da glândula parótida.|Face lateral, couro cabeludo temporal e aurícula.|Cadeias cervicais profundas.
Intraglandular parotid nodes|Dentro da glândula parótida.|Parótida e vias superficiais profundas da face lateral.|Cadeias cervicais profundas.
Submandibular nodes|Triângulo submandibular junto à glândula.|Grande parte da face, cavidade oral e língua anterior, com exceções.|Cadeias cervicais profundas.
Submental nodes|Triângulo submentual.|Mento, lábio inferior central, assoalho oral anterior e ápice da língua.|Linfonodos submandibulares e cervicais profundos.
Mandibular node|Região facial junto à mandíbula.|Tecidos superficiais faciais próximos; grupo variável.|Cadeia submandibular/cervical profunda.
Bucinator node|Região bucal superficial ao bucinador.|Bochecha e mucosa bucal próximas.|Cadeia submandibular.
Nasolabial node|Região do sulco nasolabial.|Parte superficial do nariz/lábio superior adjacente.|Cadeias faciais e submandibulares.
Retropharyngeal nodes|Posteriores à faringe no espaço retrofaríngeo.|Nasofaringe e vias adjacentes do nariz e orelha média.|Cadeias cervicais profundas superiores.
Jugulodigastric node|Próximo ao cruzamento do ventre posterior do digástrico com a jugular interna.|Importante via da tonsila palatina e faringe.|Cadeia cervical profunda e tronco jugular.
Lateral superior jugular node|Cadeia cervical profunda superior, lateral à jugular interna.|Cabeça e pescoço por grupos regionais.|Cadeia cervical profunda inferior/tronco jugular.
Anterior inferior jugular nodes|Cadeia cervical profunda inferior, anterior à jugular interna.|Territórios cervicais e linfa descendente da cadeia superior.|Tronco jugular.
Inferior deep lateral cervical nodes|Região cervical profunda lateral inferior.|Cabeça/pescoço por cadeias superiores e regiões cervicais adjacentes.|Tronco jugular.
Superficial lateral cervical nodes|Junto à jugular externa e região cervical lateral superficial.|Pele e tecidos superficiais do pescoço.|Cadeia cervical profunda.
Superficial anterior cervical nodes|Junto às veias jugulares anteriores.|Região cervical anterior superficial.|Cadeia cervical profunda.
Supraclavicular nodes|Fossa supraclavicular e base cervical.|Pescoço inferior e vias torácicas; à esquerda podem receber vias abdominais pelo ducto torácico.|Troncos linfáticos cervicais e ângulos venosos, conforme cadeia.
Pretracheal nodes|Anterior à traqueia, sobretudo região cervical inferior.|Traqueia cervical e tireoide.|Cadeias cervicais profundas inferiores/paratraqueais.
Paratracheal cervical nodes|Ao lado da traqueia cervical.|Tireoide, traqueia e esôfago cervicais.|Cadeias cervicais profundas inferiores e mediastinais.
Thyroid nodes|Próximos à glândula tireoide.|Tireoide.|Cadeias pré/paratraqueais e cervicais profundas.
Prevertebral nodes|Anterior à coluna cervical nos planos profundos.|Tecidos cervicais profundos posteriores à faringe.|Cadeias cervicais profundas.
'''
for line in rows.strip().splitlines():
    name,location,territory,drainage=line.split('|')
    facts[name]=dict(location=location,territory=territory,drainage=drainage,function='Filtra a linfa proveniente do território indicado e participa da resposta imune.',kind='node',profileLevel='structure',status='Resumo específico do grupo; territórios e vias podem se sobrepor')
for area,vessel,territory,drainage in [('common iliac','vasos ilíacos comuns','Cadeias ilíacas internas/externas e vias pélvicas.','Linfonodos lombares.'),('external iliac','vasos ilíacos externos','Membro inferior por cadeias inguinais e parte das vísceras/parede pélvicas.','Linfonodos ilíacos comuns.'),('lumbar','aorta abdominal e veia cava inferior','Parede posterior, rins, gônadas e vias abdominopélvicas.','Troncos lombares.')]:
    for pos,pt in [('Lateral','lateral'),('Intermediate','intermediária'),('Medial','medial')]:
        name=f'{pos} {area} nodes'
        facts[name]=dict(location=f'Posição {pt} na cadeia associada aos {vessel}.',territory=territory,drainage=drainage,function='Filtra linfa na cadeia regional indicada.',kind='node',profileLevel='structure',status='Resumo do subgrupo regional; território não é exclusivo de cada subgrupo')
for name,where in [('Pre-aortic nodes','Anterior à aorta abdominal, relacionados aos ramos viscerais.'),('Retro-aortic nodes','Posterior à aorta abdominal.'),('Lateral aortic nodes','Ao lado da aorta abdominal.'),('Precaval nodes','Anterior à veia cava inferior.'),('Retrocaval nodes','Posterior à veia cava inferior.'),('Lateral caval nodes','Ao lado da veia cava inferior.')]:
    prea=name=='Pre-aortic nodes'
    facts[name]=dict(location=where,territory='Vias das vísceras digestórias abdominais.' if prea else 'Vias da parede posterior, rins, gônadas e drenagem abdominopélvica profunda.',drainage='Troncos intestinais.' if prea else 'Troncos lombares e suas conexões com o ducto torácico.',function='Filtra linfa recebida pelas cadeias abdominais indicadas.',kind='node',profileLevel='structure',status='Resumo regional; há conexões entre cadeias e variação individual')
for side in ['Left','Right']:
    facts[side+' lobe of thymus']=dict(location='Mediastino anterior/superior, com extensão variável à base do pescoço.',components='Lóbulos tímicos com córtex e medula; proporção de gordura aumenta com involução.',relations='Anterior aos grandes vasos e superior ao pericárdio; '+('lobo esquerdo.' if side=='Left' else 'lobo direito.'),function='Participa da maturação e seleção de linfócitos T; não é um linfonodo.',kind='organ',profileLevel='structure',status='Resumo específico do lobo tímico')
facts['Palatine tonsil']=dict(location='Fossa tonsilar da orofaringe entre arcos palatoglosso e palatofaríngeo.',components='Tecido linfoide com criptas revestidas por epitélio.',relations='Parede lateral da orofaringe; cápsula lateral junto ao constritor superior.',function='Participa da defesa imune contra antígenos que chegam à orofaringe.',kind='organ',profileLevel='structure',status='Resumo anatômico específico')
(ROOT/'src/additional-profiles.json').write_text(json.dumps(facts,ensure_ascii=False,indent=2))
print(len(facts),'perfis adicionais acumulados')
