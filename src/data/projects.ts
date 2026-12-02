export type Project = {
  id: string
  name: string
  category: 'Aplicações web' | 'Sites institucionais'
  description: string
  contribution: string
  technologies: string[]
  image: string
  imageAlt: string
  featured?: boolean
  placeholder?: boolean
  demo?: string
  github?: string
  caseStudy?: { problem: string; decisions: string; result: string }
}

// Descrições, tecnologias e contribuições conferidas no código e no histórico
// dos repositórios em 01/12/2026. As imagens são capturas reais das interfaces.
export const projects: Project[] = [
  {
    id: 'eventhub', name: 'EventHub', category: 'Aplicações web',
    description: 'Plataforma de eventos acadêmicos com inscrições em atividades, credenciamento por QR Code e emissão de certificados para participantes e instituições.',
    contribution: 'Desenvolvi as interfaces de participantes e organizações, os fluxos de inscrição e os painéis de gestão de eventos e atividades. Também trabalhei na integração com os serviços de identidade e pagamentos.',
    technologies: ['React', 'TypeScript', 'React Router', 'Node.js', 'FastAPI', 'PostgreSQL'],
    image: `${import.meta.env.BASE_URL}images/eventhub.webp`,
    imageAlt: 'Página inicial do EventHub, com apresentação da plataforma de eventos acadêmicos e prévia de uma credencial digital.',
    featured: true,
    github: 'https://github.com/WallyAq/eventhub',
  },
  {
    id: 'site-fabrica', name: 'Fábrica de Testadores', category: 'Sites institucionais',
    description: 'Site do projeto de extensão da UECE dedicado à qualidade de software. Reúne cursos, eventos, artigos, serviços e a apresentação da equipe em uma navegação integrada.',
    contribution: 'Desenvolvi e atualizei as páginas e os componentes do site, incluindo navegação, cursos, artigos e equipe. Configurei o painel de edição de conteúdo com Decap CMS e a publicação automática no GitHub Pages.',
    technologies: ['React', 'JavaScript', 'CSS', 'Vite', 'Decap CMS'],
    image: `${import.meta.env.BASE_URL}images/site-fabrica.webp`,
    imageAlt: 'Site da Fábrica de Testadores, com apresentação sobre qualidade de software, fotografia de uma ação de extensão e indicadores do projeto.',
    demo: 'https://www.fabricadetestadores.com.br/'
  },
  {
    id: 'teamsandwich', name: 'Team Sandwich', category: 'Aplicações web',
    description: 'Catálogo de cartas de Magic: The Gathering e Pokémon TCG com busca, preços em dólar canadense, links de lojas, decks, lista de desejos e ferramentas de análise competitiva.',
    contribution: 'Implementei interfaces de busca e filtros, detalhes das cartas, suporte a idiomas e ajustes de responsividade. Também desenvolvi o cadastro e login com Supabase e a sincronização de decks e da lista de desejos por conta.',
    technologies: ['JavaScript', 'HTML', 'CSS', 'Node.js', 'Supabase', 'Scryfall API'],
    image: `${import.meta.env.BASE_URL}images/teamsandwich.webp`,
    imageAlt: 'Página inicial do Team Sandwich, com busca de cartas, seleção entre Magic e Pokémon e acesso às coleções.',
    github: 'https://github.com/guilherme9tm/teamsandwich',
  },
]

export const projectCategories = ['Todos', ...new Set(projects.map(project => project.category))]
