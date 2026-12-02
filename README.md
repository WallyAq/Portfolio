# Portfólio — Wallison Aquino

Portfólio de Wallison Aquino, desenvolvedor front-end e graduando em Ciência da Computação na Universidade Estadual do Ceará (UECE). Reúne minha apresentação, tecnologias, projetos e contato em uma interface responsiva.

**[Acessar o portfólio](https://wallyaq.github.io/Portfolio/)**

## Recursos

- Apresentação pessoal e tecnologias organizadas por área.
- Projetos com capturas de tela, descrição, tecnologias e minha participação.
- Filtros por categoria de projeto.
- Elementos geométricos e animações que respeitam a preferência por movimento reduzido.
- Formulário que prepara uma mensagem no aplicativo de e-mail do visitante.

O contato usa `mailto:`: o visitante revisa e envia a mensagem no próprio aplicativo de e-mail. O site não possui um serviço de envio no servidor.

## Tecnologias

React, TypeScript, Vite, Tailwind CSS, Motion, Lucide e Canvas API.

## Executar localmente

Requer Node.js 24 e npm, conforme o ambiente de publicação do projeto.

```bash
git clone https://github.com/WallyAq/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Abra o endereço informado pelo Vite, normalmente `http://127.0.0.1:5173/Portfolio/`.

```bash
npm run check   # Verificação de tipos
npm run build   # Gera a versão de produção em dist/
npm run preview # Visualiza a versão gerada
```

## Organização

```text
src/
  components/  Componentes de interface, formulário e animações
  data/        Apresentação, tecnologias e projetos
  lib/         Funções de contato e links
  App.tsx      Estrutura da página
  styles.css   Estilos e responsividade
public/images/ Capturas dos projetos e imagens utilizadas no site
```

Para atualizar a apresentação, edite `src/data/profile.ts`. Os projetos ficam em `src/data/projects.ts`.

## Publicação

O workflow em `.github/workflows/deploy.yml` gera e publica o site no GitHub Pages quando há alterações na branch `main`. O Vite está configurado com a base `/Portfolio/`; ajuste esse valor em `vite.config.ts` se mudar o caminho de publicação.

## Contato

[GitHub](https://github.com/WallyAq) · [Wallison.vieira@aluno.uece.br](mailto:Wallison.vieira@aluno.uece.br)
