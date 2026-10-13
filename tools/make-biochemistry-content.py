"""Author-maintained Portuguese biochemistry curriculum and explained study bank."""
import json
from pathlib import Path
root = Path(__file__).resolve().parents[1]
B = "https://openstax.org/books/biology-2e/pages/"
A = "https://openstax.org/books/anatomy-and-physiology-2e/pages/"
sources = {
    "carbs": ("Carboidratos — OpenStax Biology 2e", B+"3-2-carbohydrates"),
    "lipids": ("Lipídeos — OpenStax Biology 2e", B+"3-3-lipids"),
    "proteins": ("Proteínas — OpenStax Biology 2e", B+"3-4-proteins"),
    "muscle": ("Contração e relaxamento — OpenStax A&P 2e", A+"10-3-muscle-fiber-contraction-and-relaxation"),
    "structure": ("Músculo esquelético — OpenStax A&P 2e", A+"10-2-skeletal-muscle"),
    "metabolism": ("Energia e metabolismo — OpenStax Biology 2e", B+"6-1-energy-and-metabolism"),
    "atp": ("ATP — OpenStax Biology 2e", B+"6-4-atp-adenosine-triphosphate"),
    "glycolysis": ("Glicólise — OpenStax Biology 2e", B+"7-2-glycolysis"),
    "krebs": ("Piruvato e ciclo de Krebs — OpenStax Biology 2e", B+"7-3-oxidation-of-pyruvate-and-the-citric-acid-cycle"),
    "chain": ("Fosforilação oxidativa — OpenStax Biology 2e", B+"7-4-oxidative-phosphorylation"),
    "fermentation": ("Fermentação — OpenStax Biology 2e", B+"7-5-metabolism-without-oxygen"),
    "carbmet": ("Metabolismo de carboidratos — OpenStax A&P 2e", A+"24-2-carbohydrate-metabolism"),
    "fatmet": ("Metabolismo de lipídeos — OpenStax A&P 2e", A+"24-3-lipid-metabolism"),
    "proteinmet": ("Metabolismo de proteínas — OpenStax A&P 2e", A+"24-4-protein-metabolism"),
    "translation": ("Tradução — OpenStax Biology 2e", B+"15-5-ribosomes-and-protein-synthesis"),
    "water": ("Propriedades da água — OpenStax Biology 2e", B+"2-2-water"),
    "passive": ("Transporte passivo — OpenStax Biology 2e", B+"5-2-passive-transport"),
    "active": ("Transporte ativo — OpenStax Biology 2e", B+"5-3-active-transport"),
    "fluids": ("Compartimentos de fluidos — OpenStax A&P 2e", A+"26-1-body-fluids-and-fluid-compartments"),
    "ions": ("Equilíbrio de eletrólitos — OpenStax A&P 2e", A+"26-3-electrolyte-balance"),
    "potential": ("Potencial de ação — OpenStax A&P 2e", A+"12-4-the-action-potential"),
    "acidbase": ("Equilíbrio ácido-base — OpenStax A&P 2e", A+"26-4-acid-base-balance"),
    "enzymes": ("Enzimas — OpenStax Biology 2e", B+"6-5-enzymes"),
    "kinetics": ("Cinética enzimática — MIT OpenCourseWare", "https://ocw.mit.edu/courses/5-07sc-biological-chemistry-i-fall-2013/b4fd2e5ca7f7bfcffd8f98ca6afff53d_MIT5_07SCF13_Lec7_8.pdf"),
    "lactate": ("Lactato no metabolismo — Hui et al., Nature (2017)", "https://www.nature.com/articles/nature24057"),
    "soreness": ("Lactato e dor muscular tardia — Schwane et al. (1983)", "https://pubmed.ncbi.nlm.nih.gov/27409551/"),
    "bloodph": ("Gasometria arterial — MedlinePlus / NIH", "https://medlineplus.gov/lab-tests/arterial-blood-gas-abg-test/"),
}
topics, cards, questions = [], [], []
def topic(id, title, group, subtitle, intro, points, clinic, exam, steps, refs, components):
    topics.append(dict(id=id, title=title, group=group, subtitle=subtitle, intro=intro, points=points,
                       clinic=clinic, exam=exam, steps=steps, sources=refs, components=components))
def deck(id, pairs):
    for i, (prompt, answer) in enumerate(pairs, 1):
        cards.append(dict(id=f"bio-{id}-card-{i}", topic=id, prompt=prompt, answer=answer))
def quiz(id, prompt, choices, refs):
    questions.append(dict(id=f"bio-{id}-quiz-{sum(q['topic']==id for q in questions)+1}", topic=id, prompt=prompt,
                          choices=[dict(text=t, explanation=e, correct=i==0) for i,(t,e) in enumerate(choices)], sources=refs))

topic("carbohydrates", "Carboidratos", "Biomoléculas", "Glicose e reservas de glicogênio",
      "Explore uma representação da glicose e depois uma cadeia ramificada de glicogênio. A mesma unidade pode participar de vias de energia e de reserva.",
      ["Monossacarídeos são unidades simples; dissacarídeos reúnem duas; polissacarídeos, muitas. Glicose tem fórmula C₆H₁₂O₆.",
       "Na forma piranose, o anel de glicose contém cinco carbonos e um oxigênio; o sexto carbono fica fora do anel.",
       "Glicogênio é um polímero de glicose: ligações α(1→4) nas cadeias e α(1→6) nas ramificações. Fígado e músculo têm funções distintas para suas reservas."],
      "A disponibilidade de substratos e as reservas musculares ajudam a compreender o esforço. A representação não determina necessidade nutricional individual.",
      "Não confunda glicose com glicogênio, nem glicogênese com glicogenólise.",
      ["Glicose", "Glicogênio ramificado"], ["carbs", "carbmet"],
      {"carbon": ["Carbono", "Seis carbonos compõem a glicose; cinco pertencem ao anel desta representação."],
       "oxygen": ["Oxigênio", "Há um oxigênio no anel e grupos hidroxila fora dele. A conformação é esquemática."],
       "hydrogen": ["Hidrogênio", "Os hidrogênios completam a fórmula da molécula ilustrada. As distâncias não estão em escala."],
       "glucose": ["Unidade de glicose", "Cada esfera da cadeia representa uma glicose inteira, não um átomo."],
       "linear": ["Ligação α(1→4)", "Liga unidades nas cadeias de glicogênio."],
       "branch": ["Ligação α(1→6)", "Forma um ponto de ramificação no glicogênio."]})
deck("carbohydrates", [
    ("Glicose e glicogênio são a mesma molécula?", "Não. Glicose é um monossacarídeo; glicogênio é um polímero ramificado de unidades de glicose."),
    ("Quantos carbonos existem na glicose?", "Seis. Na forma piranose representada, cinco estão no anel e um fora dele."),
    ("Quais ligações predominam no glicogênio?", "α(1→4) nas cadeias e α(1→6) nas ramificações."),
    ("Como classificar sacarose e glicogênio?", "Sacarose é um dissacarídeo; glicogênio é um polissacarídeo."),
    ("Qual a função geral do glicogênio muscular?", "Fornecer reserva local de unidades de glicose para o metabolismo do próprio músculo."),
    ("Qual a diferença entre glicogênese e glicogenólise?", "Glicogênese sintetiza glicogênio; glicogenólise degrada a reserva.")])
quiz("carbohydrates", "Qual relação entre glicose e glicogênio está correta?", [
    ("Glicose é uma unidade; glicogênio reúne muitas unidades de glicose", "Glicogênio é um polissacarídeo ramificado."),
    ("Glicogênio é um aminoácido", "Aminoácidos são unidades de proteínas; glicogênio é carboidrato."),
    ("Glicose é sempre uma cadeia de centenas de unidades", "Uma molécula de glicose é um monossacarídeo."),
    ("São nomes diferentes da mesma molécula", "A estrutura e o tamanho das duas moléculas são distintos.")], ["carbs"])
quiz("carbohydrates", "O anel da glicose na forma piranose contém:", [
    ("Cinco carbonos e um oxigênio", "O sexto carbono da glicose está fora do anel."),
    ("Seis carbonos e nenhum oxigênio", "Um dos seis átomos do anel é oxigênio."),
    ("Seis fósforos", "Fósforo não compõe o anel de glicose."), ("Apenas aminoácidos", "Glicose não é um polipeptídeo.")], ["carbs"])
quiz("carbohydrates", "A ramificação característica do glicogênio utiliza ligação:", [
    ("α(1→6)", "A cadeia usa α(1→4); a ramificação usa α(1→6)."),
    ("Peptídica", "Ligação peptídica conecta aminoácidos."), ("Éster entre ácidos graxos", "Essa ligação é característica de outros grupos, como triacilgliceróis."),
    ("β(1→4) como na celulose", "Celulose e glicogênio diferem nas ligações e na organização.")], ["carbs", "proteins", "lipids"])
quiz("carbohydrates", "Qual processo produz glicogênio a partir de unidades de glicose?", [
    ("Glicogênese", "É a síntese da reserva de glicogênio."), ("Glicogenólise", "Degrada glicogênio."),
    ("Beta-oxidação", "Degrada ácidos graxos, não sintetiza glicogênio."), ("Proteólise", "Degrada proteínas.")], ["carbmet", "fatmet", "proteinmet"])

topic("lipids", "Lipídeos e membranas", "Biomoléculas", "Reserva energética e anfipatia",
      "Compare um triacilglicerol, um fosfolipídeo e a bicamada. O desenho destaca grupos funcionais e organização, com cadeias simplificadas.",
      ["Triacilglicerol reúne glicerol e três ácidos graxos por ligações éster. É uma forma importante de reserva energética.",
       "Fosfolipídeos têm região polar e região apolar. A anfipatia favorece a formação da bicamada em meio aquoso.",
       "Caudas voltam-se para o interior da bicamada; cabeças polares ficam em contato com a água. Uma dupla ligação cis pode dobrar uma cadeia."],
      "Membranas delimitam células e organelas; proteínas inseridas nelas controlam transporte e sinalização necessários ao funcionamento muscular e nervoso.",
      "Reserva de triacilglicerol e membrana fosfolipídica são estruturas e funções diferentes.",
      ["Triacilglicerol", "Fosfolipídeo", "Bicamada"], ["lipids", "fatmet"],
      {"glycerol": ["Glicerol", "Esqueleto de três carbonos no esquema do triacilglicerol."],
       "tail": ["Cauda de ácido graxo", "Região predominantemente apolar. Comprimentos e átomos foram simplificados."],
       "ester": ["Ligação éster", "Relaciona o glicerol aos ácidos graxos no triacilglicerol."],
       "head": ["Cabeça polar", "Fica em contato com o meio aquoso; a composição varia entre classes de fosfolipídeos."],
       "bilayer": ["Bicamada", "Duas camadas orientam as caudas para o interior e as cabeças para os meios aquosos."]})
deck("lipids", [
    ("Quais componentes formam um triacilglicerol?", "Glicerol e três ácidos graxos, unidos por ligações éster."),
    ("O que significa anfipático?", "Ter uma região polar/hidrofílica e outra apolar/hidrofóbica na mesma molécula."),
    ("Como ficam os fosfolipídeos na bicamada?", "Cabeças polares voltadas para a água e caudas apolares voltadas para o interior."),
    ("Qual é a diferença entre ácido graxo saturado e insaturado?", "O saturado não tem dupla ligação na cadeia de carbonos; o insaturado tem uma ou mais."),
    ("O que uma dupla ligação cis pode causar na cadeia?", "Uma dobra que influencia a organização e o empacotamento das caudas."),
    ("Triacilglicerol e fosfolipídeo têm a mesma função principal?", "Não. Triacilglicerol é reserva energética; fosfolipídeos participam da estrutura de membranas.")])
quiz("lipids", "O triacilglicerol do modelo possui:", [
    ("Glicerol ligado a três ácidos graxos", "As três cadeias são ligadas por ésteres."),
    ("Uma glicose ligada a três aminoácidos", "Não corresponde à estrutura de triacilglicerol."),
    ("Dois filamentos de actina", "Actina é uma proteína de outra classe."), ("Apenas um átomo de fósforo", "Triacilglicerol não é um átomo isolado.")], ["lipids"])
quiz("lipids", "Por que fosfolipídeos formam bicamadas em água?", [
    ("Têm regiões polares e apolares que se organizam de modo diferente", "A organização expõe as cabeças à água e abriga as caudas no interior."),
    ("São inteiramente polares e não possuem caudas", "Fosfolipídeos são anfipáticos, com caudas apolares."),
    ("São cadeias de glicogênio", "Fosfolipídeos e glicogênio pertencem a classes distintas."),
    ("Suas caudas devem ficar totalmente expostas à água", "As caudas apolares se organizam no interior da bicamada.")], ["lipids"])
quiz("lipids", "Qual localização corresponde às cabeças polares da bicamada?", [
    ("Superfícies em contato com os meios aquosos", "As cabeças são hidrofílicas."),
    ("Somente o núcleo apolar da membrana", "O interior apolar é ocupado principalmente pelas caudas."),
    ("Dentro do filamento de miosina", "A pergunta trata de membrana, não de filamento contrátil."),
    ("Sempre fora de qualquer célula", "Há cabeças voltadas tanto para o lado interno quanto para o externo.")], ["lipids"])
quiz("lipids", "Uma dupla ligação cis numa cauda de ácido graxo pode:", [
    ("Produzir uma dobra e alterar o empacotamento", "A geometria cis dificulta o alinhamento com cadeias retas."),
    ("Converter o lipídeo em aminoácido", "Não muda a classe dessa maneira."),
    ("Eliminar toda a região apolar", "A cadeia continua predominantemente apolar."),
    ("Criar uma ligação peptídica", "Ligação peptídica é formada entre grupos de aminoácidos.")], ["lipids", "proteins"])

topic("proteins", "Aminoácidos e proteínas", "Biomoléculas", "Da unidade ao dobramento",
      "Compare glicina e alanina, identifique grupos químicos e avance para ligação peptídica, dobramento e associação de subunidades.",
      ["Um aminoácido possui carbono α ligado a grupo amino, grupo carboxila, hidrogênio e cadeia lateral. Na representação em pH próximo ao fisiológico, os grupos aparecem como NH₃⁺ e COO⁻.",
       "A ligação peptídica reúne o grupo carboxila de um aminoácido ao grupo amino de outro. A sequência constitui a estrutura primária.",
       "Estruturas secundárias incluem hélices e folhas; terciária é o dobramento de uma cadeia; quaternária envolve associação de subunidades. Nem toda proteína tem estrutura quaternária."],
      "Proteínas participam de força, suporte, transporte e catálise. Reparo muscular envolve renovação proteica e processos celulares, não apenas o ciclo de actina–miosina.",
      "Desnaturar altera a organização da proteína e pode afetar sua função; não significa necessariamente romper todas as ligações peptídicas.",
      ["Aminoácido", "Ligação peptídica", "Dobramento", "Subunidades"], ["proteins", "proteinmet", "translation"],
      {"amino": ["Grupo amino", "Representado como NH₃⁺ no aminoácido livre do modelo."],
       "carboxyl": ["Grupo carboxila", "Representado como COO⁻; a ressonância não é desenhada."],
       "alpha": ["Carbono α", "Conecta os grupos amino e carboxila, um hidrogênio e a cadeia lateral."],
       "side": ["Cadeia lateral", "É H na glicina e CH₃ na alanina. Influencia as propriedades do aminoácido."],
       "peptide": ["Ligação peptídica", "Une o carbono carbonílico de um resíduo ao nitrogênio do seguinte."],
       "fold": ["Polipeptídeo dobrado", "Representação da organização de uma cadeia; a forma não corresponde a uma proteína específica."],
       "subunit": ["Subunidade", "Uma cadeia polipeptídica associada a outra no modelo de estrutura quaternária."]})
deck("proteins", [
    ("Quais grupos se ligam ao carbono α de um aminoácido?", "Grupo amino, grupo carboxila, hidrogênio e cadeia lateral R."),
    ("Qual é a cadeia lateral da glicina?", "Hidrogênio. Na alanina, a cadeia lateral é CH₃."),
    ("O que une os aminoácidos numa cadeia?", "Ligações peptídicas, entre o grupo carboxila de um resíduo e o amino do seguinte."),
    ("Estrutura primária e terciária são iguais?", "Não. Primária é a sequência de resíduos; terciária é o dobramento tridimensional de uma cadeia."),
    ("Toda proteína tem estrutura quaternária?", "Não. Estrutura quaternária descreve associação de duas ou mais subunidades."),
    ("Desnaturação necessariamente destrói a sequência primária?", "Não. Pode alterar o dobramento e a função sem romper as ligações peptídicas.")])
quiz("proteins", "Qual grupo varia mais entre os aminoácidos e influencia suas propriedades?", [
    ("Cadeia lateral R", "A cadeia lateral distingue as diferentes unidades."), ("Número de cromossomos", "Não é um grupo químico do aminoácido."),
    ("Molécula inteira de glicogênio", "Glicogênio não é o grupo variável básico dos aminoácidos."),
    ("Sarcômero", "Sarcômero é uma organização muscular, não uma cadeia lateral.")], ["proteins"])
quiz("proteins", "Uma ligação peptídica conecta:", [
    ("Grupo carboxila de um resíduo ao grupo amino de outro", "Forma a conexão da cadeia polipeptídica."),
    ("Duas cabeças de fosfolipídeo", "Não define ligação peptídica."), ("Duas moléculas de glicose no glicogênio", "Nessa reserva, a ligação é glicosídica."),
    ("Sódio e potássio numa bomba", "A bomba transporta íons; não os une por ligação peptídica.")], ["proteins", "carbs", "active"])
quiz("proteins", "O dobramento tridimensional de uma única cadeia corresponde à estrutura:", [
    ("Terciária", "Refere-se à organização tridimensional de uma cadeia."), ("Primária", "Primária corresponde à sequência de resíduos."),
    ("Quaternária obrigatoriamente", "Quaternária envolve associação de subunidades."), ("De glicogênio", "Glicogênio é um polissacarídeo, não uma estrutura proteica.")], ["proteins"])
quiz("proteins", "Quando uma proteína desnatura, é correto afirmar que:", [
    ("Seu dobramento e sua função podem mudar", "Desnaturação afeta a organização; não equivale obrigatoriamente à quebra da sequência."),
    ("Ela sempre vira glicose", "Desnaturar não converte uma proteína em carboidrato."),
    ("Todas as ligações peptídicas precisam ser rompidas", "Alterações de dobramento podem ocorrer sem essa ruptura."),
    ("Sua atividade sempre aumenta", "A perda da conformação funcional pode reduzir a atividade.")], ["proteins", "enzymes"])

topic("muscle", "Actina e miosina", "Bioquímica muscular", "Cálcio, ATP e pontes cruzadas",
      "Acompanhe o ciclo contrátil no sarcômero. Os filamentos mantêm seu tamanho enquanto a sobreposição aumenta; as linhas Z se aproximam no golpe de força.",
      ["Actina forma o filamento fino; miosina compõe o espesso. Tropomiosina recobre locais de ligação no repouso; Ca²⁺ liga-se à troponina e favorece sua exposição.",
       "A cabeça com ADP e Pi pode ligar-se à actina. A liberação de Pi acompanha o golpe de força; ADP sai ao final. Novo ATP favorece o desligamento.",
       "A hidrólise de ATP reposiciona a cabeça. ATP também é necessário às bombas que recolhem Ca²⁺ ao retículo. Na contração, banda A mantém a largura; bandas I e zona H diminuem."],
      "O modelo conecta sinalização, energia e força. Regeneração requer síntese de componentes e processos celulares; não é sinônimo de deslizamento dos filamentos.",
      "Ca²⁺ liga-se à troponina, não à tropomiosina. A ligação de ATP desliga a ponte; a hidrólise prepara a cabeça para outro ciclo.",
      ["Repouso: locais recobertos", "Ca²⁺ liga-se à troponina", "Formação da ponte", "Golpe de força", "ATP: desligamento", "Hidrólise: reposicionamento"], ["muscle", "structure", "proteinmet"],
      {"actin": ["Actina", "Filamento fino ligado à linha Z. Desliza sem precisar encurtar seu próprio comprimento."],
       "myosin": ["Miosina", "Filamento espesso, com cabeças que participam do ciclo de pontes cruzadas e hidrolisam ATP."],
       "troponin": ["Troponina", "A ligação de Ca²⁺ modifica a regulação do filamento fino."],
       "tropomyosin": ["Tropomiosina", "Recobre os locais de ligação no estado de repouso do esquema."],
       "calcium": ["Ca²⁺", "No músculo esquelético, a liberação do retículo eleva Ca²⁺ no sarcoplasma e permite a ativação."],
       "atp": ["ATP / ADP / Pi", "Representados por símbolos. Cada etapa distingue ligação de ATP, hidrólise e liberação de produtos."],
       "z": ["Linha Z", "Delimita o sarcômero. A distância entre as linhas diminui na etapa de deslizamento."]})
deck("muscle", [
    ("Quais proteínas compõem os filamentos fino e espesso?", "Actina participa do fino; miosina compõe o espesso."),
    ("O cálcio liga-se diretamente a qual regulador do filamento fino?", "Troponina. A mudança favorece o deslocamento da tropomiosina e expõe os locais de ligação."),
    ("O que a ligação de ATP faz à ponte actina–miosina?", "Favorece seu desligamento; a hidrólise seguinte reposiciona a cabeça."),
    ("Filamentos precisam encurtar para o sarcômero encurtar?", "Não. Eles deslizam e aumentam a sobreposição, aproximando as linhas Z."),
    ("O que ocorre com as bandas na contração?", "Banda A mantém a largura; bandas I e zona H diminuem no modelo de deslizamento."),
    ("Relaxar dispensa ATP?", "Não. O recolhimento de Ca²⁺ ao retículo usa transporte ativo, e o ciclo de pontes também depende de ATP.")])
quiz("muscle", "Durante o encurtamento do sarcômero, o que ocorre com os filamentos?", [
    ("Deslizam e aumentam sua sobreposição", "Os comprimentos dos filamentos são mantidos; a distância entre as linhas Z diminui."),
    ("Cada actina vira miosina", "As proteínas mantêm identidades e funções distintas."),
    ("Todos se tornam mais curtos", "O modelo de deslizamento não exige encurtar os filamentos."),
    ("As linhas Z se afastam obrigatoriamente", "Elas se aproximam durante o encurtamento descrito.")], ["muscle"])
quiz("muscle", "O Ca²⁺ regula a exposição dos locais de ligação da miosina ao ligar-se a:", [
    ("Troponina", "A ligação altera o complexo regulador e a posição da tropomiosina."),
    ("Tropomiosina diretamente como receptor principal", "No mecanismo estudado, o receptor do Ca²⁺ é a troponina."),
    ("Glicogênio", "A reserva de carboidrato não exerce esse papel regulador."),
    ("Colesterol", "Colesterol não é o regulador descrito do filamento fino.")], ["muscle"])
quiz("muscle", "Qual evento favorece o desligamento da cabeça de miosina da actina?", [
    ("Ligação de uma nova molécula de ATP", "A ligação de ATP permite a dissociação; a hidrólise reposiciona a cabeça."),
    ("Ausência permanente de ATP", "Sem ATP, a ponte não se desliga pelo mecanismo normal."),
    ("Quebra do filamento fino inteiro", "Desligamento é uma etapa do ciclo, não destruição do filamento."),
    ("Conversão de troponina em glicogênio", "Não existe essa conversão no mecanismo estudado.")], ["muscle"])
quiz("muscle", "Por que relaxamento muscular também exige energia?", [
    ("Bombas recolhem Ca²⁺ ao retículo usando ATP", "A redução de Ca²⁺ no sarcoplasma depende de transporte ativo."),
    ("Porque relaxar significa fabricar outra miosina a cada ciclo", "O ciclo não exige substituir toda a proteína."),
    ("Porque a actina deve desaparecer", "Actina permanece no filamento."),
    ("Porque cálcio precisa virar sódio", "Íons não se transformam dessa forma no relaxamento.")], ["muscle", "active"])

topic("glycolysis", "Glicólise", "Metabolismo energético", "Da glicose a dois piruvatos",
      "Avance pela fase de investimento, divisão e retorno. Seis carbonos da glicose são distribuídos em dois compostos de três carbonos.",
      ["Glicólise ocorre no citosol. Por glicose, consome 2 ATP e forma 4 ATP: saldo de 2 ATP, além de 2 NADH e 2 piruvatos.",
       "Não utiliza O₂ diretamente. O destino do piruvato e a regeneração de NAD⁺ dependem da organização metabólica da célula.",
       "Piruvato pode ser convertido em lactato, regenerando NAD⁺. Lactato também pode ser produzido com O₂ disponível; não é causa da dor muscular tardia."],
      "A via fornece ATP e intermediários e participa do esforço em diferentes intensidades. A contribuição dos sistemas energéticos é simultânea, não uma sequência de interruptores.",
      "Separe ATP bruto (4), gasto (2) e líquido (2). NADH transporta elétrons; não é outra molécula de ATP.",
      ["Glicose: 6 carbonos", "Investimento: 2 ATP", "Divisão: duas trioses", "Retorno: 4 ATP e 2 NADH", "Destino do piruvato"], ["glycolysis", "fermentation", "carbmet"],
      {"glucose": ["Glicose", "O agrupamento de seis esferas representa os carbonos, não todos os átomos da molécula."],
       "triose": ["Composto de três carbonos", "A divisão origina intermediários que seguem para dois piruvatos."],
       "pyruvate": ["Piruvato", "Produto de três carbonos. Sua conversão em acetil-CoA é uma etapa diferente da glicólise."],
       "atp": ["ATP", "O saldo glicolítico de uma glicose é 4 produzidos menos 2 consumidos."],
       "nadh": ["NADH", "Carreador de elétrons produzido na via; a regeneração de NAD⁺ é necessária para sua continuidade."]})
deck("glycolysis", [
    ("Onde ocorre a glicólise?", "No citosol."), ("Qual o saldo de ATP por glicose na glicólise?", "2 ATP: 4 produzidos menos 2 consumidos."),
    ("Quantos piruvatos resultam de uma glicose?", "Dois, cada um com três carbonos."),
    ("A glicólise consome oxigênio diretamente?", "Não. O₂ não é reagente direto da via."),
    ("Por que formar lactato pode manter a glicólise?", "A conversão de piruvato em lactato regenera NAD⁺ a partir de NADH."),
    ("Lactato significa obrigatoriamente ausência de oxigênio?", "Não. Lactato pode ser formado mesmo com oxigênio disponível; sua produção e uso refletem fluxos metabólicos.")])
quiz("glycolysis", "Uma glicose consome 2 ATP e gera 4 ATP na glicólise. Qual o saldo?", [
    ("2 ATP", "Saldo é produção menos gasto: 4−2=2."), ("4 ATP", "É a produção bruta, sem descontar o investimento."),
    ("6 ATP", "Soma gasto e produção, em vez de subtrair."), ("0 ATP", "A via tem ganho líquido de 2 ATP nesse balanço.")], ["glycolysis"])
quiz("glycolysis", "Qual local corresponde à glicólise?", [
    ("Citosol", "As reações da via ocorrem no citosol."), ("Somente matriz mitocondrial", "A matriz é associada a outras vias, como Krebs."),
    ("Somente interior do núcleo", "Não é o local da glicólise."), ("Somente espaço extracelular", "A via ocorre dentro da célula.")], ["glycolysis", "krebs"])
quiz("glycolysis", "No fim da glicólise, uma glicose de seis carbonos origina:", [
    ("Dois piruvatos de três carbonos", "Os seis carbonos são distribuídos entre os dois produtos."),
    ("Um piruvato de seis carbonos", "Piruvato tem três carbonos."), ("Seis moléculas de acetil-CoA diretamente", "Acetil-CoA é gerado numa etapa posterior; esse número não corresponde à via."),
    ("Um filamento de miosina", "Glicólise não sintetiza miosina.")], ["glycolysis", "krebs"])
quiz("glycolysis", "A conversão de piruvato em lactato ajuda a manter a via porque:", [
    ("Regenera NAD⁺", "NAD⁺ é necessário à etapa de oxidação da glicólise."),
    ("Transforma todo NADH em ATP diretamente", "Essa reação não converte NADH diretamente em ATP."),
    ("Produz obrigatoriamente toda a dor muscular tardia", "Essa dor não é explicada por acúmulo persistente de lactato."),
    ("Só pode ocorrer se não existir O₂ na célula", "Lactato também pode ser produzido com O₂ disponível.")], ["fermentation", "glycolysis"])

topic("krebs", "Ciclo de Krebs", "Metabolismo energético", "Acetil-CoA, CO₂ e elétrons",
      "Selecione cada intermediário do ciclo e acompanhe a contagem de carbonos. Compare uma volta, por acetil-CoA, com duas voltas, referentes aos dois acetil-CoA de uma glicose.",
      ["Acetil-CoA (2C) combina-se com oxaloacetato (4C), formando citrato (6C). O oxaloacetato é regenerado ao final.",
       "Por volta: 3 NADH, 1 FADH₂, 1 GTP (ou equivalente em ATP) e 2 CO₂. A conversão de piruvato em acetil-CoA ocorre antes e tem outro balanço.",
       "A maior parte das enzimas do ciclo atua na matriz; succinato desidrogenase integra a membrana interna e o complexo II. O ciclo fornece carreadores à cadeia respiratória."],
      "A conexão entre substratos, mitocôndria e demanda energética ajuda a compreender o exercício e o papel cardiorrespiratório no fornecimento de O₂.",
      "O ciclo não usa O₂ como reagente direto, mas depende da reoxidação dos carreadores, ligada à cadeia respiratória em condições aeróbias.",
      ["Uma volta do ciclo"], ["krebs", "chain", "carbmet"],
      {"intermediate": ["Intermediário do ciclo", "A contagem indicada refere-se aos carbonos do intermediário. As esferas não mostram sua estrutura química completa."],
       "acetyl": ["Acetil-CoA", "O grupo acetil de dois carbonos entra no ciclo; a coenzima não é desenhada em detalhe."],
       "carrier": ["NADH / FADH₂", "Transportam elétrons para a cadeia respiratória."],
       "co2": ["CO₂", "Duas descarboxilações acontecem por volta. Os carbonos que saem na primeira volta não são necessariamente os que acabaram de entrar."]})
deck("krebs", [
    ("Quais moléculas iniciam a formação de citrato?", "Acetil-CoA (grupo acetil de 2C) e oxaloacetato (4C), formando citrato (6C)."),
    ("O que é regenerado no fim do ciclo?", "Oxaloacetato, permitindo nova combinação com acetil-CoA."),
    ("Qual o rendimento de carreadores por volta?", "3 NADH e 1 FADH₂ por acetil-CoA."),
    ("Qual o rendimento direto por volta em GTP ou ATP equivalente?", "1 GTP, ou equivalente em ATP conforme o contexto celular."),
    ("O balanço do piruvato→acetil-CoA está incluído no balanço de uma volta?", "Não. A conversão anterior tem sua própria liberação de CO₂ e formação de NADH."),
    ("Por que o ciclo depende indiretamente de O₂?", "A cadeia respiratória reoxida os carreadores e usa O₂ como aceptor final de elétrons.")])
quiz("krebs", "Acetil-CoA (2C) combina-se com oxaloacetato (4C) para formar:", [
    ("Citrato (6C)", "Dois mais quatro carbonos formam o intermediário de seis carbonos."),
    ("Piruvato (3C)", "Piruvato está antes da entrada via acetil-CoA, não é esse produto de condensação."),
    ("Glicose (6C) diretamente", "A combinação no ciclo forma citrato, não glicose."),
    ("Um aminoácido obrigatório", "O produto dessa etapa é citrato.")], ["krebs"])
quiz("krebs", "Por uma volta do ciclo de Krebs, qual balanço está correto?", [
    ("3 NADH, 1 FADH₂, 1 GTP equivalente e 2 CO₂", "É o balanço por acetil-CoA, sem incluir a conversão anterior do piruvato."),
    ("2 ATP líquidos e 2 piruvatos", "Esse é um balanço associado à glicólise."),
    ("6 NADH e 2 FADH₂ por uma única volta", "Esses valores correspondem a duas voltas."),
    ("Nenhum carreador de elétrons", "O ciclo forma NADH e FADH₂.")], ["krebs", "glycolysis"])
quiz("krebs", "Qual composto precisa ser regenerado para fechar o ciclo?", [
    ("Oxaloacetato", "Permite a próxima combinação com acetil-CoA."), ("Uma nova molécula inteira de glicose", "Glicose não é regenerada a cada volta de Krebs."),
    ("Actina", "Actina não fecha esse ciclo metabólico."), ("O₂ a partir de CO₂", "O ciclo não produz O₂ dessa forma.")], ["krebs"])
quiz("krebs", "Como Krebs se relaciona com o uso de O₂?", [
    ("Depende indiretamente da reoxidação dos carreadores pela cadeia", "O₂ é aceptor final na cadeia, e não reagente direto de cada etapa do ciclo."),
    ("O₂ liga-se ao citrato em todas as etapas", "Isso não descreve as reações do ciclo."),
    ("Krebs produz todo O₂ usado na respiração", "O ciclo não fornece esse O₂."),
    ("Não existe relação com a cadeia respiratória", "NADH e FADH₂ conectam o ciclo à cadeia.")], ["krebs", "chain"])

topic("oxidative", "Cadeia respiratória e ATP", "Metabolismo energético", "Elétrons, prótons e oxigênio",
      "Explore uma seção da membrana mitocondrial interna. Separe o fluxo de elétrons, o bombeamento de prótons e seu retorno pela ATP sintase.",
      ["NADH e FADH₂ fornecem elétrons. Complexos I, III e IV contribuem para bombear H⁺; complexo II não bombeia H⁺.",
       "O gradiente eletroquímico de prótons armazena energia. Seu retorno à matriz pela ATP sintase é acoplado à formação de ATP.",
       "O₂ recebe elétrons no fim da cadeia e participa da formação de água. O total de ATP por nutriente depende do acoplamento e das rotas de transporte."],
      "Essa conexão explica por que suprimento e utilização de O₂ importam no metabolismo aeróbio. O modelo não mede capacidade cardiorrespiratória.",
      "Quem passa pela ATP sintase é H⁺. O₂ é aceptor de elétrons; não é a própria molécula de ATP.",
      ["Elétrons percorrem a cadeia", "Gradiente de H⁺", "H⁺ retorna: síntese de ATP"], ["chain", "atp", "carbmet"],
      {"complex": ["Complexo respiratório", "Os blocos I–IV representam complexos distintos. I, III e IV bombeiam prótons no esquema."],
       "proton": ["H⁺", "Acumula-se no espaço intermembranar e retorna à matriz através da ATP sintase."],
       "synthase": ["ATP sintase", "Acopla o retorno de prótons à síntese de ATP a partir de ADP e Pi."],
       "oxygen": ["O₂", "Aceptor final de elétrons na cadeia; participa da formação de água."],
       "membrane": ["Membrana interna", "Separa a matriz do espaço intermembranar e abriga os complexos."]})
deck("oxidative", [
    ("Onde fica a cadeia respiratória mitocondrial?", "Na membrana mitocondrial interna."),
    ("Qual o papel de NADH e FADH₂?", "Fornecer elétrons que podem alimentar a cadeia respiratória."),
    ("Qual complexo não bombeia prótons?", "Complexo II. I, III e IV contribuem para o bombeamento."),
    ("Qual o aceptor final de elétrons?", "Oxigênio, que participa da formação de água."),
    ("Como a ATP sintase é impulsionada?", "Pelo retorno de H⁺ à matriz a favor do gradiente eletroquímico."),
    ("Toda produção de ATP exige diretamente O₂?", "Não. A glicólise produz ATP sem consumir O₂ diretamente; a cadeia respiratória usa O₂ no final.")])
quiz("oxidative", "O aceptor final de elétrons na cadeia mitocondrial é:", [
    ("O₂", "Recebe elétrons no fim da cadeia e participa da formação de água."),
    ("Glicogênio", "É reserva de carboidrato, não o aceptor final dessa cadeia."),
    ("Actina", "Actina participa do filamento fino, não exerce esse papel."), ("ATP sintase", "Acopla fluxo de prótons à síntese de ATP; não é o aceptor final.")], ["chain"])
quiz("oxidative", "O que atravessa a ATP sintase no mecanismo estudado?", [
    ("Prótons H⁺ retornando à matriz", "O fluxo é acoplado à formação de ATP."),
    ("Cromossomos inteiros", "Não atravessam a ATP sintase."), ("Filamentos de actina", "Não são transportados pela ATP sintase."),
    ("Glicogênio inteiro", "Glicogênio não passa por esse complexo.")], ["chain"])
quiz("oxidative", "Qual complexo respiratório NÃO bombeia prótons?", [
    ("Complexo II", "Transfere elétrons, mas não realiza o bombeamento de H⁺ mostrado nos outros três."),
    ("Complexo I", "Complexo I contribui para o bombeamento."), ("Complexo III", "Complexo III contribui para o bombeamento."),
    ("Complexo IV", "Complexo IV contribui para o bombeamento e reduz O₂.")], ["chain"])
quiz("oxidative", "A energia diretamente usada pela ATP sintase vem de:", [
    ("Gradiente eletroquímico de H⁺", "A energia do gradiente é acoplada à síntese de ATP."),
    ("Encurtamento obrigatório do DNA", "Não descreve o mecanismo da ATP sintase."),
    ("Quebra de actina em cada volta", "A energia não vem da destruição de actina."),
    ("O₂ convertido em glicogênio", "Não existe essa conversão no mecanismo estudado.")], ["chain", "atp"])

topic("beta", "Beta-oxidação", "Metabolismo energético", "Uma cadeia perde dois carbonos por ciclo",
      "Escolha um ácido graxo saturado com número par de carbonos e acompanhe ciclos de remoção de unidades de dois carbonos. A última clivagem gera dois acetil-CoA.",
      ["A lipólise libera ácidos graxos do triacilglicerol; beta-oxidação degrada a cadeia ativada. São processos diferentes.",
       "No modelo mitocondrial de cadeia par saturada: n carbonos geram n/2 acetil-CoA e passam por n/2−1 ciclos, formando NADH e FADH₂.",
       "Ativação e transporte antecedem a via; ácidos graxos longos usam a lançadeira da carnitina. Existem também vias peroxissomais e particularidades de cadeias ímpares ou insaturadas."],
      "Gorduras participam do metabolismo energético. Sua contribuição depende de disponibilidade de substratos, intensidade e contexto; não desaparece por um limite fixo de tempo de exercício.",
      "No C16 saturado do exemplo: 7 ciclos e 8 acetil-CoA. Isso não equivale a 8 ATP; o acetil-CoA ainda segue outras vias.",
      ["Acompanhe as clivagens"], ["fatmet", "lipids", "krebs", "chain"],
      {"chain": ["Acila graxa", "As esferas representam carbonos da cadeia ativada. CoA e hidrogênios não são desenhados em detalhe."],
       "acetyl": ["Acetil-CoA", "Cada grupo acetil tem dois carbonos. A etapa final divide um grupo de quatro em dois acetil-CoA."],
       "carrier": ["NADH / FADH₂", "O balanço do modelo forma um de cada por ciclo de beta-oxidação."]})
deck("beta", [
    ("Lipólise e beta-oxidação são iguais?", "Não. Lipólise libera ácidos graxos de triacilgliceróis; beta-oxidação degrada cadeias ativadas."),
    ("Quantos carbonos são removidos por clivagem típica?", "Dois, na forma de grupo acetil em acetil-CoA."),
    ("Uma cadeia saturada par de 16 carbonos gera quantos acetil-CoA?", "Oito."),
    ("Por que C16 passa por sete ciclos e não oito?", "A última clivagem de quatro carbonos gera dois acetil-CoA; ciclos=n/2−1."),
    ("Quais carreadores são formados por ciclo no modelo?", "Um NADH e um FADH₂, além do produto acetil-CoA."),
    ("Ácidos graxos longos entram livremente na matriz?", "Após ativação, a lançadeira da carnitina participa do transporte das acilas longas; o desenho omite detalhes.")])
quiz("beta", "No exemplo saturado par C16, quantos acetil-CoA e ciclos são esperados?", [
    ("8 acetil-CoA e 7 ciclos", "Acetil-CoA=n/2; ciclos=n/2−1. A última clivagem gera dois acetil-CoA."),
    ("7 acetil-CoA e 8 ciclos", "Os valores foram invertidos."), ("16 acetil-CoA e 16 ciclos", "Cada grupo acetil tem dois carbonos, não um."),
    ("2 piruvatos e 2 ATP líquidos", "Esse é um balanço da glicólise, não da beta-oxidação.")], ["fatmet", "glycolysis"])
quiz("beta", "Qual é a diferença entre lipólise e beta-oxidação?", [
    ("Lipólise libera ácidos graxos; beta-oxidação degrada cadeias ativadas", "São etapas distintas do aproveitamento dos lipídeos."),
    ("Ambas sintetizam apenas glicogênio", "Glicogênese é outra via."),
    ("Beta-oxidação é a formação de uma ligação peptídica", "Formação de proteínas não define beta-oxidação."),
    ("Lipólise duplica DNA", "Duplicação do DNA é replicação.")], ["fatmet"])
quiz("beta", "O produto de dois carbonos que conecta a beta-oxidação a Krebs é:", [
    ("Acetil-CoA", "O grupo acetil pode entrar no ciclo de Krebs."),
    ("Glicose", "Glicose tem seis carbonos e não é o produto pedido."),
    ("Piruvato", "Piruvato tem três carbonos e não é a unidade liberada na clivagem típica."),
    ("Troponina", "Troponina é uma proteína reguladora muscular.")], ["fatmet", "krebs"])
quiz("beta", "Por que a fórmula n/2−1 precisa ser usada com as hipóteses do simulador?", [
    ("O exemplo é uma cadeia saturada com número par de carbonos", "Cadeias ímpares e insaturadas apresentam particularidades que não estão nesse balanço."),
    ("Porque todo lipídeo tem exatamente 16 carbonos", "Há ácidos graxos de diferentes comprimentos."),
    ("Porque cada acetil-CoA é diretamente um ATP", "Acetil-CoA e ATP são moléculas distintas."),
    ("Porque a via só existe fora das células", "A via ocorre em compartimentos celulares.")], ["fatmet"])

topic("anabolism", "Catabolismo e anabolismo", "Metabolismo energético", "Construir reservas e proteínas",
      "Compare a montagem de uma reserva de glicogênio e o crescimento de uma cadeia polipeptídica. Construção e degradação usam rotas reguladas, não uma simples inversão de todas as etapas.",
      ["Catabolismo degrada moléculas e pode conservar energia em ATP e carreadores. Anabolismo sintetiza moléculas e requer energia e substratos.",
       "Glicogênese usa glicose ativada e enzimas para alongar e ramificar a reserva; não é sinônimo de glicólise.",
       "Síntese proteica usa RNA mensageiro, ribossomos, RNAs transportadores e aminoácidos, com gasto energético. Aminoácidos não são adicionados aleatoriamente."],
      "Renovação de proteínas e reposição de reservas ajudam a compreender adaptação e recuperação. O modelo não calcula recuperação nem prescreve alimentação ou carga de treino.",
      "Quebrar e construir são processos diferentes. Para proteínas, sequência e dobramento importam além da quantidade de aminoácidos.",
      ["Unidades disponíveis", "Construção", "Produto organizado"], ["metabolism", "carbmet", "proteinmet", "translation"],
      {"unit": ["Unidade disponível", "Representa glicose ativada ou aminoácido, conforme a via selecionada."],
       "product": ["Produto em construção", "Reserva ramificada de glicogênio ou cadeia polipeptídica; os símbolos representam unidades completas."],
       "ribosome": ["Ribossomo", "Organiza a tradução do RNA mensageiro em sequência de aminoácidos."],
       "energy": ["Gasto energético", "A síntese exige energia. O esquema não apresenta um balanço quantitativo completo."]})
deck("anabolism", [
    ("Qual a distinção geral entre catabolismo e anabolismo?", "Catabolismo degrada; anabolismo sintetiza, com necessidade de energia e materiais."),
    ("Glicogênese é uma via catabólica?", "Não. Constrói uma reserva e é anabólica."),
    ("O que orienta a sequência na síntese proteica?", "A sequência do RNA mensageiro lida pelo ribossomo, com participação de RNAs transportadores."),
    ("Síntese proteica é gratuita energeticamente?", "Não. Ativação e incorporação de aminoácidos requerem energia."),
    ("Anabolismo é apenas catabolismo inteiramente ao contrário?", "Não. As vias têm enzimas, etapas e regulação próprias."),
    ("O que pode participar da recuperação após esforço?", "Reposição de reservas e renovação de componentes, incluindo proteínas, dependem de processos regulados e do contexto da pessoa.")])
quiz("anabolism", "Qual exemplo é anabólico?", [
    ("Síntese de glicogênio", "Constrói uma molécula de reserva a partir de unidades menores."),
    ("Beta-oxidação de ácidos graxos", "É uma via de degradação."), ("Glicogenólise", "Degrada glicogênio."),
    ("Proteólise", "Degrada proteínas.")], ["metabolism", "carbmet", "fatmet", "proteinmet"])
quiz("anabolism", "O que orienta a sequência de aminoácidos na tradução?", [
    ("RNA mensageiro lido pelo ribossomo", "Os códons orientam a incorporação com participação de RNAs transportadores."),
    ("Escolha completamente aleatória do músculo", "A sequência tem informação codificada."),
    ("A ordem dos íons na bomba de sódio", "Transporte de íons não determina a sequência proteica."),
    ("O número de moléculas de água sozinho", "Não codifica a ordem dos resíduos.")], ["translation"])
quiz("anabolism", "Por que o anabolismo exige energia?", [
    ("A construção usa reações acopladas e substratos ativados", "Energia e materiais são necessários à síntese."),
    ("Toda construção libera ATP sem nenhum gasto", "Síntese não é energeticamente gratuita."),
    ("Porque precisa destruir todos os ribossomos", "Ribossomos participam da síntese e não são destruídos a cada molécula."),
    ("Porque glicogênio é um íon", "Glicogênio é um polímero de glicose.")], ["metabolism", "translation", "carbmet"])
quiz("anabolism", "Qual afirmação sobre construção e degradação é correta?", [
    ("Vias anabólicas e catabólicas têm etapas e regulação próprias", "Nem toda reação de degradação é simplesmente invertida para construir."),
    ("São nomes do mesmo processo sem diferença", "As funções gerais e os fluxos são diferentes."),
    ("Síntese proteica não utiliza aminoácidos", "Aminoácidos são incorporados à cadeia."),
    ("Glicogênese e glicogenólise sempre são a mesma enzima funcionando ao contrário", "As vias usam mecanismos e enzimas diferentes.")], ["metabolism", "carbmet", "translation"])

topic("water", "Água e eletrólitos", "Fluidos e equilíbrio", "Osmose, Na⁺, K⁺ e Ca²⁺",
      "Escolha o transporte e avance pelas etapas. Diferencie o movimento de água, a manutenção de gradientes e o papel de cálcio na ativação muscular.",
      ["Osmose é movimento de água através de uma barreira seletiva. No exemplo com soluto não penetrante, o fluxo tende ao lado com maior concentração de partículas.",
       "Na⁺ predomina no meio extracelular; K⁺, no intracelular. Na⁺/K⁺-ATPase transporta 3 Na⁺ para fora e 2 K⁺ para dentro por ATP hidrolisado.",
       "Entrada de Na⁺ por canais participa da despolarização. No músculo esquelético, Ca²⁺ liberado do retículo atua na troponina; a bomba de Na⁺/K⁺ não executa sozinha cada fase do potencial."],
      "Gradientes e transporte sustentam excitabilidade e contração. O desenho não identifica distúrbios eletrolíticos nem fornece reposição de fluidos.",
      "Osmose move água; bombas e canais movem íons de maneiras diferentes. Transporte ativo e passivo não são equivalentes.",
      ["Estado inicial", "Transporte", "Resultado do processo"], ["water", "passive", "active", "fluids", "ions", "potential", "muscle"],
      {"water": ["Água", "Representada por moléculas simplificadas, com oxigênio e dois hidrogênios."],
       "solute": ["Partículas de soluto", "No exemplo de osmose, não atravessam a barreira."],
       "sodium": ["Na⁺", "A bomba transporta três para fora por ciclo; canais permitem fluxos diferentes conforme o gradiente."],
       "potassium": ["K⁺", "A bomba transporta dois para dentro por ciclo."],
       "calcium": ["Ca²⁺", "Liberado do retículo para o sarcoplasma na cena muscular, ambos dentro da célula."],
       "membrane": ["Barreira seletiva", "A permeabilidade depende de lipídeos, proteínas e da substância transportada."],
       "pump": ["Bomba ou canal", "O rótulo da cena diferencia transporte ativo com ATP de fluxo por canal."]})
deck("water", [
    ("O que se move na osmose?", "Água. O fluxo depende do gradiente osmótico e da permeabilidade da barreira."),
    ("Onde predominam Na⁺ e K⁺?", "Na⁺ no meio extracelular; K⁺ no intracelular, na organização típica estudada."),
    ("Qual é a proporção da Na⁺/K⁺-ATPase?", "3 Na⁺ para fora e 2 K⁺ para dentro por ATP hidrolisado."),
    ("Um canal de Na⁺ e a Na⁺/K⁺-ATPase fazem a mesma coisa?", "Não. O canal permite fluxo a favor do gradiente; a bomba usa energia para manter gradientes."),
    ("Na ativação do músculo esquelético, de onde vem o Ca²⁺ do modelo?", "Do retículo sarcoplasmático para o sarcoplasma; liga-se à troponina."),
    ("A bomba de Na⁺/K⁺ sozinha gera a fase rápida do potencial de ação?", "Não. A abertura e o fechamento de canais são fundamentais; a bomba mantém os gradientes ao longo do tempo.")])
quiz("water", "Por ciclo, a Na⁺/K⁺-ATPase do modelo transporta:", [
    ("3 Na⁺ para fora e 2 K⁺ para dentro", "A bomba utiliza ATP e mantém gradientes."),
    ("2 Na⁺ para fora e 3 K⁺ para dentro", "A proporção característica foi invertida."),
    ("3 Na⁺ para dentro e 2 K⁺ para fora", "Os sentidos foram invertidos."),
    ("Somente água, sem gasto de energia", "Isso não descreve a bomba iônica.")], ["active", "ions"])
quiz("water", "No exemplo com soluto não penetrante mais concentrado de um lado, a osmose tende a mover:", [
    ("Água para esse lado", "A água tende ao lado com maior concentração de partículas efetivas no exemplo."),
    ("Apenas o soluto através da barreira", "O exemplo impede sua passagem e estuda o fluxo de água."),
    ("Na⁺ obrigatoriamente contra qualquer gradiente", "Osmose não é a bomba de Na⁺."),
    ("Toda a actina para fora da célula", "Não é o processo descrito.")], ["passive"])
quiz("water", "A entrada rápida de Na⁺ por canais pode contribuir para:", [
    ("Despolarização da membrana", "A entrada de carga positiva modifica o potencial."),
    ("Síntese direta de glicogênio", "O fluxo não é a via de síntese da reserva."),
    ("Transformação de Na⁺ em K⁺", "Um íon não é convertido no outro nesse processo."),
    ("Beta-oxidação no espaço extracelular", "Não é o papel do canal descrito.")], ["potential", "active"])
quiz("water", "Na ativação do músculo esquelético estudado, Ca²⁺ sai principalmente do:", [
    ("Retículo sarcoplasmático para o sarcoplasma", "A liberação intracelular permite sua ligação à troponina."),
    ("Glicogênio transformado em cálcio", "Glicogênio não vira um elemento químico."),
    ("Complexo de cromossomos", "Não é o reservatório descrito de cálcio."),
    ("Filamento de actina destruído a cada ciclo", "Actina não precisa ser destruída para liberar esse cálcio.")], ["muscle"])

topic("acidbase", "Equilíbrio ácido-base", "Fluidos e equilíbrio", "pH, tampões, pulmões e rins",
      "Observe o equilíbrio do sistema bicarbonato e mova o controle de pH. Os símbolos ilustram o mecanismo; a quantidade de esferas não mede concentrações reais.",
      ["pH é uma escala logarítmica: diminuir uma unidade corresponde a aumentar dez vezes a concentração de H⁺.",
       "CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Tampões atenuam variações; não mantêm o pH imutável nem substituem a regulação do organismo.",
       "Pulmões regulam a eliminação de CO₂; rins participam da excreção de ácidos e do manejo de bicarbonato. O pH arterial típico fica aproximadamente entre 7,35 e 7,45."],
      "Ventilação e metabolismo relacionam-se ao equilíbrio ácido-base. O estudo não substitui interpretação clínica de gasometria; distúrbios podem ser mistos e compensados.",
      "pH baixo indica acidemia; alto, alcalemia. Acidose e alcalose descrevem processos, que nem sempre deixam o pH fora da faixa por haver compensação ou mistura.",
      ["Sistema bicarbonato"], ["water", "acidbase", "ions"],
      {"co2": ["CO₂", "Relaciona ventilação ao sistema tampão. Elevar CO₂, mantidas outras condições, tende a favorecer H⁺."],
       "bicarbonate": ["HCO₃⁻", "Bicarbonato participa do tamponamento. O controle também depende de pulmões e rins."],
       "hydrogen": ["H⁺", "Sua concentração relaciona-se inversamente ao pH pela escala logarítmica."],
       "water": ["H₂O", "Participa do equilíbrio apresentado; o desenho não é uma simulação cinética completa."]})
deck("acidbase", [
    ("pH é uma escala linear?", "Não. É logarítmica: uma unidade corresponde a fator dez em concentração de H⁺."),
    ("Ao diminuir o pH de 7,4 para 7,1, o H⁺ muda como?", "Aumenta aproximadamente duas vezes: 10^0,3≈2."),
    ("Qual o papel de um tampão?", "Atenuar variações de pH ao participar de equilíbrios de captação e liberação de H⁺."),
    ("Como a ventilação se liga ao sistema bicarbonato?", "Ela modifica a eliminação de CO₂, componente do equilíbrio CO₂/HCO₃⁻."),
    ("Qual é o papel geral dos rins no equilíbrio ácido-base?", "Participar da excreção de ácidos e do manejo de bicarbonato."),
    ("Acidemia e acidose são sinônimos perfeitos?", "Não. Acidemia descreve pH sanguíneo baixo; acidose é um processo, que pode coexistir com compensação ou outros processos.")])
quiz("acidbase", "Se o pH diminui uma unidade, a concentração de H⁺:", [
    ("Aumenta dez vezes", "pH é logarítmico e varia inversamente a H⁺."),
    ("Aumenta apenas uma unidade linear", "A escala não é linear."),
    ("Diminui dez vezes", "Esse sentido corresponde a aumento do pH."),
    ("Não muda", "A concentração de H⁺ define o pH.")], ["water", "acidbase"])
quiz("acidbase", "Qual afirmação sobre tampões é correta?", [
    ("Atenuam variações de pH", "Não eliminam todas as mudanças nem substituem a regulação fisiológica."),
    ("Impedem qualquer variação para sempre", "Sua capacidade é limitada e depende do sistema."),
    ("Sempre retiram todo CO₂ do corpo", "Ventilação participa da eliminação de CO₂."),
    ("São necessariamente filamentos de actina", "Tampões são sistemas químicos; actina não define o sistema mostrado.")], ["acidbase"])
quiz("acidbase", "Qual relação de órgãos e funções está correta?", [
    ("Pulmões eliminam CO₂; rins manejam ácidos e bicarbonato", "Os mecanismos se complementam no equilíbrio ácido-base."),
    ("Pulmões fabricam todos os cromossomos", "Não é a função relacionada ao equilíbrio ácido-base."),
    ("Rins apenas transportam actina", "Rins participam da excreção e do manejo ácido-base."),
    ("Nenhum órgão influencia o pH", "Ventilação e função renal são fundamentais.")], ["acidbase"])
quiz("acidbase", "Qual distinção é correta?", [
    ("Acidemia é pH baixo; acidose é um processo acidificante", "Compensação e processos mistos podem modificar o pH observado."),
    ("Toda acidose sempre implica pH baixo sem exceção", "Outros processos e compensações podem influenciar o valor final."),
    ("Alcalemia sempre significa pH baixo", "Alcalemia descreve pH acima da faixa habitual."),
    ("Acidemia é uma ligação peptídica", "São conceitos de níveis diferentes.")], ["acidbase"])

topic("enzymes", "Enzimas e cinética", "Catálise e regulação", "Substrato, saturação, pH e temperatura",
      "Explore enzima, substrato e produtos. Mova o pH para ver a ocupação por H⁺ no sítio ativo e a atividade de uma enzima hipotética. Ajuste também substrato e temperatura; o gráfico mostra uma curva de Michaelis–Menten.",
      ["Enzimas diminuem a energia de ativação e aceleram reações; não alteram, por si, o ΔG nem a posição final do equilíbrio.",
       "No modelo de Michaelis–Menten: v=Vmax·[S]/(Km+[S]). Em [S]=Km, v=Vmax/2. Mais substrato aproxima a velocidade do limite, sem crescimento indefinido.",
       "pH pode mudar cargas e interação no sítio ativo; temperatura influencia velocidade e estabilidade. Ótimos e limites dependem da enzima. Nem todas seguem cinética de Michaelis–Menten."],
      "Esses princípios ajudam a entender tecidos e metabolismo. A atividade simulada não permite escolher temperatura de uma terapia: transferência de calor e segurança do tecido exigem outra avaliação.",
      "Frio pode reduzir velocidade sem desnaturar; calor excessivo pode alterar a estrutura. Km não é uma constante universal de todas as enzimas.",
      ["Substrato se aproxima", "Complexo enzima–substrato", "Produtos liberados"], ["enzymes", "proteins", "metabolism"],
      {"enzyme": ["Enzima hipotética", "A forma dobrada ilustra organização; não corresponde a uma enzima humana específica."],
       "active": ["Sítio ativo", "Região que interage com o substrato e participa da catálise; sua organização pode mudar."],
       "substrate": ["Substrato", "Reagente do exemplo. Sua concentração entra na equação da velocidade inicial."],
       "product": ["Produtos", "São liberados; a enzima pode participar de novos ciclos."]})
deck("enzymes", [
    ("O que uma enzima reduz numa reação?", "A energia de ativação. Não muda por si só o ΔG ou a posição de equilíbrio."),
    ("O que ocorre quando [S]=Km no modelo de Michaelis–Menten?", "A velocidade inicial é metade de Vmax."),
    ("A velocidade cresce sem limite com mais substrato?", "Não. No modelo, tende a Vmax por saturação."),
    ("Toda enzima tem o mesmo pH ótimo?", "Não. O ótimo depende da enzima e do contexto."),
    ("Reduzir a temperatura sempre desnatura a enzima?", "Não. Pode diminuir a velocidade sem destruir o dobramento."),
    ("Uma curva de enzima define a temperatura segura de terapia?", "Não. Uma enzima hipotética não representa a resposta térmica completa de um tecido.")])
quiz("enzymes", "Uma enzima acelera a reação principalmente por:", [
    ("Diminuir a energia de ativação", "A catálise facilita atingir o estado de transição."),
    ("Mudar obrigatoriamente a posição de equilíbrio", "A enzima não muda por si a posição do equilíbrio."),
    ("Aumentar sempre o ΔG", "ΔG não é alterado desse modo pela catálise."),
    ("Ser destruída a cada molécula de produto", "A enzima pode participar de novos ciclos.")], ["enzymes"])
quiz("enzymes", "No modelo de Michaelis–Menten, quando [S]=Km, v é:", [
    ("Vmax/2", "Substituir [S] por Km resulta em Vmax·Km/(2Km)."),
    ("Vmax", "Isso é um limite de saturação, não o valor em [S]=Km."),
    ("Zero", "Com substrato positivo e enzima funcional, a equação não fornece zero."),
    ("Duas vezes Vmax", "A velocidade do modelo não ultrapassa Vmax.")], ["enzymes"])
quiz("enzymes", "Ao aumentar muito [S] com a mesma enzima no modelo, a velocidade:", [
    ("Aproxima-se de Vmax", "A saturação dos sítios limita o aumento."),
    ("Cresce linearmente sem limite", "Michaelis–Menten prevê uma curva de saturação."),
    ("Necessariamente vira negativa", "A equação com valores positivos não produz velocidade negativa."),
    ("Transforma o substrato em uma enzima nova", "A reação estudada gera produtos, não multiplica enzimas por esse mecanismo.")], ["enzymes"])
quiz("enzymes", "Qual afirmação sobre temperatura e pH é adequada?", [
    ("Seus efeitos e ótimos variam conforme a enzima", "Alterações podem afetar velocidade, cargas e estabilidade; não há ótimo universal."),
    ("Toda enzima funciona melhor a 70 °C e pH 7", "Não existe esse padrão universal."),
    ("Frio sempre rompe todas as ligações peptídicas", "Redução de velocidade não equivale a essa ruptura."),
    ("Uma curva isolada determina a temperatura segura de um tecido", "Resposta e segurança do tecido exigem informações adicionais.")], ["enzymes", "proteins"])

for t in topics:
    if t['id']=='glycolysis': t['sources'] += ['lactate','soreness']
    if t['id']=='enzymes': t['sources'].append('kinetics')
    if t['id']=='acidbase': t['sources'].append('bloodph')
for q in questions:
    if q['topic']=='enzymes' and ('Michaelis' in q['prompt'] or 'aumentar' in q['prompt']): q['sources'].append('kinetics')
    if q['topic']=='glycolysis' and 'lactato' in q['prompt']: q['sources'] += ['lactate','soreness']
data = dict(kind="biochemistry", version="4.5.1", title="Bioquímica", topics=topics, cards=cards, questions=questions,
            sources={id:dict(label=label,url=url) for id,(label,url) in sources.items()},
            note="Modelos 3D esquemáticos, sem escala molecular ou previsão clínica. Conteúdo autoral de estudo, com referências para consulta e sem revisão profissional independente.")
(root/"src/biochemistry.json").write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n")
print(f"Bioquímica: {len(topics)} temas, {len(cards)} flashcards e {len(questions)} questões explicadas.")
