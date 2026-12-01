# Portfólio — Wallison Aquino

Portfólio em português do Brasil com React, TypeScript, Vite, Tailwind CSS e Motion.

## Executar

```sh
npm install
npm run dev
```

O endereço local é exibido no terminal. Para validar e gerar a versão de produção:

```sh
npm run build
npm run preview
```

## Personalizar o conteúdo

- `src/data/profile.ts`: apresentação, trajetória, objetivo, tecnologias, e-mail, GitHub, LinkedIn e currículo.
- `src/data/projects.ts`: projetos, tecnologias, contribuição, imagens, links e estudos de caso.
- `src/data/courses.ts`: cursos, instituição, status, data, carga horária e certificado.
- `public/images/`: capturas reais dos projetos em WebP, com 1440 × 900 px e texto alternativo descritivo. Ao atualizar, mantenha as dimensões informadas no componente ou ajuste-as junto com a imagem.

Os projetos e a apresentação foram preenchidos com base no código e no histórico dos repositórios públicos de [WallyAq](https://github.com/WallyAq). A apresentação resume a atuação observada nesses trabalhos, pois o perfil não tem bio pública. O foco de atuação descreve essa prática, sem afirmar disponibilidade profissional ou um objetivo de carreira não informado.

O e-mail `Wallison.vieira@aluno.uece.br` foi confirmado pelo autor para contato. LinkedIn, currículo, cursos e certificados não foram confirmados no perfil público. Contatos vazios e a seção de cursos sem registros ficam ocultos. Para adicionar formação, cadastre apenas informações confirmadas em `src/data/courses.ts`.

A seção final inclui um formulário com nome, e-mail, assunto opcional e mensagem. Os campos obrigatórios são validados e os dados são codificados em um link `mailto:` que abre o aplicativo de e-mail do visitante. O visitante finaliza o envio nesse aplicativo; o site não envia mensagens em segundo plano. Os campos são preservados e há um link para reabrir o rascunho. Não exige servidor ou serviço de envio.

### Projetos incluídos

Análise realizada em 01/12/2026:

- [EventHub](https://github.com/WallyAq/eventhub): interfaces React/TypeScript, serviços Node.js e FastAPI, PostgreSQL e fluxos de eventos acadêmicos. Referência: commit `f868509`, `frontend/src/pages/` e `services/`. Captura da página inicial executada localmente; sem URL pública de demonstração confirmada.
- [Fábrica de Testadores](https://github.com/FabricadeTestadores/Site-Fabrica): site institucional React/Vite, conteúdo estruturado e Decap CMS. Contribuições verificadas nos commits `8a2fa74` e `f24a1d2`, de WallyAq. Captura e link de demonstração do [site publicado](https://www.fabricadetestadores.com.br/), acessado com sucesso.
- [Team Sandwich](https://github.com/guilherme9tm/teamsandwich): HTML/CSS/JavaScript, servidor Node.js, Supabase e integração com APIs de cartas. Contribuições verificadas no histórico de WallyAq e nos módulos de busca, idiomas, autenticação e biblioteca de decks/lista de desejos. Captura da página inicial executada localmente; sem URL pública de demonstração confirmada.

As categorias dos filtros são derivadas dos projetos cadastrados. O site institucional tem categoria própria, pois possui várias páginas.

Botões externos aparecem apenas com URLs HTTP/HTTPS válidas. O e-mail só vira link quando preenchido corretamente. O botão do currículo aparece com caminho de PDF ou URL válida. Para arquivo local, coloque o PDF em `public/` e use `/curriculo-wallison-aquino.pdf` no campo `resume`.

Para exibir estudo de caso em um projeto, adicione:

```ts
caseStudy: {
  problem: 'Explique o problema e o contexto.',
  decisions: 'Explique suas decisões de implementação e os motivos.',
  result: 'Relate os resultados reais e as limitações observadas.',
},
```

O botão aparece apenas com os três campos preenchidos. O diálogo permite fechar pelo botão, pela tecla Escape e pelo fundo. O navegador mantém o foco no diálogo e o devolve ao botão ao fechar.

## Recursos

Âncoras de seção, filtros de projeto, links externos protegidos com `noopener noreferrer`, capturas WebP locais, carregamento adiado das prévias, link para pular para o conteúdo, foco visível e suporte a `prefers-reduced-motion`.

As fontes Open Sans e Barlow Condensed são carregadas do Google Fonts e têm alternativas locais. As imagens dos projetos são locais.

O layout foi reconstruído a partir da referência https://prashantsani.com/: abertura com três formas geométricas sobrepostas, intervalos tipográficos, projetos em faixas e seções com marcações de código. A abertura ocupa cerca de 78% da altura da tela e deixa parte da próxima seção visível. O cabeçalho contém o monograma `\W`, com animação de entrada na barra. A contribuição de cada projeto pode ser expandida pelo controle nativo de detalhes, com teclado ou toque.

Paleta: preto `#0B0B0B`, branco `#F5F5F1`, magenta `#E054AC`, turquesa `#50B8AC` e dourado `#E8B369`. Os tokens ficam em `src/styles.css`, incluindo as três cores da cena Canvas. A animação pausa fora da tela ou com a aba oculta e responde à preferência por movimento reduzido.

## Verificação

`npm run check` verifica o TypeScript. Com `npm run dev` em execução, `npm run test:animations` verifica o desenho das formas e o suporte a movimento reduzido. O script usa o Chrome instalado no Windows; em outro sistema, informe `CHROME_PATH` com o caminho do navegador Chromium. As capturas são geradas em `test-results/`, que não entra no controle de versão.

`node_modules/`, `dist/`, `test-results/` e `*.tsbuildinfo` são gerados automaticamente. Os arquivos de código, configurações, scripts e imagens usadas pelo site ficam separados desses resultados.
