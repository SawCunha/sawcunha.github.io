export interface Project {
  technologies: string[];
  name: string;
  description: string;
  url: string;
}

export interface FeaturedProject extends Project {
  tagline: string;
  site: string;
  action: string;
  image: string;
  imageAlt: string;
  wideImage?: boolean;
}

export const featuredProjects: FeaturedProject[] = [
  {
    technologies: ['React', 'TypeScript', 'PWA'],
    name: 'Cuidado Todo Dia',
    tagline: 'Meu cuidado, minha vida.',
    description:
      'Registro pessoal de pressão, glicemia, peso e remédios, com relatório pronto para levar ao médico. Em português, inglês e espanhol, sem cadastro: os dados ficam só no aparelho.',
    url: 'https://github.com/SawCunhaOS/CuidadoTodoDia',
    site: 'https://cuidadotododia.sawcunhaos.com.br',
    action: 'Abrir o app',
    image: '/projects/cuidado-todo-dia.webp',
    imageAlt: 'Tela Hoje do Cuidado Todo Dia, com pressão e glicemia da manhã registradas'
  },
  {
    technologies: ['React', 'TypeScript', 'PWA'],
    name: 'Riscaí',
    tagline: 'Pegou? Riscaí.',
    description:
      'Lista de compras de mercado: anote o que falta, risque o que já pegou, feche a compra e veja quanto gastou e o que subiu de preço. Também transforma receitas em lista e funciona sem internet.',
    url: 'https://github.com/SawCunhaOS/Riscai',
    site: 'https://riscai.sawcunhaos.com.br',
    action: 'Abrir o app',
    image: '/projects/riscai.webp',
    imageAlt: 'Lista de compras no Riscaí, com três itens riscados no carrinho'
  },
  {
    technologies: ['React', 'TypeScript', 'PWA'],
    name: 'Fucim',
    tagline: 'O diário dos seus bichos.',
    description:
      'Comida, areia, vacinas, remédios, veterinário e gastos de cada bicho da casa. Mostra o que falta hoje e quando vence a próxima vacina. O nome é "focinho" no jeito mineiro de falar.',
    url: 'https://github.com/SawCunhaOS/Fucim',
    site: 'https://fucim.sawcunhaos.com.br',
    action: 'Abrir o app',
    image: '/projects/fucim.webp',
    imageAlt: 'Tela Hoje do Fucim, com um cartão para cada bicho e o que falta fazer'
  },
  {
    technologies: ['Python', 'Claude Code', 'OpenCode', 'Antigravity'],
    name: 'color-and-type',
    tagline: 'Cor e letra que funcionam na tela.',
    description:
      'Skills para agentes de código escolherem, testarem e criarem cores e fontes para jogos, sites e apps, com as paletas de Sanzo Wada. As cores e as fontes deste portfólio saíram delas.',
    url: 'https://github.com/SawCunha/color-and-type',
    site: 'https://sawcunha.github.io/color-and-type/',
    action: 'Ver o site',
    image: '/projects/color-and-type.webp',
    imageAlt: 'Página do color-and-type, com o título sobre azul-claro',
    wideImage: true
  }
];

export const projects: Project[] = [
  {
    technologies: ['Java 25', 'Spring Boot 4', 'Open Source'],
    name: 'SawCunha Open System',
    description:
      'Organização open source focada na criação de bibliotecas, frameworks e sistemas para resolver problemas reais. Reúne o BOM (versões), a Foundation (infraestrutura compartilhada) e o Flow (produto) em uma cadeia de dependência coesa e reutilizável.',
    url: 'https://github.com/SawCunhaOS'
  },
  {
    technologies: ['Java 25', 'Spring Boot 4', 'PostgreSQL', 'Redis', 'Keycloak', 'gRPC'],
    name: 'SawCunhaOS Flow',
    description:
      'Motor de identidade, organização e governança de acesso para provedores de internet (ISP), em desenvolvimento. Modela empresas, departamentos e cargos e tem como objetivo o acesso Zero Trust por jornada de trabalho e um Kill Switch de sessões, tudo via API e gRPC.',
    url: 'https://github.com/SawCunhaOS/SawCunhaOS-Flow'
  },
  {
    technologies: ['Java 25', 'Spring Boot 4', 'Maven'],
    name: 'SawCunhaOS Foundation',
    description:
      'Biblioteca fundacional Java com infraestrutura compartilhada para todos os projetos SCOS: auditoria, masking de PII (LGPD), tratamento de exceções (RFC 9457), idempotência, cache e utilitários.',
    url: 'https://github.com/SawCunhaOS/SawCunhaOS-Foundation'
  },
  {
    technologies: ['Java 25', 'Maven', 'Spring Boot 4'],
    name: 'SawCunhaOS BOM',
    description:
      'Bill of Materials (BOM) que padroniza as versões das dependências e as convenções de build (enforcer, compilador, análise) de todos os projetos SCOS. Não contém código, só governança de dependências. Publicado no Maven Central.',
    url: 'https://github.com/SawCunhaOS/sawcunha-open-system-bom'
  },
  {
    technologies: ['Claude Code', 'BMAD', 'Git'],
    name: 'SCOS Workspace',
    description:
      'Workspace que reúne os repositórios do SCOS lado a lado e centraliza as ferramentas de IA usadas neles: skills do Claude Code, BMAD Method e o scos-map, índice estrutural dos repositórios.',
    url: 'https://github.com/SawCunhaOS/ScosWorkspace'
  }
];
