"""Author-maintained genetics lessons and explained study bank (Portuguese)."""
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
sources = {
    "dna": ("DNA — MedlinePlus / NIH", "https://medlineplus.gov/genetics/understanding/basics/dna/"),
    "gene": ("Genes — MedlinePlus / NIH", "https://medlineplus.gov/genetics/understanding/basics/gene/"),
    "allele": ("Alelos — NHGRI / NIH", "https://www.genome.gov/genetics-glossary/Allele"),
    "genotype": ("Genótipo — NHGRI / NIH", "https://www.genome.gov/genetics-glossary/genotype"),
    "phenotype": ("Fenótipo — NHGRI / NIH", "https://www.genome.gov/genetics-glossary/Phenotype"),
    "genome": ("Genoma — NHGRI / NIH", "https://www.genome.gov/genetics-glossary/genomics"),
    "chromosome": ("Cromossomos — MedlinePlus / NIH", "https://medlineplus.gov/genetics/understanding/basics/chromosome/"),
    "nucleosome": ("Nucleossomo — NHGRI / NIH", "https://www.genome.gov/genetics-glossary/Nucleosome"),
    "replication": ("Replicação — NHGRI / NIH", "https://www.genome.gov/genetics-glossary/DNA-Replication"),
    "semiconservative": ("Replicação semiconservativa — OpenStax Biology 2e", "https://openstax.org/books/biology-2e/pages/14-3-basics-of-dna-replication"),
    "expression": ("Produção de proteínas — MedlinePlus / NIH", "https://medlineplus.gov/genetics/understanding/howgeneswork/makingprotein/"),
    "transcription": ("Transcrição — NHGRI / NIH", "https://www.genome.gov/genetics-glossary/Transcription"),
    "translation": ("Tradução — NHGRI / NIH", "https://www.genome.gov/genetics-glossary/Translation"),
    "code": ("Código genético padrão — NCBI / NIH", "https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi#SG1"),
    "variants": ("Tipos de variantes — MedlinePlus / NIH", "https://medlineplus.gov/genetics/understanding/mutationsanddisorders/possiblemutations/"),
    "structural": ("Alterações estruturais — MedlinePlus / NIH", "https://medlineplus.gov/genetics/understanding/mutationsanddisorders/structuralchanges/"),
    "down": ("Síndrome de Down — MedlinePlus / NIH", "https://medlineplus.gov/genetics/condition/down-syndrome/"),
    "edwards": ("Trissomia 18 — MedlinePlus / NIH", "https://medlineplus.gov/genetics/condition/trisomy-18/"),
    "patau": ("Trissomia 13 — MedlinePlus / NIH", "https://medlineplus.gov/genetics/condition/trisomy-13/"),
    "inheritance": ("Padrões de herança — MedlinePlus / NIH", "https://medlineplus.gov/genetics/understanding/inheritance/inheritancepatterns/"),
    "risk": ("Probabilidades de herança — MedlinePlus / NIH", "https://medlineplus.gov/genetics/understanding/inheritance/riskassessment/"),
    "dominant": ("Herança dominante — NHGRI / NIH", "https://www.genome.gov/genetics-glossary/Autosomal-Dominant-Disorder"),
    "recessive": ("Herança recessiva — NHGRI / NIH", "https://www.genome.gov/genetics-glossary/Autosomal-Recessive-Disorder"),
    "penetrance": ("Penetrância e expressividade — MedlinePlus / NIH", "https://medlineplus.gov/genetics/understanding/inheritance/penetranceexpressivity/"),
    "dmd": ("Duchenne e Becker — MedlinePlus / NIH", "https://medlineplus.gov/genetics/condition/duchenne-and-becker-muscular-dystrophy/"),
    "dystrophin": ("Gene DMD e distrofina — MedlinePlus / NIH", "https://medlineplus.gov/genetics/gene/dmd/"),
}
topics = []
cards = []
questions = []

def topic(id, title, group, subtitle, intro, points, clinic, exam, steps, source_ids, components):
    topics.append(dict(id=id, title=title, group=group, subtitle=subtitle, intro=intro, points=points,
                       clinic=clinic, exam=exam, steps=steps, sources=source_ids, components=components))

def deck(id, pairs):
    for i, (prompt, answer) in enumerate(pairs, 1):
        cards.append(dict(id=f"{id}-card-{i}", topic=id, prompt=prompt, answer=answer))

def quiz(id, prompt, choices, source_ids):
    # First authored choice is correct. The UI shuffles all four on presentation.
    questions.append(dict(id=f"{id}-quiz-{sum(q['topic'] == id for q in questions)+1}", topic=id,
                          prompt=prompt, choices=[dict(text=text, explanation=why, correct=i == 0)
                                                  for i, (text, why) in enumerate(choices)], sources=source_ids))

topic("dna", "DNA e genes", "Bases da genética", "Da informação à hereditariedade",
      "A genética estuda a hereditariedade e a variação. Explore a dupla hélice e selecione um par de bases: a sequência do DNA armazena informação, e a complementaridade permite copiá-la.",
      ["DNA: duas fitas antiparalelas, com esqueleto de açúcar e fosfato. A pareia com T; G, com C.",
       "Gene: região de DNA que contribui para um produto funcional, como RNA ou proteína. Nem todo DNA é um gene e nem todo gene codifica proteína.",
       "Alelos são versões de uma sequência em um locus. Genótipo descreve a constituição genética; fenótipo resulta também do ambiente."],
      "Relacionar variantes, proteínas e manifestações ajuda a compreender condições que afetam o movimento. Uma característica clínica isolada não determina um diagnóstico genético.",
      "Diferencie DNA, gene, alelo, genótipo e fenótipo. Dominante não significa mais comum, melhor ou mais forte.",
      ["Dupla hélice", "Trecho de um gene"], ["dna", "gene", "allele", "genotype", "phenotype"],
      {"backbone": ["Esqueleto açúcar–fosfato", "Liga os nucleotídeos de cada fita. As duas fitas têm orientações opostas: 5′→3′ e 3′→5′."],
       "base": ["Par de bases", "Adenina (A) com timina (T); guanina (G) com citosina (C). As cores identificam as bases, não átomos."],
       "gene": ["Trecho destacado", "Representa uma região de DNA estudada como gene; é um recorte didático, sem sequência de um gene humano real."]})
deck("dna", [
    ("Com quais bases A e G pareiam no DNA?", "A pareia com T; G pareia com C. A sequência de uma fita permite inferir a complementar."),
    ("O que torna as fitas de DNA antiparalelas?", "Uma se orienta de 5′ para 3′ e a outra, de 3′ para 5′."),
    ("Qual é a diferença entre DNA e gene?", "DNA é a molécula. Gene é uma região de DNA associada à produção de um produto funcional."),
    ("O que é um alelo?", "Uma versão de uma sequência em determinado locus. Em um locus autossômico diploide, há uma cópia herdada de cada genitor."),
    ("Genótipo e fenótipo são a mesma coisa?", "Não. Genótipo descreve a constituição genética; fenótipo corresponde a características resultantes da genética e do ambiente."),
    ("Todo gene produz uma proteína?", "Não. Alguns genes geram RNAs funcionais que não são traduzidos em proteína.")])
quiz("dna", "Qual pareamento pertence à dupla hélice do DNA?", [
    ("A–T e G–C", "São os pares complementares do DNA."), ("A–G e T–C", "Mistura bases que não formam os pares complementares canônicos."),
    ("A–U e G–C", "Uracila (U) é usada no RNA, em lugar da timina do DNA."), ("A–C e G–T", "Esses não são os pares canônicos da dupla hélice.")], ["dna"])
quiz("dna", "Qual alternativa define melhor um gene?", [
    ("Região de DNA associada a um produto funcional", "O produto pode ser uma proteína ou um RNA funcional."),
    ("Todo o DNA de uma pessoa", "O conjunto de DNA corresponde ao genoma, não a um gene."),
    ("Uma versão de uma sequência em um locus", "Essa é a definição de alelo."), ("Uma característica observável", "Essa definição se refere ao fenótipo.")], ["gene", "genome", "allele", "phenotype"])
quiz("dna", "Duas fitas antiparalelas de DNA apresentam:", [
    ("Orientações opostas, 5′→3′ e 3′→5′", "Antiparalelo indica o sentido oposto das fitas."),
    ("Ambas orientadas de 5′→3′ no mesmo sentido", "Esse arranjo seria paralelo."), ("Uma fita de proteína e outra de DNA", "As duas fitas da hélice são de DNA."),
    ("Nenhuma complementaridade entre bases", "As bases complementares unem as duas fitas.")], ["dna"])
quiz("dna", "Por que uma variante genética não determina sozinha toda característica clínica?", [
    ("O fenótipo também depende do contexto e do ambiente", "Genótipo e fenótipo não têm sempre correspondência simples."),
    ("O DNA nunca influencia características", "O DNA contribui para muitas características; não é o único fator."),
    ("Genótipo é apenas a aparência física", "A constituição genética é genótipo; características observáveis são fenótipo."),
    ("Toda variante causa doença", "Existem variantes sem efeito patogênico.")], ["phenotype", "genotype", "variants"])

topic("chromatin", "DNA → cromossomo", "Genoma humano", "Organização e compactação",
      "Passe pelas etapas de organização. O DNA se associa a histonas, formando nucleossomos e cromatina. Durante a divisão, os cromossomos ficam mais condensados.",
      ["Genoma é o conjunto de DNA, incluindo regiões codificadoras e não codificadoras. Há DNA nuclear e mitocondrial.",
       "Um nucleossomo reúne DNA enrolado em um núcleo de histonas. A cromatina é uma organização dinâmica, não uma corda rígida em etapas fixas.",
       "O X mostrado é um cromossomo duplicado: duas cromátides-irmãs ligadas na região do centrômero. Não são dois cromossomos homólogos."],
      "O cariótipo examina cromossomos; testes de sequência examinam mudanças menores no DNA. São escalas diferentes de investigação.",
      "Conte cromossomos pelo centrômero. Após a replicação, uma célula diploide humana típica tem 46 cromossomos e 92 cromátides, antes de separá-las.",
      ["DNA", "Nucleossomos", "Cromossomo duplicado"], ["genome", "chromosome", "nucleosome"],
      {"histone": ["Histonas", "Proteínas em torno das quais o DNA se enrola para formar nucleossomos."],
       "chromatid": ["Cromátide-irmã", "Uma das duas cópias de DNA de um cromossomo duplicado. Homólogos e cromátides-irmãs são conceitos diferentes."],
       "centromere": ["Centrômero", "Região que delimita os braços p e q e organiza a ligação necessária à segregação cromossômica."],
       "dna": ["DNA na cromatina", "O modelo aproxima escalas diferentes para estudo. Não representa a proporção física entre DNA e cromossomo."]})
deck("chromatin", [
    ("O que compõe um nucleossomo?", "DNA enrolado em um núcleo de proteínas histonas."),
    ("O que é o genoma?", "O conjunto de DNA de um organismo, incluindo regiões codificadoras e não codificadoras."),
    ("O X de um cromossomo duplicado representa o quê?", "Duas cromátides-irmãs de um único cromossomo, ligadas na região do centrômero."),
    ("Quantos cromossomos há numa célula somática humana nucleada diploide típica?", "46 cromossomos, organizados em 23 pares. Gametas têm 23; há células e situações com outras contagens."),
    ("Qual é a diferença entre homólogos e cromátides-irmãs?", "Homólogos são os cromossomos de um par, de origens parentais diferentes; irmãs são cópias produzidas pela replicação."),
    ("O cariótipo detecta qualquer variante genética?", "Não. Avalia número e alterações estruturais visíveis de cromossomos; variantes pequenas podem exigir outros exames.")])
quiz("chromatin", "O núcleo de um nucleossomo é formado principalmente por:", [
    ("Histonas", "O DNA se enrola em um núcleo de histonas."), ("Aminoácidos livres no ribossomo", "São usados na tradução, não formam o núcleo do nucleossomo."),
    ("RNA mensageiro", "O RNA mensageiro leva informação para a tradução."), ("Distrofina", "Distrofina participa da estabilidade de fibras musculares.")], ["nucleosome", "expression", "dystrophin"])
quiz("chromatin", "O modelo de cromossomo em X após replicação representa:", [
    ("Um cromossomo com duas cromátides-irmãs", "As duas cromátides resultam da duplicação do DNA do mesmo cromossomo."),
    ("Dois cromossomos homólogos inteiros", "Homólogos formam um par; cada um pode ter suas próprias cromátides-irmãs."),
    ("Uma molécula de RNA", "O cromossomo contém DNA e proteínas."), ("Uma trissomia", "Trissomia é uma cópia extra de um cromossomo, não o formato X.")], ["chromosome", "down"])
quiz("chromatin", "Qual a contagem típica numa célula somática humana nucleada diploide antes da replicação?", [
    ("46 cromossomos em 23 pares", "Essa é a organização diploide típica."), ("23 cromossomos em 23 pares", "23 cromossomos é a contagem haploide dos gametas, sem 23 pares."),
    ("92 cromossomos em 46 pares", "92 pode ser a contagem de cromátides após replicação, antes de sua separação."),
    ("47 cromossomos obrigatoriamente", "47 é compatível com uma trissomia completa, não a contagem diploide típica.")], ["chromosome", "down"])
quiz("chromatin", "Por que cariótipo e sequenciamento respondem a perguntas diferentes?", [
    ("Observam o material genético em escalas diferentes", "Cariótipo avalia cromossomos; sequenciamento examina a ordem das bases."),
    ("Cariótipo lê todas as bases do DNA", "O cariótipo não lê a sequência de cada base."),
    ("Sequenciamento conta apenas cromossomos visíveis", "Sequenciamento lê bases; não é uma fotografia de cromossomos."),
    ("DNA não faz parte dos cromossomos", "DNA associado a proteínas compõe os cromossomos.")], ["chromosome", "genome"])

topic("replication", "Replicação do DNA", "Genoma humano", "Uma fita antiga + uma fita nova",
      "Avance do DNA original às duas moléculas resultantes. Cada fita parental serve de molde para uma nova fita complementar: por isso, a replicação é semiconservativa.",
      ["A replicação duplica o DNA antes da divisão celular; não produz proteína nem RNA mensageiro.",
       "A síntese de DNA ocorre no sentido 5′→3′. As fitas são copiadas com mecanismos de síntese contínua e descontínua.",
       "Cada dupla hélice resultante reúne uma fita parental e uma recém-sintetizada. O desenho omite enzimas e fragmentos de Okazaki."],
      "Erros que escapam da correção e do reparo podem originar variantes. Uma mudança somática não é necessariamente transmitida aos descendentes.",
      "Não confunda replicação (DNA→DNA), transcrição (DNA→RNA) e tradução (RNA→cadeia de aminoácidos).",
      ["Molécula original", "Separação das fitas", "Síntese complementar", "Duas moléculas"], ["replication", "semiconservative", "variants"],
      {"old": ["Fita parental", "É preservada e usada como molde. Cada molécula resultante recebe uma das fitas antigas."],
       "new": ["Fita recém-sintetizada", "É produzida por complementaridade ao molde, com síntese de DNA no sentido 5′→3′."]})
deck("replication", [
    ("O que significa replicação semiconservativa?", "Cada DNA resultante contém uma fita parental e uma nova fita complementar."),
    ("Qual é o produto da replicação?", "Duas moléculas de DNA a partir de uma, no modelo de uma rodada de replicação."),
    ("Em que sentido uma nova fita de DNA é sintetizada?", "5′→3′. As fitas-molde são lidas na orientação complementar."),
    ("Qual fita serve de molde?", "Cada uma das duas fitas parentais serve de molde para uma nova fita."),
    ("Replicação e transcrição são iguais?", "Não. Replicação copia DNA em DNA; transcrição produz RNA a partir de um molde de DNA."),
    ("Toda variante somática é herdada pelos filhos?", "Não. Alterações somáticas ficam nas linhagens de células do corpo; transmissão requer envolvimento da linhagem germinativa.")])
quiz("replication", "Ao final de uma rodada de replicação semiconservativa, cada dupla hélice possui:", [
    ("Uma fita parental e uma fita nova", "Cada fita antiga é conservada em uma das moléculas resultantes."),
    ("Duas fitas novas em uma molécula e duas antigas na outra", "Esse seria o modelo conservativo, não o semiconservativo."),
    ("Uma fita de DNA e uma de proteína", "Replicação sintetiza DNA, não proteína."), ("Somente fragmentos de RNA", "RNA pode participar como iniciador, mas não é o produto final descrito.")], ["semiconservative"])
quiz("replication", "Qual processo duplica o DNA antes da divisão celular?", [
    ("Replicação", "Produz cópias do DNA."), ("Tradução", "Produz uma cadeia de aminoácidos a partir de RNA."),
    ("Transcrição", "Produz RNA a partir de DNA."), ("Compactação", "Organiza o DNA, sem por si só duplicar sua sequência.")], ["replication", "transcription", "translation", "nucleosome"])
quiz("replication", "Uma nova fita de DNA é sintetizada no sentido:", [
    ("5′→3′", "Nucleotídeos são acrescentados à extremidade 3′ da fita em crescimento."), ("3′→5′", "Confunde o sentido de leitura do molde com o da síntese."),
    ("Do centrômero ao telômero, sempre", "A direção química da síntese é definida por 5′ e 3′, não por esses marcos."),
    ("Sem orientação química", "O esqueleto da fita tem orientação definida.")], ["semiconservative", "dna"])
quiz("replication", "O que permite inferir a sequência da nova fita a partir do molde?", [
    ("Complementaridade entre bases", "A–T e G–C orientam a cópia do DNA."), ("Escolha aleatória de bases", "Uma escolha aleatória não preservaria a informação do molde."),
    ("A sequência de aminoácidos do sarcolema", "O molde da replicação é DNA, não uma sequência de proteína."),
    ("O número de cromossomos sozinho", "A contagem não informa a ordem das bases.")], ["dna", "semiconservative"])

topic("expression", "DNA → RNA → proteína", "Genoma humano", "Transcrição, códons e tradução",
      "Acompanhe um fragmento didático de gene codificador. A transcrição forma RNA; depois, o ribossomo lê códons do RNA mensageiro e organiza a cadeia de aminoácidos.",
      ["Fita codificadora: 5′–ATG GAA CTG TAA–3′. Molde antiparalelo: 3′–TAC CTT GAC ATT–5′.",
       "RNA mensageiro: 5′–AUG GAA CUG UAA–3′. Tem U em vez de T; sua sequência corresponde à fita codificadora, nesse fragmento.",
       "No código padrão: AUG=Met, GAA=Glu, CUG=Leu, UAA=parada. Parada não é um aminoácido. O modelo omite processamento do RNA."],
      "Uma variante pode modificar a produção ou função de uma proteína e, assim, repercutir no tecido. Nem toda mudança altera um aminoácido.",
      "A RNA polimerase participa da transcrição; o ribossomo, da tradução. O RNA transportador entrega aminoácidos.",
      ["DNA do fragmento", "Transcrição", "RNA mensageiro", "Tradução"], ["expression", "transcription", "translation", "code"],
      {"dna": ["DNA do fragmento", "Sequência inventada para demonstrar o código genético; não é um gene humano completo."],
       "rna": ["RNA mensageiro", "Contém os códons AUG, GAA, CUG e UAA no sentido 5′→3′."],
       "polymerase": ["RNA polimerase", "Sintetiza RNA usando a fita-molde de DNA. A forma mostrada é esquemática."],
       "ribosome": ["Ribossomo", "Lê os códons do RNA mensageiro e participa da síntese da cadeia de aminoácidos."],
       "protein": ["Cadeia de aminoácidos", "Met–Glu–Leu. O códon UAA encerra a tradução e não adiciona aminoácido."]})
deck("expression", [
    ("Qual processo produz RNA a partir de DNA?", "Transcrição, realizada por RNA polimerase."),
    ("Qual processo usa o RNA mensageiro para formar uma cadeia de aminoácidos?", "Tradução, nos ribossomos, com participação de RNAs transportadores."),
    ("O que é um códon?", "Uma trinca de bases no RNA mensageiro que especifica um aminoácido ou um sinal de parada."),
    ("Qual base do RNA substitui a timina do DNA?", "Uracila, indicada por U."),
    ("O que significa UAA no código genético padrão?", "Um sinal de parada da tradução. Não codifica um aminoácido."),
    ("Como traduzir AUG GAA CUG UAA no código padrão?", "Metionina–glutamato–leucina, seguida de parada. No modelo, o fragmento começa em AUG.")])
quiz("expression", "A fita codificadora é 5′–ATG GAA CTG TAA–3′. Qual RNA mensageiro corresponde ao fragmento?", [
    ("5′–AUG GAA CUG UAA–3′", "Mantém a sequência da fita codificadora, com U em lugar de T."),
    ("5′–ATG GAA CTG TAA–3′", "Contém T; essa é a sequência do DNA, não do RNA."),
    ("3′–UAC CUU GAC AUU–5′", "Corresponde ao pareamento do molde, não ao RNA mensageiro pedido."),
    ("5′–AAA AAA AAA AAA–3′", "Essa sequência não corresponde ao fragmento codificador.")], ["transcription", "expression"])
quiz("expression", "No código padrão, a tradução de AUG GAA CUG UAA é:", [
    ("Met–Glu–Leu e parada", "AUG, GAA e CUG codificam os três aminoácidos; UAA sinaliza parada."),
    ("Met–Glu–Leu–UAA, quatro aminoácidos", "UAA é um códon de parada, não um aminoácido."),
    ("Glu–Met–Leu e parada", "A ordem dos aminoácidos segue a ordem dos códons, iniciando em AUG neste modelo."),
    ("Uma nova molécula de DNA", "Tradução produz cadeia de aminoácidos, não DNA.")], ["code", "translation"])
quiz("expression", "Qual estrutura lê o RNA mensageiro durante a tradução?", [
    ("Ribossomo", "É o complexo em que os códons são lidos para a síntese proteica."),
    ("Nucleossomo", "Organiza DNA em torno de histonas."), ("RNA polimerase", "Sintetiza RNA na transcrição."),
    ("Centrômero", "É uma região do cromossomo ligada à sua segregação.")], ["translation", "nucleosome", "transcription", "chromosome"])
quiz("expression", "Qual alternativa distingue transcrição de tradução?", [
    ("Transcrição produz RNA; tradução produz cadeia de aminoácidos", "Os produtos e as estruturas participantes são diferentes."),
    ("Ambas duplicam todo o DNA", "Duplicação de DNA é replicação."), ("Transcrição ocorre no ribossomo e tradução na RNA polimerase", "As estruturas foram invertidas."),
    ("Tradução produz RNA a partir de proteína", "O fluxo descrito da tradução é RNA mensageiro para cadeia de aminoácidos.")], ["expression", "replication"])

topic("mutations", "Mutações e variantes", "Alterações genéticas", "Uma base pode mudar a leitura",
      "Compare o fragmento original com alterações de sequência. Troque o tipo de variante e observe as bases, os códons e os aminoácidos calculados pelo código genético padrão.",
      ["Sinônima: o códon muda sem trocar o aminoácido. Missense: troca um aminoácido. Nonsense: introduz parada prematura.",
       "Inserções ou deleções numa região codificadora podem deslocar o quadro de leitura quando a quantidade de bases não é múltipla de três.",
       "Deleção, duplicação, inversão e translocação também podem alterar segmentos cromossômicos. O efeito depende do contexto; variante não é sinônimo de doença."],
      "O impacto funcional depende do gene, da posição e de evidências clínicas e laboratoriais. O simulador ensina mecanismos; não classifica variantes de pacientes.",
      "Uma substituição não desloca por si só o quadro. Uma deleção de três bases preserva o quadro, embora possa ter efeito funcional.",
      ["Compare as sequências"], ["variants", "structural", "code"],
      {"original": ["Sequência original", "Fragmento didático ATG GAA CTG TAA, com tradução Met–Glu–Leu e parada."],
       "variant": ["Sequência alterada", "A trinca destacada permite comparar o tipo de mudança. Consequências clínicas não são calculadas por este modelo."]})
deck("mutations", [
    ("O que é uma variante sinônima?", "Uma alteração de códon que preserva o aminoácido. Isso não garante ausência de outros efeitos, como sobre processamento do RNA."),
    ("Qual a diferença entre missense e nonsense?", "Missense troca um aminoácido; nonsense introduz um códon de parada prematuro."),
    ("Quando uma inserção ou deleção pode causar frameshift?", "Numa região codificadora, quando o número de bases acrescentadas ou removidas não é múltiplo de três."),
    ("Uma deleção de três bases obrigatoriamente causa frameshift?", "Não. Preserva o quadro de leitura, mas pode remover um aminoácido e afetar a proteína."),
    ("O que é uma translocação cromossômica?", "Um segmento de cromossomo se desloca para outro. Pode ser balanceada, sem ganho ou perda de material, ou desbalanceada."),
    ("Toda variante é patogênica?", "Não. Variantes podem ser benignas, patogênicas ou de significado incerto; a interpretação exige evidências.")])
quiz("mutations", "GAA passa a GAG e ambos codificam glutamato. Como se classifica essa substituição quanto ao aminoácido?", [
    ("Sinônima", "O códon muda, mas o aminoácido é mantido."), ("Nonsense", "Não foi criado um códon de parada."),
    ("Frameshift", "Nenhuma base foi inserida ou removida; o quadro permanece."), ("Trissomia", "Não há cromossomo extra; a mudança está na sequência.")], ["variants", "code"])
quiz("mutations", "No fragmento, GAA muda para TAA no DNA codificador, gerando UAA no RNA antes da parada original. Isso é:", [
    ("Uma variante nonsense", "UAA introduz uma parada prematura no código padrão."), ("Uma variante sinônima", "O glutamato deixou de ser codificado; surgiu parada."),
    ("Uma duplicação de cromossomo", "A mudança descrita é uma substituição de base."), ("Um aminoácido novo chamado UAA", "UAA é um códon, não um aminoácido.")], ["variants", "code"])
quiz("mutations", "Qual alteração necessariamente desloca o quadro neste fragmento codificador, a partir do ponto alterado?", [
    ("Inserção de uma base", "Uma base não é múltiplo de três; as trincas seguintes se reorganizam."),
    ("Substituição de uma base", "Não muda a quantidade de bases e não desloca o quadro por si só."),
    ("Deleção de três bases", "Remove uma trinca e preserva o quadro, embora possa alterar a função."),
    ("Troca de GAA por GAG", "É uma substituição sinônima neste exemplo.")], ["variants", "code"])
quiz("mutations", "Uma translocação é chamada balanceada quando:", [
    ("Não há ganho nem perda de material genético no rearranjo", "Balanceado descreve a quantidade de material, não garante ausência de consequências."),
    ("Sempre acrescenta um cromossomo inteiro", "Um cromossomo extra caracteriza alteração numérica."),
    ("Sempre remove três bases", "Isso descreve uma deleção pequena, não define translocação balanceada."),
    ("Toda a sequência de DNA vira RNA", "Isso não define rearranjo cromossômico.")], ["structural"])

topic("karyotype", "Cariótipos e trissomias", "Alterações genéticas", "Down, Edwards e Patau",
      "O cariótipo organiza os cromossomos por pares. Compare um arranjo diploide típico com trissomias completas e selecione o grupo que recebeu uma cópia extra.",
      ["Arranjo típico: 22 pares autossômicos e um par de cromossomos sexuais. Os exemplos XX e XY não abrangem toda a diversidade cromossômica.",
       "Trissomia 21: síndrome de Down. Trissomia 18: síndrome de Edwards. Trissomia 13: síndrome de Patau.",
       "As vistas mostram trissomias completas, com 47 cromossomos. Há formas em mosaico e por rearranjos; a aparência esquemática não substitui um exame."],
      "Alterações do desenvolvimento e do tônus podem repercutir na função motora. Em Down, hipotonia é frequente; Edwards e Patau podem envolver múltiplos sistemas. A avaliação funcional é individual.",
      "Associe síndrome e cromossomo: Down 21, Edwards 18, Patau 13. Trissomia é alteração numérica; translocação é estrutural.",
      ["Observe e compare"], ["chromosome", "down", "edwards", "patau", "structural"],
      {"chromosome": ["Grupo cromossômico", "Cada peça representa um cromossomo duplicado. Tamanho, bandas e disposição são simplificados; os pares se referem a homólogos."],
       "extra": ["Cópia adicional", "A peça dourada assinala o cromossomo extra da trissomia completa escolhida."]})
deck("karyotype", [
    ("Qual trissomia está associada à síndrome de Down?", "Trissomia 21. Existem formas completas, em mosaico e por translocação."),
    ("Qual trissomia está associada à síndrome de Edwards?", "Trissomia 18."),
    ("Qual trissomia está associada à síndrome de Patau?", "Trissomia 13."),
    ("Qual a contagem numa trissomia completa autossômica do modelo?", "47 cromossomos: o arranjo diploide típico de 46 mais uma cópia adicional."),
    ("O que é mosaicismo cromossômico?", "Presença de linhagens de células com constituições cromossômicas diferentes numa mesma pessoa."),
    ("Qual manifestação de Down pode ser relevante à avaliação motora?", "Hipotonia e diferenças no desenvolvimento motor podem repercutir na função; a avaliação deve considerar a pessoa e suas necessidades.")])
quiz("karyotype", "Qual associação está correta?", [
    ("Down–21; Edwards–18; Patau–13", "Esses são os cromossomos associados às três trissomias estudadas."),
    ("Down–13; Edwards–21; Patau–18", "As três associações estão trocadas."), ("Down–18; Edwards–13; Patau–21", "As três associações estão trocadas."),
    ("Todas são trissomias do cromossomo X", "As síndromes estudadas envolvem autossomos 21, 18 e 13.")], ["down", "edwards", "patau"])
quiz("karyotype", "Uma célula com trissomia completa do cromossomo 21, a partir do arranjo típico diploide, tem:", [
    ("47 cromossomos, com três cópias do 21", "A cópia adicional eleva a contagem de 46 para 47."),
    ("46 cromossomos, obrigatoriamente sem material extra", "Não descreve a trissomia completa pedida; rearranjos são outro contexto."),
    ("23 cromossomos", "Essa é a contagem haploide típica de gametas."), ("92 cromossomos porque todo X conta como dois", "Cromátides-irmãs não são contadas como dois cromossomos antes da separação.")], ["down", "chromosome"])
quiz("karyotype", "Na síndrome de Down, qual achado pode contribuir para diferenças no desenvolvimento motor?", [
    ("Hipotonia", "Redução do tônus é frequente e pode influenciar aquisições motoras."),
    ("Ausência obrigatória de distrofina", "Isso remete ao mecanismo da Duchenne, não à definição de Down."),
    ("Trissomia 18", "Trissomia 18 está associada a Edwards, não a Down."),
    ("Substituição de todas as bases T por U no DNA", "O DNA não se transforma integralmente em RNA nesse mecanismo.")], ["down", "dmd", "edwards", "dna"])
quiz("karyotype", "O que distingue uma trissomia em mosaico da forma completa mostrada?", [
    ("O cromossomo extra aparece em apenas parte das linhagens celulares", "Mosaicismo envolve populações de células com constituições diferentes."),
    ("Toda célula tem obrigatoriamente a mesma cópia extra", "Isso descreve a forma completa, não o mosaico."),
    ("Existe apenas uma troca de aminoácido", "Uma variante missense não define mosaicismo cromossômico."),
    ("O DNA deixa de ter cromossomos", "Cromossomos continuam organizando o DNA.")], ["down", "edwards", "patau"])

topic("inheritance", "Padrões de herança", "Hereditariedade", "Dominante, recessiva e ligada ao X",
      "Escolha o padrão e os genótipos parentais. Cada célula do quadro combina um gameta de cada genitor e representa uma possibilidade, não uma sequência obrigatória de filhos.",
      ["Autossômica dominante: uma cópia do alelo associado pode bastar. O exemplo Aa×aa gera 50% Aa, sob as hipóteses do modelo.",
       "Autossômica recessiva: são necessárias duas cópias associadas. Aa×Aa gera 25% AA, 50% Aa e 25% aa.",
       "Ligada ao X recessiva: no exemplo XᴰXᵈ×XᴰY, 50% dos descendentes XY recebem Xᵈ; 50% dos XX são heterozigotos. O X paterno vai aos descendentes XX."],
      "Probabilidade de transmissão e manifestação clínica são diferentes. Penetrância, expressividade, novas variantes e características da condição podem modificar a interpretação de uma família.",
      "Cada gestação é independente. O quadro autossômico supõe um locus, segregação equiprovável e penetrância completa; não estima o risco de uma família real.",
      ["Combine os gametas"], ["inheritance", "risk", "dominant", "recessive", "penetrance"],
      {"gamete": ["Gameta", "Traz uma das alternativas do locus. Na combinação, um alelo ou cromossomo sexual vem de cada genitor."],
       "offspring": ["Possibilidade de descendente", "Uma célula do quadro tem 25% sob as hipóteses do modelo. Resultados iguais em duas células somam suas probabilidades."]})
deck("inheritance", [
    ("No modelo dominante Aa×aa, qual a chance de transmitir A?", "50% a cada gestação. A designa o alelo associado à condição dominante neste modelo."),
    ("No modelo recessivo Aa×Aa, qual a chance de aa?", "25% a cada gestação; 50% de Aa e 25% de AA."),
    ("No modelo recessivo, Aa significa o quê?", "Heterozigoto, portador de uma cópia do alelo associado. O modelo supõe ausência de manifestação em Aa."),
    ("Um pai transmite seu cromossomo X a um filho XY?", "Não no padrão XX/XY estudado: transmite o Y ao descendente XY e o X ao descendente XX."),
    ("XᴰXᵈ×XᴰY: qual a chance de XᵈY entre descendentes XY?", "50% entre os XY; 25% entre todas as possibilidades, supondo probabilidades iguais de XX e XY."),
    ("Depois de um filho afetado, o risco do quadro muda obrigatoriamente?", "Não. As probabilidades são independentes a cada gestação, sob as mesmas hipóteses parentais.")])
quiz("inheritance", "No exemplo autossômico recessivo Aa×Aa, qual a probabilidade de aa em cada gestação?", [
    ("25%", "Uma das quatro combinações equiprováveis é aa."), ("50%", "50% é a chance de Aa, não de aa, nesse cruzamento."),
    ("75%", "75% reúne AA e Aa, os genótipos não afetados no modelo."), ("100%", "AA e Aa também são possibilidades.")], ["risk", "recessive"])
quiz("inheritance", "No exemplo dominante Aa×aa, com penetrância completa, qual a chance de descendente Aa?", [
    ("50%", "O primeiro genitor fornece A ou a; o segundo fornece apenas a."),
    ("25%", "25% de aa é um resultado de Aa×Aa recessivo, não desse cruzamento."),
    ("0%", "O genitor Aa pode fornecer A."), ("100%", "O genitor Aa também pode fornecer a, produzindo aa.")], ["risk", "dominant"])
quiz("inheritance", "XᴰXᵈ×XᴰY: qual a chance de XᵈY ENTRE os descendentes XY?", [
    ("50%", "Entre os XY, metade recebe Xᴰ e metade recebe Xᵈ da mãe."),
    ("25%", "25% é a chance entre todas as possibilidades, incluindo XX; o enunciado restringe aos XY."),
    ("100%", "A mãe também pode transmitir Xᴰ."), ("0%, porque o pai não tem a variante", "O X do descendente XY vem da mãe; o pai fornece Y.")], ["risk", "inheritance"])
quiz("inheritance", "Um casal Aa×Aa já teve um descendente aa. No mesmo modelo recessivo, a próxima gestação tem:", [
    ("25% de chance de aa novamente", "Cada gestação é independente; os genótipos parentais continuam os mesmos."),
    ("0%, porque a chance já foi usada", "Probabilidade não é uma quota de resultados."),
    ("100%, porque o primeiro foi aa", "O resultado anterior não força o seguinte."),
    ("75%, para compensar o resultado anterior", "Não existe compensação obrigatória entre gestações.")], ["risk"])

topic("duchenne", "Duchenne e músculo", "Aplicação à Fisioterapia", "Do gene DMD à estabilidade da fibra",
      "Explore um recorte da fibra muscular. Compare a ligação preservada com a falta de distrofina funcional, relacionando a informação genética à resistência mecânica da célula.",
      ["Variantes no gene DMD, localizado no cromossomo X, podem comprometer a distrofina. Duchenne e Becker têm relação com o mesmo gene e diferenças de efeito funcional.",
       "A distrofina liga o citoesqueleto de actina a um complexo de proteínas da membrana, conectado à matriz extracelular. Não é a proteína que encurta o músculo.",
       "Sua ausência ou redução importante torna a fibra mais vulnerável ao dano. Fraqueza progressiva e comprometimento cardíaco e respiratório podem acompanhar a condição."],
      "A Fisioterapia acompanha função, mobilidade e aspectos respiratórios junto à equipe. Objetivos e condutas dependem da avaliação e do estágio; este modelo não prescreve exercícios.",
      "DMD é o gene; distrofina, a proteína. Herança é ligada ao X; pessoas heterozigotas também podem ter manifestações. Não confunda Duchenne com trissomia.",
      ["Ligação preservada", "Distrofina comprometida"], ["dmd", "dystrophin", "inheritance"],
      {"actin": ["Citoesqueleto de actina", "Estrutura intracelular ligada à distrofina. A cadeia mostra somente um recorte esquemático."],
       "dystrophin": ["Distrofina", "Proteína que ajuda a estabilizar a fibra, conectando actina a um complexo de proteínas no sarcolema."],
       "membrane": ["Sarcolema", "Membrana da fibra muscular. O complexo atravessa a membrana e participa da ligação à matriz."],
       "complex": ["Complexo de proteínas da membrana", "Intermedeia a ligação da distrofina à matriz extracelular; não é uma única proteína."],
       "matrix": ["Matriz extracelular", "Ambiente externo à fibra, conectado ao complexo da membrana. O desenho destaca a continuidade mecânica."]})
deck("duchenne", [
    ("Qual gene está relacionado à Duchenne e à Becker?", "DMD, no cromossomo X, que contém instruções para a distrofina."),
    ("Qual é a função da distrofina no modelo?", "Ajudar a estabilizar a fibra, conectando actina ao complexo de proteínas da membrana e, indiretamente, à matriz extracelular."),
    ("Por que a falta de distrofina funcional prejudica a fibra?", "A fibra fica mais vulnerável ao dano durante a atividade muscular, contribuindo para fraqueza progressiva."),
    ("Duchenne é causada por uma trissomia?", "Não. Está relacionada a variantes no gene DMD e à falta de distrofina funcional."),
    ("A Duchenne afeta apenas músculos dos membros?", "Não. Pode envolver musculatura respiratória e coração, além dos músculos esqueléticos."),
    ("Uma pessoa heterozigota para variante em DMD nunca apresenta manifestações?", "Pode apresentar manifestações, inclusive musculares ou cardíacas. A avaliação não deve presumir ausência de sintomas.")])
quiz("duchenne", "Qual relação está correta na Duchenne?", [
    ("Gene DMD → distrofina → estabilidade da fibra", "Variantes em DMD podem comprometer a distrofina e a proteção da fibra."),
    ("Trissomia 21 → ausência obrigatória de distrofina", "Trissomia 21 está associada a Down e não define o mecanismo da Duchenne."),
    ("RNA polimerase → duplicação do cromossomo 18", "RNA polimerase participa da transcrição; isso não descreve Duchenne."),
    ("Distrofina → produção de todos os cromossomos", "Distrofina não produz cromossomos; atua na fibra muscular.")], ["dmd", "dystrophin", "down", "transcription"])
quiz("duchenne", "Qual descrição corresponde à distrofina?", [
    ("Liga actina a um complexo da membrana e ajuda a estabilizar a fibra", "Essa conexão participa da proteção mecânica da célula muscular."),
    ("É o códon de parada do RNA", "Códons são trincas de bases; distrofina é uma proteína."),
    ("É uma histona do nucleossomo", "Histonas organizam DNA; distrofina tem outro papel."),
    ("É o cromossomo extra na trissomia 13", "Um cromossomo é DNA e proteínas; distrofina não é uma cópia cromossômica.")], ["dystrophin", "expression", "nucleosome", "patau"])
quiz("duchenne", "Por que o acompanhamento da Duchenne deve considerar coração e respiração?", [
    ("A condição pode comprometer coração e músculos respiratórios", "O envolvimento não se limita à musculatura dos membros."),
    ("Porque todo quadro ligado ao X é uma trissomia", "Herança ligada ao X não equivale a uma alteração do número de cromossomos."),
    ("Porque distrofina só existe nos pulmões", "Distrofina tem papel importante nos músculos esquelético e cardíaco."),
    ("Porque o tônus sempre aumenta obrigatoriamente", "Essa afirmação não descreve o mecanismo de fraqueza progressiva da Duchenne.")], ["dmd", "dystrophin"])
quiz("duchenne", "Sobre pessoas heterozigotas para variantes em DMD, qual afirmação é adequada?", [
    ("Podem ter manifestações musculares ou cardíacas", "Heterozigose não garante ausência de manifestações; é necessária avaliação individual."),
    ("Nunca têm sintomas", "Algumas pessoas heterozigotas apresentam manifestações."),
    ("Todas têm trissomia 18", "Uma variante em DMD não define a contagem do cromossomo 18."),
    ("Transmitem o X ao filho XY pela via paterna", "No padrão XX/XY estudado, o pai transmite Y ao descendente XY.")], ["dmd", "inheritance"])

data = dict(kind="genetics", version="4.4.0", topics=topics, cards=cards, questions=questions,
            sources={id: dict(label=label, url=url) for id, (label, url) in sources.items()},
            note="Modelos didáticos esquemáticos; dimensões, bandas e formas moleculares não estão em escala. Conteúdo para estudo, sem revisão profissional independente.")
(root / "src/genetics.json").write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
print(f"Genética: {len(topics)} temas, {len(cards)} flashcards, {len(questions)} questões explicadas.")
