# Atlas do corpo humano 3D — português

**Demo em produção:** [Abrir Atlas 3D no Render](https://atlas-corpo-humano-3d.onrender.com/)

Atlas estático com duas bases anatômicas independentes, fichas em português, genética e bioquímica em 3D e estudo ativo. Anatomia usa WebGL; genética e bioquímica usam geometria tridimensional com projeção em Canvas, sem exigir WebGL.

## Esta atualização

- Base masculina: 3.083 estruturas selecionáveis em 13 sistemas/categorias.
- Base feminina: 267 estruturas/conjuntos em 7 categorias, incluindo superfície corporal completa do NIH Human Reference Atlas, 264 estruturas internas da versão anterior e duas vistas de detalhe dos genitais externos.
- A base feminina abre com o corpo inteiro. Os atalhos “Genitais internos”, “Genitais externos” e “Clitóris” revelam os modelos; a opacidade da pele permite observar os órgãos. Os genitais masculinos também têm um atalho próprio.
- As 820 estruturas anteriormente sem ficha receberam resumos específicos. Todas as estruturas das duas bases estão agora vinculadas a uma ficha.
- Origem, inserção, ação e inervação nos músculos; campos próprios para vasos, nervos, linfonodos, ligamentos, órgãos e ossos.
- Acidentes ósseos descritos nas fichas e 1.092 pontos clicáveis em 241 estruturas ósseas das duas bases. Tocar no marcador mostra o nome em português.
- Página sobre calos ósseos, diferenciando tecido reparador e acidentes anatômicos, com fases interativas de consolidação.
- Seleção de sistemas para flashcards e testes com quatro alternativas, explicação, acesso ao modelo 3D e revisão dos erros.
- Genética para Fisioterapia: oito temas interativos, 48 flashcards e 32 questões, com filtros por tema e explicações específicas da alternativa marcada e da correta.
- Iluminação com luz principal, preenchimento e recorte; materiais não metálicos e sombras opcionais. Sombras iniciam desligadas em dispositivos de toque.

Uma ficha vinculada não equivale a revisão profissional nem a descrição exaustiva. Alguns resumos anteriores descrevem famílias ou grupos, e campos antigos ainda podem ter lacunas. A superfície feminina inclui cabeça, tronco, braços e pernas, mas o esqueleto e a musculatura internos continuam parciais. Vulva e clitóris são modelos de detalhe de fontes distintas, exibidos separadamente; não são estruturas registradas no corpo NIH nem possuem seleção de cada subcomponente. As bases não são modelos intercambiáveis de uma mesma pessoa.

## Executar

Sirva `dist/` por HTTP(S), por exemplo:

```sh
python -m http.server 8000 --directory dist
```

Acesse `/`, `/female.html`, `/genetics.html`, `/biochemistry.html`, `/study.html` e `/bone-repair.html`.
O visualizador anatômico requer WebGL e aceleração gráfica. As áreas de genética e bioquímica usam Canvas e continuam disponíveis em navegadores sem WebGL.
Os modelos e o decodificador Draco são servidos localmente. As fichas são a mesma fonte de dados do atlas e da página de estudo.

## Compilar e verificar

```sh
npm install
npm run build
npm run check
npm test
```

`check` confere IDs, associação ficha-malha, inventário e campos das fichas novas.
O teste de inicialização executa o bundle publicado nas bases masculina e feminina, tanto na raiz quanto em um subdiretório, até a criação do contexto WebGL. Ele detecta erros nos endereços do carregador Draco e verifica a mensagem específica quando não há WebGL. Os testes de estudo verificam seleção de sistemas, virada de cartões, revisão, quatro alternativas, resultado e troca de base em DOM simulado. Esses testes não substituem a verificação visual em dispositivos reais.

O teste de geometria decodifica os três GLBs novos, verifica coordenadas e índices, extensão do corpo inteiro, escala dos detalhes e a posição do útero dentro dos limites da superfície NIH. As malhas também foram inspecionadas por projeção em vistas frontal e lateral. O navegador remoto de teste está com WebGL desativado; a renderização final em Opera GX depende do dispositivo.

`src/*.json` contém os dados; `src/viewer.js` contém o visualizador; `src/study.js` contém o estudo ativo. `tools/build.mjs` produz os HTMLs e bundle. Os scripts Python em `tools/` preservam as tabelas autorais das fichas adicionadas. As geometrias e o Draco ficam em `dist/`.

## Fontes, atribuições e licenças

- Modelos masculinos: Z-Anatomy / BodyParts3D, exportações de nqwrc/3d-anatomy e regiões externas de Anatria-3D. Traduções de nomes de Ana Teresa Bigio, com correções desta adaptação. As condições originais dos componentes, incluindo componentes não comerciais, são preservadas em `src/credits.txt`.
- Modelos femininos: NIH Human Reference Atlas / HuBMAP, derivados de Visible Human Female (U.S. National Library of Medicine), CC BY 4.0. Exportações de Nurkan1/Anatria-3D utilizadas somente como ativos anatômicos. Código da aplicação Anatria-3D não utilizado. Veja `dist/models/FEMALE-LICENSE.txt`.
- Superfície corporal feminina: extraída diretamente do arquivo NIH abaixo; coordenadas originais preservadas. Vulva: We Are Beautiful, modelo 790518-VSNN-1, CC0. Clitóris/bulbos: projeto de Odile Fillod / Cité des Sciences; preservadas as condições CC BY-NC-SA do projeto original. As versões do projeto creditam Mélissa Richard e Philippe Cosentino. Veja `dist/models/FEMALE-DETAILS-LICENSE.txt`.
- Fonte feminina: https://cdn.humanatlas.io/digital-objects/ref-organ/united-female/v1.5/assets/3d-vh-f-united.glb
- Anatomia para consulta: tabelas da UAMS e OpenStax Anatomy and Physiology 2e. Calos ósseos: OpenStax e Oregon State. As referências não certificam revisão individual das fichas.
- Three.js, three-mesh-bvh e Draco mantêm suas licenças próprias, disponíveis nos créditos.

Os resumos adicionais são material didático autoral, sem revisão profissional independente. Não representam todas as variantes, microanatomia ou ramificações. A melhoria visual é de renderização; não adiciona detalhe geométrico ausente na fonte.

## Validação desta atualização

3.083 associações masculinas e 267 femininas conferidas contra os nomes presentes nos GLBs. Nenhuma estrutura do inventário ficou sem ficha vinculada. Os testes de inicialização, decodificação da geometria e interação do estudo passaram. Os testes automatizados não simulam a renderização WebGL ou o iPhone.

## Hospedagem no GitHub Pages

O fluxo `.github/workflows/pages.yml` publica a pasta `dist/` a cada alteração na branch `main`. Os links, dados e modelos usam caminhos relativos para funcionar no endereço de projeto do Pages.

A ativação inicial fica em **Settings → Pages → Build and deployment → Source: GitHub Actions**. Depois de ativar, execute **Actions → Publicar atlas no GitHub Pages → Run workflow**. A URL oficial da publicação aparece no resultado da etapa de deploy.

Em repositórios privados, a disponibilidade do Pages depende do plano GitHub. No plano gratuito, Pages exige repositório público. A preparação do fluxo não altera a visibilidade do repositório.

## Hospedagem atual: Render

**Aplicação publicada:** https://atlas-corpo-humano-3d.onrender.com/

O Atlas usa um serviço **Render Static Site**, conectado à branch `main` deste repositório. A compilação é feita com `npm ci && npm run build`, e a pasta publicada é `dist/`. O serviço não necessita de banco de dados ou volume. Alterações nessa branch acionam o deploy automático no Render.

A publicação anterior no Railway usava `Dockerfile`, `Caddyfile` e `railway.json`. Esses arquivos permanecem no histórico para referência; não representam a hospedagem atual. O GitHub Pages possui um fluxo de publicação separado, documentado acima.

## Ícone e marca do atlas

`src/assets/atlas-icon.svg` é a marca vetorial original usada no cabeçalho e na aba do navegador. Há versões ICO de 16 e 32 pixels e PNG de 180 pixels para os ícones de navegador e tela inicial. O build copia os arquivos para `dist/assets/` e disponibiliza também `dist/favicon.ico`.

No deploy anterior no Railway, o contêiner iniciava com `src/start-atlas.sh`, preservando os ativos. Essa estratégia é legada; no Render, alterações visuais são publicadas pela build da branch `main`. A antiga atualização visual via conector Railway utilizava com as variáveis `ATLAS_BRAND_BOOTSTRAP_B64`, `ATLAS_ICON_SVG_B64`, `ATLAS_ICON_ICO_B64` e `ATLAS_ICON_APPLE_B64`; seus valores são o script e os ícones codificados em base64, sem credenciais. As páginas mantêm os ativos e o código do visualizador.

## Busca por proximidade (4.2)

As bases masculina e feminina aceitam fragmentos, acentos opcionais, erros de digitação e troca de letras adjacentes. Resultados são classificados pela relevância do nome; nomes latinos, nomes da fonte e um dicionário curto de nomes alternativos também são considerados. A busca usa apenas o inventário da base aberta e respeita o filtro de sistema. Não cria estruturas ausentes do modelo.

O campo mostra até seis sugestões enquanto a pessoa digita. As setas selecionam uma sugestão, Enter abre a estrutura e Escape fecha a lista. O índice continua mostrando os demais resultados, com paginação. `src/anatomy-search.js` contém a classificação e `src/search-suggestions.js` implementa o combobox acessível. `tools/test-search.mjs` testa o inventário real, transposições, filtros, nomes alternativos e seleção; o teste do bundle verifica a interface nas duas bases e em URLs de projeto.

**Procedimento legado (Railway, não usado no Render):** para atualizar uma imagem antiga pelo conector Railway, execute `tools/prepare-railway-patch.py` com o caminho do JSON temporário. O pacote cumulativo contém `index.html`, `female.html`, `viewer.js`, `study.html`, `study.js`, `bone-repair.html`, `genetics.html`, `genetics.js`, `data/genetics.json`, `biochemistry.html`, `biochemistry.js` e `data/biochemistry.json`, comprimidos, divididos em variáveis `ATLAS_STATIC_PATCH_XX` e conferidos por SHA-256 na inicialização. `ATLAS_BRAND_BOOTSTRAP_B64` leva o script atualizado. Defina as variáveis apenas no serviço do atlas e deixe a atualização de variáveis iniciar o novo deployment; redeploy de um deployment antigo reutiliza sua configuração anterior. Imagens reconstruídas têm um marcador de build e usam seus próprios arquivos, sem aplicar esse pacote de uma imagem anterior.

## Explicação das questões (4.3)

Ao errar, o teste mostra o campo anatômico da alternativa marcada e o mesmo campo da resposta correta. Os termos diferentes são destacados, e uma dica de comparação orienta a leitura conforme o campo: origem, inserção, inervação, trajeto, função e os demais dados da ficha. Há links para consultar ambas as estruturas no atlas. Ao acertar, a ficha correta continua sendo explicada.

As alternativas precisam ter informações utilizáveis no campo perguntado. Descrições equivalentes por acentos, maiúsculas e pontuação não são usadas como pistas exclusivas. As explicações comparam o conteúdo cadastrado, sem criar afirmações anatômicas adicionais. `tools/test-study.mjs` verifica acertos, erros, contagem, revisão, diferenças destacadas, links das duas bases, escape de HTML e descrições equivalentes.

Exemplo do feedback no teste publicado:

![Comparação entre a alternativa marcada e a resposta correta](docs/quiz-feedback.jpg)

## Genética em três dimensões (4.4)

A página `genetics.html` cobre o conteúdo geral de Genética para Fisioterapia fornecido para esta atualização. Não afirma reproduzir a ementa específica de um semestre: o PDF e o vídeo indicados não puderam ser consultados. Cada tema inclui explicação, conexão com a Fisioterapia, ponto de revisão, fontes e atalhos para estudar.

| Tema | Interação |
| --- | --- |
| DNA e genes | Dupla hélice complementar, sentidos 5′/3′ e destaque de um trecho de gene |
| DNA → cromossomo | DNA, nucleossomos e cromossomo duplicado; seleção de histonas e centrômero |
| Replicação | Quatro etapas e cores distintas para fitas parentais e novas |
| Expressão gênica | DNA, transcrição, RNA e tradução do fragmento ATG GAA CTG TAA |
| Mutações | Sinônima, missense, nonsense, inserção/deleção de uma base e deleção de três bases |
| Cariótipos | XX/XY e trissomias completas 21, 18 e 13; destaque da cópia adicional |
| Herança | Quadros de Punnett dominante, recessivo e ligado ao X, com genótipos editáveis |
| Duchenne | Actina, distrofina, sarcolema, complexo de proteínas e matriz; comparação da ligação |

Os modelos são geometria tridimensional autoral com projeção em perspectiva e ordenação por profundidade. Arraste para girar; roda ou pinça ajusta o zoom; toque numa peça ou use o seletor para ler seu papel. Setas, +/− e 0 permitem operar a câmera pelo teclado. As cenas são esquemáticas, sem escala molecular ou bandas diagnósticas. Não são reconstruções atômicas nem imagens de pacientes.

A página de estudo oferece a opção **Genética · 8 temas**. `study.html?base=genetics` abre a seleção; `topic=<id>&mode=quiz` ou `mode=flash` inicia o tema correspondente. O banco tem 48 flashcards e 32 questões com quatro alternativas; cada alternativa possui uma explicação própria. Os erros podem ser revistos em flashcards com a resposta correta. O simulador de herança usa probabilidades independentes por gestação e hipóteses explicitadas, sem calcular risco clínico de famílias reais.

Referências primárias e didáticas: NIH/MedlinePlus Genetics, NHGRI, tabela 1 do código genético do NCBI e OpenStax Biology 2e. Os links por assunto estão em `src/genetics.json` e no painel de cada tema. Conteúdo didático sem revisão profissional independente, sem prescrição de tratamentos.

`tools/make-genetics-content.py` mantém o banco autoral e gera `src/genetics.json`. O build gera a página, o bundle independente e os dados compartilhados com o teste. `src/study.template.html` e `src/bone-repair.template.html` passaram a ser as fontes dessas páginas, para o build preservar a navegação atualizada.

`tools/test-genetics.mjs` verifica tradução do fragmento e das variantes, todos os cruzamentos parentais disponíveis, números de cromossomos, finitude das coordenadas, seleção de componentes e controles das oito cenas usando o bundle publicado. `tools/test-study.mjs` verifica as três bases, explicações específicas de erros, revisão, filtros e links por tema em URLs de projeto.

Verificação visual da versão publicada (13/10/2026):

![Área de genética publicada](docs/genetics-preview.jpg)

![Explicação das alternativas no teste de genética](docs/genetics-quiz.jpg)

## Bioquímica para Fisioterapia (4.5)

A página `biochemistry.html` acrescenta 12 temas de estudo com modelos 3D esquemáticos, seleção de estruturas, etapas e controles próprios. O escopo segue a lista fornecida; os links da ementa e do vídeo tiveram acesso indisponível e os resumos comerciais estavam parcialmente acessíveis. O conteúdo não afirma reproduzir integralmente uma disciplina específica.

| Tema | Modelo e interação |
| --- | --- |
| Carboidratos | Topologia da glicose C6H12O6 e glicogênio com ligações e ramificações |
| Lipídeos | Triacilglicerol, fosfolipídeo e bicamada |
| Aminoácidos e proteínas | Glicina/alanina, ligação peptídica, dobramento e subunidades |
| Actina e miosina | Seis etapas de Ca2+, ponte cruzada, golpe de força, ATP e reposicionamento |
| Glicólise | Carbonos, investimento e produção de ATP; destinos do piruvato |
| Krebs | Oito intermediários e balanços de uma ou duas voltas |
| Cadeia respiratória | Complexos, CoQ/citocromo c, bombeamento de H+ e ATP sintase |
| Beta-oxidação | Cadeias pares C8, C12, C16, C18 e C20, com clivagens e contagem |
| Catabolismo e anabolismo | Montagem de glicogênio e síntese proteica |
| Água e eletrólitos | Osmose, bomba Na+/K+, canal de Na+ e liberação de Ca2+ do retículo |
| Ácido-base | Equilíbrio bicarbonato e concentração relativa de H+ com controle de pH |
| Enzimas | Etapas da catálise, substrato, pH/temperatura e curva de Michaelis–Menten |

O estudo oferece **Bioquímica · 12 temas**, com 72 flashcards e 48 questões de quatro alternativas. Cada escolha tem explicação própria; erros são revisáveis com a resposta correta. `study.html?base=biochemistry&topic=muscle&mode=quiz` inicia um tema. A seleção de anatomia e genética continua disponível. O mecanismo das questões conceituais é compartilhado entre genética e bioquímica; os bancos e os links 3D são independentes.

Os modelos usam o renderizador em perspectiva já empregado em genética. Coordenadas são ilustrativas; ligações e curvas não representam dinâmica molecular, conformações calculadas ou dados de pacientes. Glicose e aminoácidos livres têm seus átomos contados; outras geometrias omitem átomos e detalhes explicitamente. Na contração, os comprimentos dos filamentos permanecem constantes. Na beta-oxidação, o modelo limita-se a cadeia saturada par e mantém o balanço de carbonos.

A curva enzimática utiliza a equação de Michaelis–Menten, Km=2 mM e Vmax de referência=100 unidades arbitrárias. Fatores de pH e temperatura pertencem a uma enzima hipotética; não são estimativas de tecido humano nem definem temperaturas terapêuticas. O simulador de pH fica acima da cena, com controles contínuos, valores de comparação e retorno à referência. Em ácido-base, a razão de H+ segue 10^(7,4−pH); a concentração ideal em nM segue 10^(9−pH). A densidade dos símbolos é qualitativa e a seta destaca a resposta inicial do tampão à adição/remoção de H+, sem calcular bicarbonato, CO2, compensação ou gasometria. Na enzima hipotética, dois grupos independentes precisam estar em A− (pKa 6) e BH+ (pKa 8); o produto das frações de ionização, normalizado ao máximo em pH 7, modula Vmax. O modelo não prevê desnaturação por pH. Ocupação por H+, barra de atividade e curva respondem continuamente. Ajustar os controles mantém a orientação e o zoom do modelo.

Referências consultáveis por tema: OpenStax Biology 2e e Anatomy and Physiology 2e, MIT OpenCourseWare (cinética), MedlinePlus/NIH (pH arterial), Hui et al., Nature 2017 (lactato como substrato) e Schwane et al., 1983 (lactato e dor tardia). Textos, questões e geometrias desta seção são autorais; os links permitem conferir conceitos e não certificam revisão profissional independente.

`tools/make-biochemistry-content.py` mantém e gera o banco em `src/biochemistry.json`. `src/biochemistry-models.js` contém cenas e balanços; `src/biochemistry-viewer.js`, os controles; `src/biochemistry.template.html`, a página. `tools/test-biochemistry.mjs` verifica fórmulas, constância dos filamentos, balanços de carbonos/ATP, íons, escala de pH, saturação, controles, seletores, links e revisão das questões usando o bundle publicado. As verificações gerais e de genética continuam no comando `npm test`.

Verificação visual da Bioquímica publicada:

![Área de Bioquímica 3D](docs/biochemistry-preview.jpg)

![Explicações no teste de Bioquímica](docs/biochemistry-quiz.jpg)

Controle contínuo de pH publicado (4.5.1): teclado e arraste conferidos. O exemplo abaixo foi ajustado por arraste para pH 8,9; ocupação de H+ no sítio ativo, barra de atividade e velocidade mudam junto com o controle.

![Simulador de pH na enzima hipotética](docs/biochemistry-ph-preview.jpg)

## Pontos dos acidentes anatômicos (4.6)

O visualizador existente apresenta 959 marcadores nos 208 ossos nomeados da base masculina e 133 marcadores em 33 partes ósseas externas da base feminina. O catálogo abrange crânio, ossículos da audição, coluna, costelas, esterno, cintura escapular, pelve, membros, mãos e pés conforme as estruturas presentes em cada base.

Selecione um osso pela busca ou pelo modelo e toque nos pontos amarelos para mostrar o nome. **Ver os pontos no osso isolado** revela a peça sem as outras estruturas. O seletor de acidentes também escolhe um ponto e orienta a câmera para sua face. Gire e aproxime o modelo para examinar os detalhes; **Pontos anatômicos** mostra ou oculta os marcadores. Os botões podem ser operados pelo teclado e têm nomes acessíveis.

`src/anatomical-landmarks.json` guarda nomes, posições e orientações. As posições foram calibradas nas malhas de origem com todas as primitivas e transformações em coordenadas do corpo. A base feminina usa coordenadas próprias; ossos espelhados da base masculina refletem suas posições. Metacarpos, metatarsos e falanges usam o eixo longitudinal de cada malha, com a orientação conferida contra o osso vizinho proximal. Pontos de superfície ficam ancorados nos triângulos reais; centros de aberturas permanecem dentro da abertura. A projeção acompanha a câmera, esconde pontos atrás do próprio osso e usa pequenas linhas quando precisa separar marcadores próximos na tela.

O catálogo identifica regiões macroscópicas reconhecíveis, sem delimitar áreas completas de fixação. Detalhes sem definição suficiente na geometria foram omitidos. As seis malhas femininas de tecido esponjoso interno não repetem os acidentes da superfície compacta. C1 não recebe corpo nem processo espinhoso; costelas 11 e 12 não recebem colo ou tubérculo; a falange distal apresenta tuberosidade em vez de cabeça. A vértebra L6 presente na fonte feminina é mantida como identificada nessa fonte.

As fontes de nomenclatura e anatomia estão no catálogo: FIPAT/Terminologia Anatomica, OpenStax e tabelas de ossos da UAMS. `src/anatomical-landmarks.js` implementa a ancoragem e a camada de interação; os dados são incluídos no bundle do visualizador.

`tools/test-landmarks.mjs` decodifica as malhas publicadas e verifica cobertura, coordenadas, ancoragem na superfície, espelhamento, orientação de 76 ossos das mãos e dos pés, projeção, profundidade, rotação, clique, nomes, ocultação e acessibilidade. O teste de inicialização confere o controle nas duas bases e em subdiretórios. O navegador remoto disponível não oferece WebGL; estes testes verificam geometria, câmera e DOM, sem simular uma renderização por GPU.
