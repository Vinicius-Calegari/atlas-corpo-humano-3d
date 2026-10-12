# Atlas do corpo humano 3D — português

Atlas estático com duas bases anatômicas independentes, fichas em português, estudo ativo e visualização WebGL.

## Esta atualização

- Base masculina: 3.083 estruturas selecionáveis em 13 sistemas/categorias.
- Base feminina: 267 estruturas/conjuntos em 7 categorias, incluindo superfície corporal completa do NIH Human Reference Atlas, 264 estruturas internas da versão anterior e duas vistas de detalhe dos genitais externos.
- A base feminina abre com o corpo inteiro. Os atalhos “Genitais internos”, “Genitais externos” e “Clitóris” revelam os modelos; a opacidade da pele permite observar os órgãos. Os genitais masculinos também têm um atalho próprio.
- As 820 estruturas anteriormente sem ficha receberam resumos específicos. Todas as estruturas das duas bases estão agora vinculadas a uma ficha.
- Origem, inserção, ação e inervação nos músculos; campos próprios para vasos, nervos, linfonodos, ligamentos, órgãos e ossos.
- Acidentes ósseos descritos nas fichas. Eles não são segmentados ou marcados individualmente nas malhas.
- Página sobre calos ósseos, diferenciando tecido reparador e acidentes anatômicos, com fases interativas de consolidação.
- Seleção de sistemas para flashcards e testes com quatro alternativas, explicação, acesso ao modelo 3D e revisão dos erros.
- Iluminação com luz principal, preenchimento e recorte; materiais não metálicos e sombras opcionais. Sombras iniciam desligadas em dispositivos de toque.

Uma ficha vinculada não equivale a revisão profissional nem a descrição exaustiva. Alguns resumos anteriores descrevem famílias ou grupos, e campos antigos ainda podem ter lacunas. A superfície feminina inclui cabeça, tronco, braços e pernas, mas o esqueleto e a musculatura internos continuam parciais. Vulva e clitóris são modelos de detalhe de fontes distintas, exibidos separadamente; não são estruturas registradas no corpo NIH nem possuem seleção de cada subcomponente. As bases não são modelos intercambiáveis de uma mesma pessoa.

## Executar

Sirva `dist/` por HTTP(S), por exemplo:

```sh
python -m http.server 8000 --directory dist
```

Acesse `/`, `/female.html`, `/study.html` e `/bone-repair.html`.
É necessário um navegador com WebGL e aceleração gráfica habilitada.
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

## Hospedagem no Railway

`Dockerfile`, `Caddyfile` e `railway.json` publicam os arquivos prontos de `dist/` com Caddy. O servidor escuta a porta fornecida pelo Railway e oferece `/health` para a verificação de disponibilidade. O domínio HTTPS é gerenciado pelo Railway.

Endereço público: https://atlas-corpo-humano-3d-production.up.railway.app/

O código está no repositório `Vinicius-Calegari/atlas-corpo-humano-3d`, branch `main`. A publicação atual utiliza envio direto pelo Railway CLI; a atualização automática pelo GitHub depende de autorizar esse repositório no Railway. Não precisa de banco de dados ou volume. Execute `npm run build` e as verificações antes de enviar mudanças em `src/`, para atualizar o conteúdo servido de `dist/`.

## Ícone e marca do atlas

`src/assets/atlas-icon.svg` é a marca vetorial original usada no cabeçalho e na aba do navegador. Há versões ICO de 16 e 32 pixels e PNG de 180 pixels para os ícones de navegador e tela inicial. O build copia os arquivos para `dist/assets/` e disponibiliza também `dist/favicon.ico`.

O contêiner inicia com `src/start-atlas.sh`. Ele preserva os ativos incluídos na imagem e insere a marca apenas se ela ainda não estiver presente. A atualização visual da imagem já publicada pode ser aplicada pelo conector Railway com as variáveis `ATLAS_BRAND_BOOTSTRAP_B64`, `ATLAS_ICON_SVG_B64`, `ATLAS_ICON_ICO_B64` e `ATLAS_ICON_APPLE_B64`; seus valores são o script e os ícones codificados em base64, sem credenciais. As quatro páginas mantêm os mesmos dados e scripts do visualizador.

## Busca por proximidade (4.2)

As bases masculina e feminina aceitam fragmentos, acentos opcionais, erros de digitação e troca de letras adjacentes. Resultados são classificados pela relevância do nome; nomes latinos, nomes da fonte e um dicionário curto de nomes alternativos também são considerados. A busca usa apenas o inventário da base aberta e respeita o filtro de sistema. Não cria estruturas ausentes do modelo.

O campo mostra até seis sugestões enquanto a pessoa digita. As setas selecionam uma sugestão, Enter abre a estrutura e Escape fecha a lista. O índice continua mostrando os demais resultados, com paginação. `src/anatomy-search.js` contém a classificação e `src/search-suggestions.js` implementa o combobox acessível. `tools/test-search.mjs` testa o inventário real, transposições, filtros, nomes alternativos e seleção; o teste do bundle verifica a interface nas duas bases e em URLs de projeto.

Para atualizar uma imagem existente pelo conector Railway, execute `tools/prepare-railway-patch.py` com o caminho do JSON temporário. O pacote contém `index.html`, `female.html`, `viewer.js`, `study.html` e `study.js`, comprimidos, divididos em variáveis `ATLAS_STATIC_PATCH_XX` e conferidos por SHA-256 na inicialização. `ATLAS_BRAND_BOOTSTRAP_B64` leva o script atualizado. Defina as variáveis apenas no serviço do atlas e deixe a atualização de variáveis iniciar o novo deployment; redeploy de um deployment antigo reutiliza sua configuração anterior. Imagens reconstruídas têm um marcador de build e usam seus próprios arquivos, sem aplicar esse pacote de uma imagem anterior.

## Explicação das questões (4.3)

Ao errar, o teste mostra o campo anatômico da alternativa marcada e o mesmo campo da resposta correta. Os termos diferentes são destacados, e uma dica de comparação orienta a leitura conforme o campo: origem, inserção, inervação, trajeto, função e os demais dados da ficha. Há links para consultar ambas as estruturas no atlas. Ao acertar, a ficha correta continua sendo explicada.

As alternativas precisam ter informações utilizáveis no campo perguntado. Descrições equivalentes por acentos, maiúsculas e pontuação não são usadas como pistas exclusivas. As explicações comparam o conteúdo cadastrado, sem criar afirmações anatômicas adicionais. `tools/test-study.mjs` verifica acertos, erros, contagem, revisão, diferenças destacadas, links das duas bases, escape de HTML e descrições equivalentes.

Exemplo do feedback no teste publicado:

![Comparação entre a alternativa marcada e a resposta correta](docs/quiz-feedback.jpg)
