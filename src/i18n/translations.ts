// Dicionários de Internacionalização (Português & Inglês)
// Refatoração MONOFORM Minimalist Architecture + Graphic Design 2026
// Mantém total compatibilidade retroativa para todos os módulos existentes

export type Lang = "pt" | "en";

const pt = {
  meta: {
    title: "Marco Alves — Desenvolvedor Frontend & Digital Designer",
    description: "Portfólio de Marco Alves, desenvolvedor frontend e designer digital. Projetos em React, interfaces web, UX/UI e experiências digitais interativas.",
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
  },

  nav: {
    logo: "MARCO ALVES",
    role: "FRONTEND & DIGITAL EXPERIENCES",
    projects: "Projetos",
    about: "Sobre",
    skills: "Habilidades",
    resume: "Currículo",
    contact: "Contato",
    homeLabel: "Marco Alves — início",
    switchLabel: "Mudar idioma para inglês",
    navigationLabel: "Navegação principal",
    menuOpenLabel: "Abrir menu de navegação",
    menuCloseLabel: "Fechar menu de navegação",
  },

  hero: {
    label: "00 / INTRODUÇÃO",
    location: "BRASIL — 2026",
    status: "DISPONÍVEL PARA PROJETOS",
    chromeHint: "MOVA O CURSOR · ARRASTE",
    name: "MARCO ALVES",
    titleLine1: "DESENVOLVEDOR FRONTEND",
    titleLine2: "& EXPERIÊNCIAS DIGITAIS",
    description:
      "Desenvolvedor especializado em interfaces modernas, design digital e construção de experiências web funcionais, intuitivas e esteticamente precisas.",
    ctaProjects: "Conhecer projetos",
    ctaContact: "Entrar em contato",
    metaItems: [
      { label: "FOCO", value: "UI/UX & Front-End" },
      { label: "STACK", value: "React • TypeScript • Next.js" },
      { label: "VIVÊNCIA", value: "E-commerce & Web Apps" },
      { label: "BASE", value: "Nova Petrópolis — RS" },
    ],
  },

  projects: {
    sectionTag: "01 / TRABALHOS SELECIONADOS",
    title: "Projetos em Destaque",
    subtitle:
      "Apresentação editorial de projetos desenvolvidos com foco em performance, identidade visual e usabilidade.",
    viewProject: "Acessar Projeto",
    label: "PROJETO",
    typeLabel: "TIPO",
    aboutTitle: "SOBRE",
    featuresTitle: "FUNCIONALIDADES EM DESTAQUE",
    toolsTitle: "FERRAMENTAS / CONHECIMENTOS",
    categoryTitle: "CATEGORIA",
    activityTitle: "ATUAÇÃO",
    technologiesTitle: "TECNOLOGIAS",
    technologiesNotListed: "Não especificadas no cadastro atual",
    desktopPending: "Captura real pendente",
    project1: {
      number: "01",
      name: "Imports Alves",
      type: "E-COMMERCE",
      category: "E-COMMERCE & LOJA VIRTUAL",
      description:
        "Loja virtual desenvolvida para comércio e vestuário esportivo. Foco no desenvolvimento da experiência de compra fluida e moderna, catálogo dinâmico de produtos, carrinho responsivo e fluxo de pagamento seguro integrado.",
      features: [
        "Catálogo de produtos dinâmico",
        "Carrinho de compras",
        "Sistema de pedidos",
        "Fluxo de pagamento seguro",
      ],
      tools: ["Next.js", "React", "Supabase", "Tailwind CSS", "Mercado Pago"],
      link: "https://www.importsalves.com.br/",
      alt: "Projeto Imports Alves E-commerce",
    },
    project2: {
      number: "02",
      name: "MBruno Seguros",
      type: "WEBSITE",
      category: "WEBSITE INSTITUCIONAL & SIMULAÇÃO",
      description:
        "Plataforma desenvolvida para corretora de seguros com foco na clareza da identidade visual, usabilidade da interface, facilidade para simulação de seguros e direcionamento ágil para atendimento direto.",
      features: [
        "Simulação de seguros",
        "Identidade visual moderna",
        "Atendimento via WhatsApp",
      ],
      tools: ["UI Design", "Front-end", "Design Responsivo", "UX/UI"],
      link: "https://corretora-mbruno.vercel.app/",
      alt: "Projeto MBruno Seguros",
    },
  },

  about: {
    label: "02 — SOBRE",
    name: "MARCO ALVES",
    focusTitle: "FOCO",
    baseTitle: "BASE",
    baseText: "Brasil — 2026",
    skills: ["LANDING PAGES", "CRIATIVOS", "TRÁFEGO PAGO", "SITES 3D"],
    sectionTag: "02 / SOBRE MIM",
    title: ["EU CRIO", "EXPERIÊNCIAS", "DIGITAIS."],
    titleLine1: "INTERFACES PRECISAS,",
    titleLine2: "EXPERIÊNCIAS QUE CONVERTEM.",
    description:
      "Atuo na criação de interfaces digitais contemporâneas, unindo sensibilidade estética para design minimalista ao rigor técnico de desenvolvimento de software.",
    paragraph1:
      "Atuo na criação de interfaces digitais contemporâneas, unindo sensibilidade estética para design minimalista ao rigor técnico de desenvolvimento de software.",
    paragraph2:
      "Minha trajetória combina o domínio do ecossistema moderno de desenvolvimento frontend (React, TypeScript e Next.js), a gestão prática de e-commerce real e a disciplina metódica adquirida na graduação em Educação Física e extensão em saúde. O resultado é uma atuação pautada em clareza, pontualidade e foco em soluções funcionais.",
    cards: [
      {
        number: "01",
        title: "Tecnologia & Front-end",
        desc: "Desenvolvimento com código limpo, arquitetura modular de componentes, alto desempenho e fidelidade de design.",
      },
      {
        number: "02",
        title: "Experiência do Usuário (UX)",
        desc: "Atenção meticulosa à navegação intuitiva, microinterações fluidas, acessibilidade e responsividade em qualquer dispositivo.",
      },
      {
        number: "03",
        title: "Visão Prática de Negócio",
        desc: "Experiência real como fundador de e-commerce, entendendo na prática como interface e velocidade impactam a conversão.",
      },
    ],
  },

  skills: {
    sectionTag: "03 / CAPACIDADES TÉCNICAS",
    title: "Tecnologia, design e solução de ponta a ponta.",
    subtitle:
      "Desenvolvimento completo, interfaces de alto impacto e experiências digitais que unem desempenho, design e funcionalidade.",
    technologiesLabel: "Tecnologias e ferramentas",
    specialties: [
      {
        number: "01",
        category: "Projetos Full Stack",
        description: "Aplicações web desenvolvidas de ponta a ponta, da interface às integrações e à publicação.",
        capabilities: ["Front-end e back-end", "APIs e integrações", "Bancos de dados", "Autenticação e painéis", "Infraestrutura e publicação"],
        skills: ["React", "TypeScript", "Next.js", "JavaScript (ES6+)", "Node.js", "Supabase", "PostgreSQL", "APIs RESTful", "Mercado Pago", "Git & GitHub", "Vite", "Deploy Vercel", "Clean Code", "Otimização Web"],
      },
      {
        number: "02",
        category: "Landing Pages & Web Design",
        description: "Sites e interfaces pensados para comunicar com clareza, responder bem em qualquer tela e facilitar cada interação.",
        capabilities: ["Landing pages e sites institucionais", "UI/UX e design responsivo", "Animações e microinterações", "Usabilidade e conversão"],
        skills: ["UI/UX Design", "Design Responsivo", "Styled Components", "Tailwind CSS", "HTML5 & CSS3", "Microinterações"],
      },
      {
        number: "03",
        category: "Experiências Interativas",
        description: "Experimentos visuais e componentes interativos que exploram movimento, profundidade e tecnologias web atuais.",
        capabilities: ["Interfaces dinâmicas", "Experiências tridimensionais", "Componentes interativos", "Experimentação visual"],
        skills: ["React", "WebGL", "CSS3", "Sites 3D", "Animação de interface"],
      },
    ],
    honorableLabel: "MENÇÃO HONROSA / PROJETO EXPERIMENTAL",
    honorableTitle: "IA Local — Assistente Inteligente",
    honorableDescription: "Assistente pessoal que conversa com modelos servidos pelo Ollama local e consulta trechos dos arquivos escolhidos pelo usuário.",
    honorableFeatureTitle: "FUNCIONALIDADES DISPONÍVEIS",
    honorableFeatures: [
      "Chat local com respostas em streaming e interrupção",
      "Perfis de uso e seleção dos modelos reportados pelo Ollama",
      "Biblioteca de documentos com busca local em até três trechos por consulta",
      "Histórico local com importação e exportação em JSON",
    ],
    honorableExperimentTitle: "RECURSOS EXPERIMENTAIS",
    honorableExperiments: [
      "REA 6.7.0: análise estática de código selecionado, incluindo projetos JavaScript/Electron",
      "Relatório PE local com metadados, seções, DLLs importadas e strings candidatas",
    ],
    honorableLimitsTitle: "LIMITES E PENDÊNCIAS",
    honorableLimits: [
      "Análise nativa aprofundada de EXE/DLL depende de provedor compatível, indisponível no ambiente verificado",
      "Não identifiquei um módulo de geração de templates de landing pages no código inspecionado",
    ],
    honorableStack: ["Interface · HTML / CSS / JavaScript", "Servidor · Node.js", "Runtime · Ollama local", "REA · 6.7.0", "Modelos · DeepSeek R1 / Qwen*"],
    honorableModelNote: "*O catálogo de modelos é consultado em tempo de execução; a disponibilidade atual não foi confirmada porque o serviço local estava parado.",
    honorableImageLabel: "APRESENTAÇÃO VISUAL PROVISÓRIA",
    honorableImagePending: "Captura real do projeto ainda não disponível",
    honorableImageHint: "A interface local não estava em execução para gerar uma captura nesta revisão.",
    honorableWindowLabel: "ÍRIS · IA LOCAL",
    localLabel: "Execução local",
  },

  resume: {
    sectionTag: "04 / CURRÍCULO PROFISSIONAL",
    title: "Currículo",
    subtitle:
      "Acesse o documento completo em formato PDF estruturado no padrão ATS com histórico detalhado de experiências, projetos e formação acadêmica.",
    downloadButton: "Baixar currículo",
    viewButton: "Visualizar no navegador",
    badge: "PDF • Padrão ATS • Pronto para download",
    infoText:
      "Desenvolvedor Full-Stack, Gestor de E-commerce e graduando em Educação Física.",
  },

  contact: {
    sectionTag: "05 / CONTATO",
    titleLine1: "VAMOS CRIAR",
    titleLine2: "ALGO MARCANTE?",
    subtitle:
      "Disponível para novos projetos, desenvolvimento de interfaces digitais e parcerias profissionais. Fique à vontade para me contatar.",
    primaryButton: "Iniciar conversa no WhatsApp",
    email: "alvesbmarco@gmail.com",
    whatsapp: "+55 (54) 99705-3527",
    whatsappLink: "https://wa.me/54997053527",
    linkedin: "linkedin.com/in/omarcoalvess",
    linkedinLink: "https://linkedin.com/in/omarcoalvess",
    github: "github.com/omarcoalvess",
    githubLink: "https://github.com/omarcoalvess",
    location: "Nova Petrópolis — RS, Brasil",
    emailLabel: "E-mail",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    baseLabel: "Base",
    whatsappAriaLabel: "Iniciar conversa no WhatsApp",
    linkedinAriaLabel: "Perfil de Marco Alves no LinkedIn",
    githubAriaLabel: "Perfil de Marco Alves no GitHub",
    emailAriaPrefix: "Enviar e-mail para",
  },

  footer: {
    name: "MARCO ALVES",
    tagline: "Desenvolvimento Frontend & Interfaces Digitais",
    thanks: "Obrigado.",
    contactTitle: "* CONTATO *",
    email: "EMAIL",
    instagram: "INSTAGRAM",
    linkedin: "LINKEDIN",
    copyright: "© 2026 Marco Alves. Todos os direitos reservados.",
    backToTop: "Voltar ao topo ↑",
    backToTopLabel: "Voltar ao topo da página",
  },

  // Chaves de compatibilidade para componentes herdados
  header: {
    switchLabel: "Mudar idioma para inglês",
    date: "2026",
    subtitle: "Desenvolvimento criativo",
    portfolioLabel: "PORTFOLIO — 01",
    name: "MARCO ALVES",
    jobFrontend: "DESENVOLVEDOR FRONT-END",
    jobTraffic: "GESTOR DE TRÁFEGO",
    roles: ["Desenvolvedor", "Design Digital", "Criativos"],
    bigTitle: "Portfolio",
  },

  marquee: [
    "Desenvolvimento front-end",
    "Criativos",
    "Interfaces Digitais",
    "Performance Web",
  ],

  marquees: {
    heroItems: ["Desenvolvimento Front-end", "UI/UX Design", "Sites 3D", "Criativos Digitais", "Desenvolvimento Web", "Experiências Interativas"],
    closingItems: ["Criatividade", "Tecnologia", "Design", "Desenvolvimento", "Inovação", "Experiências Digitais"],
    heroLabel: "Especialidades",
    closingLabel: "Criatividade e tecnologia",
    separator: "✦",
  },

  services: {
    label: "03 — SERVIÇOS",
    title: ["O QUE EU", "POSSO CRIAR."],
    items: [
      {
        title: "LANDING PAGES",
        description:
          "Páginas desenvolvidas para apresentar marcas, produtos e serviços com clareza, personalidade e foco na experiência.",
      },
      {
        title: "APLICAÇÕES WEB",
        description:
          "Interfaces completas e responsivas desenvolvidas em React, Next.js e TypeScript com alta performance.",
      },
      {
        title: "DESIGN DE INTERFACE",
        description:
          "Experiências digitais desenhadas com precisão tipográfica, espaçamento elegante e atenção a cada detalhe.",
      },
    ],
  },

  cta: {
    label: "05 — COMEÇAR UMA PARCERIA",
    tagline: "VAMOS TRABALHAR",
    title: ["Tem um", "projeto", "em mente?"],
    text: "Landing pages, experiências digitais e interfaces pensadas para transformar ideias em projetos visualmente marcantes.",
    button: "INICIAR UM PROJETO",
  },
};

export type Dict = typeof pt;

const en: Dict = {
  meta: {
    title: "Marco Alves — Frontend Developer & Digital Designer",
    description: "Portfolio of Marco Alves, frontend developer and digital designer. Selected work in React, web interfaces, UX/UI and interactive digital experiences.",
    htmlLang: "en",
    ogLocale: "en_US",
  },

  nav: {
    logo: "MARCO ALVES",
    role: "FRONTEND & DIGITAL EXPERIENCES",
    projects: "Projects",
    about: "About",
    skills: "Skills",
    resume: "Resume",
    contact: "Contact",
    homeLabel: "Marco Alves — home",
    switchLabel: "Switch language to Portuguese",
    navigationLabel: "Primary navigation",
    menuOpenLabel: "Open navigation menu",
    menuCloseLabel: "Close navigation menu",
  },

  hero: {
    label: "00 / INTRODUCTION",
    location: "BRAZIL — 2026",
    status: "AVAILABLE FOR WORK",
    chromeHint: "MOVE CURSOR · DRAG",
    name: "MARCO ALVES",
    titleLine1: "FRONTEND DEVELOPER",
    titleLine2: "& DIGITAL EXPERIENCES",
    description:
      "Developer specializing in modern interfaces, digital design, and building functional, intuitive, and aesthetically precise web experiences.",
    ctaProjects: "Explore projects",
    ctaContact: "Get in touch",
    metaItems: [
      { label: "FOCUS", value: "UI/UX & Front-End" },
      { label: "STACK", value: "React • TypeScript • Next.js" },
      { label: "BACKGROUND", value: "E-commerce & Web Apps" },
      { label: "BASE", value: "Nova Petrópolis — Brazil" },
    ],
  },

  projects: {
    sectionTag: "01 / SELECTED WORKS",
    title: "Featured Projects",
    subtitle:
      "Editorial presentation of projects built with a commitment to performance, visual identity, and usability.",
    viewProject: "Visit Project",
    label: "PROJECT",
    typeLabel: "TYPE",
    aboutTitle: "ABOUT",
    featuresTitle: "FEATURED HIGHLIGHTS",
    toolsTitle: "TOOLS / TECHNOLOGIES",
    categoryTitle: "CATEGORY",
    activityTitle: "SCOPE",
    technologiesTitle: "TECHNOLOGIES",
    technologiesNotListed: "Not specified in the current project details",
    desktopPending: "Real desktop capture needed",
    project1: {
      number: "01",
      name: "Imports Alves",
      type: "E-COMMERCE",
      category: "E-COMMERCE & ONLINE STORE",
      description:
        "Modern online store built for sports merchandise and apparel. Focused on delivering a seamless shopping experience, dynamic product catalog, responsive cart flow, and secure payment integration.",
      features: [
        "Dynamic product catalog",
        "Shopping cart",
        "Order management system",
        "Secure payment flow",
      ],
      tools: ["Next.js", "React", "Supabase", "Tailwind CSS", "Mercado Pago"],
      link: "https://www.importsalves.com.br/",
      alt: "Imports Alves E-commerce Project",
    },
    project2: {
      number: "02",
      name: "MBruno Seguros",
      type: "WEBSITE",
      category: "INSTITUTIONAL WEBSITE & QUOTING",
      description:
        "Digital platform built for an insurance broker with an emphasis on crisp brand identity, interface clarity, streamlined insurance quoting, and immediate connection to direct support channels.",
      features: [
        "Insurance quoting",
        "Modern visual identity",
        "WhatsApp integration",
      ],
      tools: ["UI Design", "Front-end", "Responsive Design", "UX/UI"],
      link: "https://corretora-mbruno.vercel.app/",
      alt: "MBruno Seguros Project",
    },
  },

  about: {
    label: "02 — ABOUT",
    name: "MARCO ALVES",
    focusTitle: "FOCUS",
    baseTitle: "BASE",
    baseText: "Brazil — 2026",
    skills: ["LANDING PAGES", "CREATIVES", "PAID TRAFFIC", "3D WEBSITES"],
    sectionTag: "02 / ABOUT ME",
    title: ["I CREATE", "DIGITAL", "EXPERIENCES."],
    titleLine1: "PRECISE INTERFACES,",
    titleLine2: "HIGH-CONVERTING EXPERIENCES.",
    description:
      "I create contemporary digital interfaces, fusing minimalist design sensibilities with software engineering precision.",
    paragraph1:
      "I create contemporary digital interfaces, fusing minimalist design sensibilities with software engineering precision.",
    paragraph2:
      "My background brings together mastery of the modern front-end ecosystem (React, TypeScript, Next.js), hands-on operational leadership of an active e-commerce store, and the analytical discipline from my Physical Education and health extension degree. This yields clarity, reliability, and pragmatic technical execution.",
    cards: [
      {
        number: "01",
        title: "Technology & Front-End",
        desc: "Clean-code development, modular components, high-speed rendering, and faithful design fidelity.",
      },
      {
        number: "02",
        title: "User Experience (UX)",
        desc: "Meticulous care for intuitive navigation, subtle micro-interactions, accessibility, and multi-device fluidity.",
      },
      {
        number: "03",
        title: "Commercial Acumen",
        desc: "Real founder experience managing an online store, understanding firsthand how interface speed drives conversion.",
      },
    ],
  },

  skills: {
    sectionTag: "03 / TECHNICAL CAPABILITIES",
    title: "Technology, design and end-to-end solutions.",
    subtitle:
      "End-to-end development, high-impact interfaces and digital experiences combining performance, design and functionality.",
    technologiesLabel: "Technologies and tools",
    specialties: [
      {
        number: "01",
        category: "Full Stack Projects",
        description: "End-to-end web applications, from interfaces to integrations and deployment.",
        capabilities: ["Front-end and back-end", "APIs and integrations", "Databases", "Authentication and dashboards", "Infrastructure and deployment"],
        skills: ["React", "TypeScript", "Next.js", "JavaScript (ES6+)", "Node.js", "Supabase", "PostgreSQL", "RESTful APIs", "Mercado Pago", "Git & GitHub", "Vite", "Vercel Deploy", "Clean Code", "Web Performance"],
      },
      {
        number: "02",
        category: "Landing Pages & Web Design",
        description: "Websites and interfaces designed to communicate clearly, adapt to every screen and make each interaction intuitive.",
        capabilities: ["Landing pages and institutional sites", "UI/UX and responsive design", "Animations and micro-interactions", "Usability and conversion"],
        skills: ["UI/UX Design", "Responsive Design", "Styled Components", "Tailwind CSS", "HTML5 & CSS3", "Micro-interactions"],
      },
      {
        number: "03",
        category: "Interactive Experiences",
        description: "Visual experiments and interactive components exploring motion, depth and modern web technology.",
        capabilities: ["Dynamic interfaces", "Three-dimensional experiences", "Interactive components", "Visual experimentation"],
        skills: ["React", "WebGL", "CSS3", "3D Websites", "Interface animation"],
      },
    ],
    honorableLabel: "HONORABLE MENTION / EXPERIMENTAL PROJECT",
    honorableTitle: "Local AI — Intelligent Assistant",
    honorableDescription: "A personal assistant that chats with models served by local Ollama and can retrieve excerpts from files selected by the user.",
    honorableFeatureTitle: "AVAILABLE FEATURES",
    honorableFeatures: [
      "Local chat with streaming responses and interruption",
      "Usage profiles and selection of models reported by Ollama",
      "Document library with local search across up to three excerpts per query",
      "Local history with JSON import and export",
    ],
    honorableExperimentTitle: "EXPERIMENTAL FEATURES",
    honorableExperiments: [
      "REA 6.7.0: static analysis of selected code, including JavaScript/Electron projects",
      "Local PE report with metadata, sections, imported DLLs and candidate strings",
    ],
    honorableLimitsTitle: "LIMITS AND OPEN ITEMS",
    honorableLimits: [
      "Deeper native EXE/DLL analysis depends on a compatible provider, unavailable in the checked environment",
      "No landing-page template generation module was identified in the inspected code",
    ],
    honorableStack: ["Interface · HTML / CSS / JavaScript", "Server · Node.js", "Runtime · Local Ollama", "REA · 6.7.0", "Models · DeepSeek R1 / Qwen*"],
    honorableModelNote: "*The model catalog is queried at runtime; current availability was not confirmed because the local service was stopped.",
    honorableImageLabel: "TEMPORARY VISUAL PLACEHOLDER",
    honorableImagePending: "A real project screenshot is not available yet",
    honorableImageHint: "The local interface was not running to capture in this review.",
    honorableWindowLabel: "ÍRIS · LOCAL AI",
    localLabel: "Runs locally",
  },

  resume: {
    sectionTag: "04 / PROFESSIONAL RESUME",
    title: "Resume",
    subtitle:
      "Access the complete ATS-standard PDF document with full professional background, project history, and academic education.",
    downloadButton: "Download resume",
    viewButton: "View in browser",
    badge: "PDF • ATS Standard • Ready for download",
    infoText:
      "Full-Stack Developer, E-commerce Manager and Physical Education undergraduate.",
  },

  contact: {
    sectionTag: "05 / CONTACT",
    titleLine1: "LET'S BUILD",
    titleLine2: "SOMETHING REMARKABLE?",
    subtitle:
      "Available for new projects, digital interface development, and professional partnerships. Feel free to reach out directly.",
    primaryButton: "Start a conversation on WhatsApp",
    email: "alvesbmarco@gmail.com",
    whatsapp: "+55 (54) 99705-3527",
    whatsappLink: "https://wa.me/54997053527",
    linkedin: "linkedin.com/in/omarcoalvess",
    linkedinLink: "https://linkedin.com/in/omarcoalvess",
    github: "github.com/omarcoalvess",
    githubLink: "https://github.com/omarcoalvess",
    location: "Nova Petrópolis — RS, Brazil",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    baseLabel: "Based in",
    whatsappAriaLabel: "Start a WhatsApp conversation",
    linkedinAriaLabel: "Marco Alves on LinkedIn",
    githubAriaLabel: "Marco Alves on GitHub",
    emailAriaPrefix: "Send email to",
  },

  footer: {
    name: "MARCO ALVES",
    tagline: "Frontend Development & Digital Interfaces",
    thanks: "Thank you.",
    contactTitle: "* CONTACT ME *",
    email: "EMAIL",
    instagram: "INSTAGRAM",
    linkedin: "LINKEDIN",
    copyright: "© 2026 Marco Alves. All rights reserved.",
    backToTop: "Back to top ↑",
    backToTopLabel: "Back to the top of the page",
  },

  // Backward compatibility keys
  header: {
    switchLabel: "Switch language to Portuguese",
    date: "2026",
    subtitle: "Creative development",
    portfolioLabel: "PORTFOLIO — 01",
    name: "MARCO ALVES",
    jobFrontend: "FRONT-END DEVELOPER",
    jobTraffic: "PAID TRAFFIC MANAGER",
    roles: ["Developer", "Digital Design", "Creatives"],
    bigTitle: "Portfolio",
  },

  marquee: [
    "Front-end development",
    "Creatives",
    "Digital Interfaces",
    "Web Performance",
  ],

  marquees: {
    heroItems: ["Front-end Development", "UI/UX Design", "3D Websites", "Digital Creatives", "Web Development", "Interactive Experiences"],
    closingItems: ["Creativity", "Technology", "Design", "Development", "Innovation", "Digital Experiences"],
    heroLabel: "Specialties",
    closingLabel: "Creativity and technology",
    separator: "✦",
  },

  services: {
    label: "03 — SERVICES",
    title: ["WHAT I", "CAN CREATE."],
    items: [
      {
        title: "LANDING PAGES",
        description:
          "Pages built to present brands, products and services with clarity, personality and a focus on experience.",
      },
      {
        title: "WEB APPLICATIONS",
        description:
          "Responsive, high-performance interfaces engineered with React, Next.js and TypeScript.",
      },
      {
        title: "INTERFACE DESIGN",
        description:
          "Digital experiences crafted with precise typography, elegant spacing and meticulous care.",
      },
    ],
  },

  cta: {
    label: "05 — START A PARTNERSHIP",
    tagline: "LET'S WORK TOGETHER",
    title: ["Got a", "project", "in mind?"],
    text: "Landing pages, digital experiences and interfaces designed to turn ideas into visually striking projects.",
    button: "START A PROJECT",
  },
};

export const translations: Record<Lang, Dict> = {
  pt,
  en,
};
