# Atlas do corpo humano 3D — português

Atlas estático com duas bases anatômicas independentes, fichas em português, estudo ativo e visualização WebGL.

## Esta atualização

- Base masculina: 3.083 estruturas selecionáveis em 13 sistemas/categorias.
- Base feminina: 264 estruturas do NIH Human Reference Atlas em 7 categorias, com órgãos reprodutivos, mama, vísceras e parte do esqueleto axial/pélvico.
- As 820 estruturas anteriormente sem ficha receberam resumos específicos. Todas as estruturas das duas bases estão agora vinculadas a uma ficha.
- Origem, inserção, ação e inervação nos músculos; campos próprios para vasos, nervos, linfonodos, ligamentos, órgãos e ossos.
- Acidentes ósseos descritos nas fichas. Eles não são segmentados ou marcados individualmente nas malhas.
- Página sobre calos ósseos, diferenciando tecido reparador e acidentes anatômicos, com fases interativas de consolidação.
- Seleção de sistemas para flashcards e testes com quatro alternativas, explicação, acesso ao modelo 3D e revisão dos erros.
- Iluminação com luz principal, preenchimento e recorte; materiais não metálicos e sombras opcionais. Sombras iniciam desligadas em dispositivos de toque.

Uma ficha vinculada não equivale a revisão profissional nem a descrição exaustiva. Alguns resumos anteriores descrevem famílias ou grupos, e campos antigos ainda podem ter lacunas. A base feminina é uma montagem de órgãos selecionados: não inclui corpo externo completo, membros, músculos ou todos os sistemas da base masculina. As bases não são modelos intercambiáveis de uma mesma pessoa.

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

`src/*.json` contém os dados; `src/viewer.js` contém o visualizador; `src/study.js` contém o estudo ativo. `tools/build.mjs` produz os HTMLs e bundle. Os scripts Python em `tools/` preservam as tabelas autorais das fichas adicionadas. As geometrias e o Draco ficam em `dist/`.

## Fontes, atribuições e licenças

- Modelos masculinos: Z-Anatomy / BodyParts3D, exportações de nqwrc/3d-anatomy e regiões externas de Anatria-3D. Traduções de nomes de Ana Teresa Bigio, com correções desta adaptação. As condições originais dos componentes, incluindo componentes não comerciais, são preservadas em `src/credits.txt`.
- Modelos femininos: NIH Human Reference Atlas / HuBMAP, derivados de Visible Human Female (U.S. National Library of Medicine), CC BY 4.0. Exportações de Nurkan1/Anatria-3D utilizadas somente como ativos anatômicos. Código da aplicação Anatria-3D não utilizado. Veja `dist/models/FEMALE-LICENSE.txt`.
- Fonte feminina: https://cdn.humanatlas.io/digital-objects/ref-organ/united-female/v1.5/assets/3d-vh-f-united.glb
- Anatomia para consulta: tabelas da UAMS e OpenStax Anatomy and Physiology 2e. Calos ósseos: OpenStax e Oregon State. As referências não certificam revisão individual das fichas.
- Three.js, three-mesh-bvh e Draco mantêm suas licenças próprias, disponíveis nos créditos.

Os resumos adicionais são material didático autoral, sem revisão profissional independente. Não representam todas as variantes, microanatomia ou ramificações. A melhoria visual é de renderização; não adiciona detalhe geométrico ausente na fonte.

## Validação desta atualização

3.083 associações masculinas e 264 femininas conferidas contra os nomes presentes nos GLBs. Nenhuma estrutura do inventário ficou sem ficha vinculada. Os testes de inicialização e de interação do estudo passaram. Os testes automatizados não simulam a renderização WebGL ou o iPhone.

## Hospedagem no GitHub Pages

O fluxo `.github/workflows/pages.yml` publica a pasta `dist/` a cada alteração na branch `main`. Os links, dados e modelos usam caminhos relativos para funcionar no endereço de projeto do Pages.

A ativação inicial fica em **Settings → Pages → Build and deployment → Source: GitHub Actions**. Depois de ativar, execute **Actions → Publicar atlas no GitHub Pages → Run workflow**. A URL oficial da publicação aparece no resultado da etapa de deploy.

Em repositórios privados, a disponibilidade do Pages depende do plano GitHub. No plano gratuito, Pages exige repositório público. A preparação do fluxo não altera a visibilidade do repositório.

## Hospedagem no Railway

`Dockerfile`, `Caddyfile` e `railway.json` publicam os arquivos prontos de `dist/` com Caddy. O servidor escuta a porta fornecida pelo Railway e oferece `/health` para a verificação de disponibilidade. O domínio HTTPS é gerenciado pelo Railway.

Endereço público: https://atlas-corpo-humano-3d-production.up.railway.app/

O código está no repositório `Vinicius-Calegari/atlas-corpo-humano-3d`, branch `main`. A publicação atual utiliza envio direto pelo Railway CLI; a atualização automática pelo GitHub depende de autorizar esse repositório no Railway. Não precisa de banco de dados ou volume. Execute `npm run build` e as verificações antes de enviar mudanças em `src/`, para atualizar o conteúdo servido de `dist/`.
