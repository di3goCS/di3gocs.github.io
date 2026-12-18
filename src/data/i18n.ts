export type LanguageContent = {
  nav: string[];
  heroRole: string;
  heroDescription: string;
  available: string;
  lattes: string;
  email: string;
  sections: { about: string; experience: string; projects: string; stack: string; research: string };
  about: { paragraphs: [string, string]; footer: string };
  trajectory: { title: string; items: string[] }[];
  experiences: {
    company: string;
    role: string;
    period: string;
    summary?: string;
    highlights?: string[];
    techs: string[];
  }[];
  present: string;
  projects: { name: string; description: string; url?: string; technologies: string[]; badge?: string }[];
  stacks: { title: string; items: string[] }[];
  certificationLabel: string;
  certification: string;
  publications: { title: string; venue: string; year: string; url?: string }[];
  publicationsTitle: string;
  awardsTitle: string;
  awards: string[];
  footer: string;
  source: string;
};

const publications = {
  educon: "A Remote CS0 Workshop Based on Peer Learning: Motivation, Engagement and Self-Regulation of Novice Programmers",
  educomp: "Estudantes Ensinando Computação para a Comunidade: Uma Experiência através do TISP",
  cobenge: "Da sala à tela: Para o afastamento social, virtualização do Curso de Inclusão Digital",
  ctrle: "E se nossa oficina não der certo?",
};

export const content: Record<"pt" | "en", LanguageContent> = {
  pt: {
    nav: ["Sobre", "Experiência", "Projetos", "Stack", "Pesquisa"],
    heroRole: "Engenheiro de Software · Educador · Pesquisador",
    heroDescription: "Engenheiro de Software na Embraer · Graduando em Engenharia de Computação (UEFS) · Pesquisador em Educação em Computação.",
    available: "disponível para conversas",
    lattes: "Currículo Lattes",
    email: "Email",
    sections: { about: "Sobre", experience: "Experiência", projects: "Projetos em destaque", stack: "Stack técnica", research: "Publicações & Reconhecimentos" },
    about: {
      paragraphs: [
        "Engenheiro de Software atuando desde 2022 na construção de soluções backend, APIs, microsserviços e sistemas corporativos em nuvem - hoje na Embraer, e anteriormente na Tempest Security Intelligence.",
        "Em paralelo à engenharia, tenho uma trajetória forte em educação em computação: já atuei como instrutor de programação em Python e pesquiso ensino introdutório de programação e uso de IA generativa na aprendizagem. Gosto de unir rigor técnico, arquitetura bem pensada e impacto real em projetos e comunidades.",
      ],
      footer: "UEFS · Engenharia de Computação  |  SENAI · Técnico em Desenvolvimento de Sistemas",
    },
    trajectory: [
      { title: "Formação", items: ["Bacharelado em Engenharia de Computação - UEFS (2018 – 2026)", "Técnico em Desenvolvimento de Sistemas - SENAI (2018 – 2019) · Monitor voluntário"] },
      { title: "Liderança & Extensão", items: ["Diretor-Presidente (2021) e Pós-Júnior - EcompJr", "Bolsista - PET Engenharias UEFS (2020 – 2022)", "Diretor de Finanças - TISP-IEEE-UEFS (2020 – 2021)"] },
    ],
    experiences: [
      { company: "Embraer", role: "Engenheiro de Software", period: "Nov 2025 – Atual", summary: "Atuação no desenvolvimento de soluções backend escaláveis e sistemas corporativos, participando da definição técnica e decisões de arquitetura de projetos.", techs: ["Java", "Python", "PostgreSQL", "AWS", "GCP", "React", "Cloud", "Microsserviços", "Arquitetura"] },
      { company: "Tempest Security Intelligence", role: "Associate Software Engineer", period: "Fev 2023 – Nov 2025", summary: "Desenvolvimento e evolução de sistemas para automação de processos internos e produtos de segurança da informação em arquitetura de microsserviços.", highlights: ["Construção de soluções escaláveis para processamento e monitoramento de grandes volumes de dados.", "Atuação diária com TDD, Pair Programming e definição técnica de atividades junto a stakeholders."], techs: ["Go", "Python", "PostgreSQL", "Docker", "AWS", "React"] },
      { company: "Tempest Security Intelligence", role: "Estagiário de Engenharia de Software", period: "Fev 2022 – Jan 2023", summary: "Apoio no desenvolvimento e manutenção de sistemas internos e aplicações web junto ao time de engenharia.", techs: ["Go", "React"] },
    ],
    present: "Atual",
    projects: [
      { name: "Kd Meu Tema", description: "Plataforma web para sugestão e moderação de temas de TCC em colegiados da UEFS.", url: "https://kd-meu-tema.netlify.app", technologies: ["Node.js", "PostgreSQL"] },
      { name: "Meu Site / Portfólio", description: "Este portfólio, redesenhado em Next.js com foco em tipografia, acessibilidade e exportação estática.", url: "https://github.com/di3goCS/di3gocs.github.io", technologies: ["Next.js", "TypeScript", "Tailwind CSS"] },
      { name: "Covid Municipal", description: "Dashboard municipal de acompanhamento dos dados da pandemia, cocriado com Erick.", url: "https://github.com/covidmunicipal/covid19-dashboard-irara", technologies: ["HTML", "Google Sheets", "Firebase"], badge: "Arquivado · 2020-2021" },
    ],
    stacks: [
      { title: "Backend & Cloud", items: ["Java", "Go", "Python", "Node.js", "PostgreSQL", "Docker", "GCP", "AWS", "C"] },
      { title: "Ensino & Pesquisa", items: ["Python", "Scratch", "LaTeX"] },
      { title: "Web", items: ["TypeScript", "JavaScript", "React", "Next.js", "HTML", "CSS"] },
    ],
    certificationLabel: "Certificação",
    certification: "Google Cloud Certified - Associate Cloud Engineer",
    publications: [
      { title: publications.educon, venue: "IEEE EDUCON", year: "2021", url: "https://www.researchgate.net/publication/351274140_A_Remote_CS0_Workshop_Based_on_Peer_Learning_Motivation_Engagement_and_Self-Regulation_of_Novice_Programmers" },
      { title: publications.educomp, venue: "EDUCOMP", year: "2021", url: "https://sol.sbc.org.br/index.php/educomp/article/view/14482" },
      { title: publications.cobenge, venue: "COBENGE", year: "2020", url: "http://www.abenge.org.br/sis_submetidos.php?acao=abrir&evento=COBENGE20&codigo=COBENGE20_00164_00003181.pdf" },
      { title: publications.ctrle, venue: "Ctrl+e", year: "2020", url: "https://sol.sbc.org.br/index.php/ctrle/article/view/11392" },
    ],
    publicationsTitle: "Publicações",
    awardsTitle: "Reconhecimentos",
    awards: ["1º Lugar - CTF University BTG Pactual (2021)", "1º Lugar - Hackathon Mundo SENAI (2019)", "2º Lugar - Hackathon Mundo SENAI (2018)"],
    footer: "Feito por Diego Silva",
    source: "código-fonte",
  },
  en: {
    nav: ["About", "Experience", "Projects", "Stack", "Research"],
    heroRole: "Software Engineer · Educator · Researcher",
    heroDescription: "Software Engineer at Embraer · Computer Engineering undergraduate (UEFS) · Researcher in Computing Education.",
    available: "open to conversations",
    lattes: "Lattes CV",
    email: "Email",
    sections: { about: "About", experience: "Experience", projects: "Featured Projects", stack: "Technical Stack", research: "Publications & Recognition" },
    about: {
      paragraphs: [
        "Software Engineer working since 2022 on backend solutions, APIs, microservices and cloud-based corporate systems - currently at Embraer, previously at Tempest Security Intelligence.",
        "Alongside engineering, I have a strong background in computing education: I have taught introductory Python programming and conduct research on introductory programming and generative AI in learning. I enjoy combining technical rigor, thoughtful architecture and real impact across projects and communities.",
      ],
      footer: "UEFS · Computer Engineering  |  SENAI · Systems Development Technician",
    },
    trajectory: [
      { title: "Education", items: ["BSc in Computer Engineering - UEFS (2018 – 2026)", "Systems Development Technician - SENAI (2018 – 2019) · Volunteer Teaching Assistant"] },
      { title: "Leadership & Outreach", items: ["President (2021) and Post-Junior Member - EcompJr", "Scholar - PET Engenharias UEFS (2020 – 2022)", "Finance Director - TISP-IEEE-UEFS (2020 – 2021)"] },
    ],
    experiences: [
      { company: "Embraer", role: "Software Engineer", period: "Nov 2025 – Present", summary: "Development of scalable backend solutions and corporate systems, contributing to technical definitions and project architecture decisions.", techs: ["Java", "Python", "PostgreSQL", "AWS", "GCP","React", "Cloud", "Microservices", "Architecture"] },
      { company: "Tempest Security Intelligence", role: "Associate Software Engineer", period: "Feb 2023 – Nov 2025", summary: "Development and evolution of systems for internal process automation and information security products in a microservices architecture.", highlights: ["Built scalable solutions for processing and monitoring large volumes of data.", "Daily work with TDD, Pair Programming and technical planning with stakeholders."], techs: ["Go", "Python", "PostgreSQL", "Docker", "AWS", "React"] },
      { company: "Tempest Security Intelligence", role: "Software Engineering Intern", period: "Feb 2022 – Jan 2023", summary: "Supported development and maintenance of internal systems and web applications with the engineering team.", techs: ["Go", "React"] },
    ],
    present: "Present",
    projects: [
      { name: "Kd Meu Tema", description: "Web platform for proposing and moderating undergraduate thesis topics in UEFS academic committees.", url: "https://kd-meu-tema.netlify.app", technologies: ["Node.js", "PostgreSQL"] },
      { name: "My Website / Portfolio", description: "This portfolio, redesigned in Next.js with a focus on typography, accessibility and static export.", url: "https://github.com/di3goCS/di3gocs.github.io", technologies: ["Next.js", "TypeScript", "Tailwind CSS"] },
      { name: "Covid Municipal", description: "Municipal dashboard for tracking pandemic data, co-created with Erick.", url: "https://github.com/covidmunicipal/covid19-dashboard-irara", technologies: ["HTML", "Google Sheets", "Firebase"], badge: "Archived · 2020-2021" },
    ],
    stacks: [
      { title: "Backend & Cloud", items: ["Java", "Go", "Python", "Node.js", "PostgreSQL", "Docker", "GCP", "AWS", "C"] },
      { title: "Teaching & Research", items: ["Python", "Scratch", "LaTeX"] },
      { title: "Web", items: ["TypeScript", "JavaScript", "React", "Next.js", "HTML", "CSS"] },
    ],
    certificationLabel: "Certification",
    certification: "Google Cloud Certified - Associate Cloud Engineer",
    publications: [
      { title: publications.educon, venue: "IEEE EDUCON", year: "2021", url: "https://www.researchgate.net/publication/351274140_A_Remote_CS0_Workshop_Based_on_Peer_Learning_Motivation_Engagement_and_Self-Regulation_of_Novice_Programmers" },
      { title: publications.educomp, venue: "EDUCOMP", year: "2021", url: "https://sol.sbc.org.br/index.php/educomp/article/view/14482" },
      { title: publications.cobenge, venue: "COBENGE", year: "2020", url: "http://www.abenge.org.br/sis_submetidos.php?acao=abrir&evento=COBENGE20&codigo=COBENGE20_00164_00003181.pdf" },
      { title: publications.ctrle, venue: "Ctrl+e", year: "2020", url: "https://sol.sbc.org.br/index.php/ctrle/article/view/11392" },
    ],
    publicationsTitle: "Publications",
    awardsTitle: "Recognition",
    awards: ["1st Place - CTF University BTG Pactual (2021)", "1st Place - Hackathon Mundo SENAI (2019)", "2nd Place - Hackathon Mundo SENAI (2018)"],
    footer: "Built by Diego Silva",
    source: "source code",
  },
};
