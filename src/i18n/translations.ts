// Dicionários de Internacionalização (Português & Inglês)
// Refatoração MONOFORM Minimalist Architecture + Graphic Design 2026
// Mantém total compatibilidade retroativa para todos os módulos existentes

export type Lang = "pt" | "en";

const pt = {
  meta: {
    title: "Marco Alves — Desenvolvedor Frontend",
    description: "Portfólio de Marco Alves, desenvolvedor frontend. Projetos web, experiências digitais e criativos para social media.",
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
    eyebrow: "01 // ENGENHARIA DE SOFTWARE & PRODUTO",
    firstName: "Marco",
    lastName: "Alves",
    subtitle:
      "Desenvolvedor Full-Stack focado em produtos digitais e engenharia de software sólida.",
    complement:
      "Construindo aplicações web completas, interfaces responsivas e automações práticas de ponta a ponta.",
    ctaProjects: "Explorar Projetos",
    ctaResume: "Ver Currículo",
    location: "Nova Petrópolis, RS • Brasil",
    status: "Disponível para projetos",
    dioramaCaption: "360° LIVRE · ARRASTE PARA GIRAR",
    resetAngleLabel: "Resetar ângulo",
    dioramaFallbackAlt:
      "Diorama 3D isométrico do espaço de trabalho de Marco Alves com notebook, monitor e café",
  },

  tableOfContents: {
    sectionTag: "SUMÁRIO · TABLE OF CONTENTS",
    title: "Índice",
    subtitle: "Selecione uma pasta para ir direto ao estudo de caso ou explorar as seções do portfólio.",
    wipBadge: "Em breve",
    labBadge: "Lab · Externo",
    folders: {
      rota: {
        number: "01",
        title: "Rota",
        subtitle: "SaaS • Logística & Rotas",
        ariaLabel: "Ir para o projeto 01: Rota",
      },
      upcoming: {
        number: "02",
        title: "Nova SaaS B2C",
        subtitle: "Em desenvolvimento • Assinatura",
        ariaLabel: "Ir para o slot 02 da seção de projetos",
      },
      lab: {
        number: "03",
        title: "Código & Lab",
        subtitle: "GitHub • Repositórios",
        ariaLabel: "Abrir perfil do GitHub de Marco Alves em nova aba",
      },
    },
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
    liveBadge: "ONLINE",
    privateRepoNote: "Código-fonte privado",
    authorStampLabel: "Selo de autoria · Marco",
    project1: {
      number: "01",
      shortName: "Rota",
      name: "Rota",
      type: "SaaS Web / Mobile (B2C & B2B)",
      category: "Micro SaaS • Plataforma de Viagens (B2C & B2B)",
      pitch: "Planejamento inteligente de viagens que conecta viajantes e agências em um único ecossistema.",
      description:
        "Micro SaaS desenvolvida de ponta a ponta para transformar a organização de viagens. A Rota reúne descoberta de destinos no Atlas, estruturação guiada de roteiros, logística de conexões e transportes, além de uma demonstração comercial dedicada para agências de turismo.",
      features: [
        "Planejamento estruturado de roteiros (destino, conexões e logística de transporte)",
        "Módulo Atlas para explorar destinos e acessar ferramentas de apoio ao viajante",
        "Ambiente B2B com fluxo dedicado e demo interativa para agências de viagens",
        "Interface responsiva de alta conversão, identidade off-white e roxo índigo, e tipografia editorial",
      ],
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
      link: "https://rota-viagens-marco.vercel.app/",
      alt: "Rota — plataforma de viagens e roteiros inteligentes, desktop e mobile",
      section1Marker: "[1] Rota",
      specs: [
        { label: "Tipo", value: "SaaS Web / Mobile (B2C & B2B)" },
        { label: "Stack", value: "Next.js, React, TypeScript, Tailwind CSS" },
        { label: "Arquitetura", value: "App Router, Módulo Atlas e Fluxo B2B para Agências" },
        { label: "Escopo", value: "Engenharia Full-Stack e Deploy (Vercel)" },
        { label: "Status", value: "Em produção • Repositório privado", isStatus: true },
      ],
      section2Marker: "[2] Tese, Fluxo & Solução",
      ideaHeading: "Como nasceu a ideia",
      ideaBody:
        "Montar um roteiro completo costuma exigir dezenas de abas abertas, planilhas soltas e retrabalho para agências. A Rota nasceu para concentrar tudo em um fluxo claro: escolher o destino no Atlas, organizar conexões e transportes em etapas objetivas e entregar uma vitrine interativa pronta para conversão B2C e B2B.",
      pillars: [
        {
          icon: "route",
          title: "Roteiros Guiados",
          description: "Etapas claras para destino, conexões e transporte sem atrito visual.",
        },
        {
          icon: "compass",
          title: "Módulo Atlas",
          description: "Exploração curada de destinos com ferramentas práticas para o viajante.",
        },
        {
          icon: "building",
          title: "Fluxo B2B Agências",
          description: "Demonstração dedicada para agências estruturarem viagens comerciais.",
        },
      ],
      section3Marker: "[3] Cuidados & Prontidão",
      careHeading: "Segurança, privacidade e foco no usuário",
      careBody:
        "Construída pensando em quem planeja no dia a dia: dados tratados com respeito às diretrizes da LGPD, preferências de viagem isoladas com clareza, validação consistente nas rotas da aplicação e interface estável para rodar liso tanto no desktop quanto no celular.",
      liveCtaLabel: "Acessar Rota Live",
      previewLabels: {
        phone: "Fluxo Mobile · Viajante",
        desktop: "Plataforma Principal",
        tablet: "Painel de Roteiro · Lisboa",
        mobile: "Responsivo Real",
      },
      mobileShowcaseCaption: {
        tag: "INTERFACE MOBILE",
        description: "Planejamento de roteiros, mapa interativo, documentos de viagem e tradutor de bolso.",
      },
    },
    project2: {
      number: "02",
      shortName: "Nova SaaS B2C",
      name: "Nova SaaS B2C",
      type: "SaaS B2C por assinatura",
      category: "CAPTAÇÃO ORGÂNICA & ASSINATURA",
      pitch: "Um produto digital em desenvolvimento, pensado para transformar descoberta orgânica em crescimento recorrente.",
      description:
        "Este espaço está reservado para a próxima SaaS B2C: uma experiência de assinatura com foco em captação orgânica. A estrutura do estudo de caso já está pronta para receber conteúdo, telas e resultados do lançamento.",
      features: [
        "Aquisição orgânica como parte central da experiência",
        "Jornada de descoberta, ativação e assinatura",
        "Interface mobile-first orientada a produto",
      ],
      tools: ["Stack do produto a definir"],
      link: "#nova-saas-b2c",
      alt: "Prévia reservada para a nova SaaS B2C",
      section1Marker: "[1] Nova SaaS B2C",
      specs: [
        { label: "Tipo", value: "SaaS B2C por assinatura" },
        { label: "Stack", value: "A definir para o produto" },
        { label: "Arquitetura", value: "Captação orgânica, ativação e recorrência" },
        { label: "Escopo", value: "Produto e engenharia full-stack" },
        { label: "Status", value: "Em desenvolvimento • slot reservado" },
      ],
      section2Marker: "[2] Tese, Fluxo & Solução",
      ideaHeading: "Um produto em preparação",
      ideaBody:
        "A proposta é construir uma SaaS B2C que conecte conteúdo orgânico a uma jornada clara de descoberta e assinatura. Os detalhes do problema, do fluxo e da solução serão apresentados quando o produto estiver pronto para lançamento.",
      pillars: [
        {
          icon: "compass",
          title: "Descoberta orgânica",
          description: "Conteúdo e experiência preparados para atrair pessoas com intenção real.",
        },
        {
          icon: "route",
          title: "Ativação simples",
          description: "Uma jornada objetiva para levar da primeira visita ao valor do produto.",
        },
        {
          icon: "sliders",
          title: "Assinatura B2C",
          description: "Estrutura recorrente a ser detalhada junto com o lançamento.",
        },
      ],
      section3Marker: "[3] Cuidados & Prontidão",
      careHeading: "Estrutura reservada para o lançamento",
      careBody:
        "Privacidade, segurança, estabilidade e uma experiência clara farão parte da preparação do produto. Os detalhes técnicos e as telas reais serão publicados quando a SaaS estiver pronta.",
      liveCtaLabel: "Em desenvolvimento",
      previewLabels: {
        phone: "Prévia mobile reservada",
        desktop: "Prévia da plataforma",
        tablet: "Painel em desenvolvimento",
        mobile: "Experiência mobile em breve",
      },
      previewPlaceholder: {
        label: "Slot reservado",
        description: "Captação orgânica • assinatura B2C",
      },
      placeholderStatus: "Conteúdo e telas chegam no lançamento",
    },
  },

  about: {
    label: "02 — SOBRE",
    name: "MARCO ALVES",
    focusTitle: "FOCO",
    baseTitle: "BASE",
    baseText: "Brasil — 2026",
    skills: ["LANDING PAGES", "CRIATIVOS", "TRÁFEGO PAGO", "SITES 3D"],
    sectionTag: "BIOGRAFIA & REPERTÓRIO",
    title: ["EU CRIO", "EXPERIÊNCIAS", "DIGITAIS."],
    titleLine1: "PESSOAS NO CENTRO,",
    titleLine2: "TECNOLOGIA COM PROPÓSITO.",
    description:
      "Desenvolvedor Full-Stack focado em produtos digitais rápidos e engenharia de software sólida.",
    paragraph1:
      "Desenvolvedor Full-Stack focado em construir produtos digitais rápidos e arquitetura sólida.",
    paragraph2:
      "Utilizo a Inteligência Artificial para acelerar entregas, nunca como substituta do domínio técnico — minha base vem da prática de programação anterior à popularização dessas ferramentas. Criar uma interface bonita em minutos ficou fácil; o diferencial está em entregar sistemas seguros, realmente responsivos e sem falhas ocultas que comprometem projetos feitos sem engenharia.",
    comparison: {
      title: "Gerado no piloto automático vs. engenharia assistida por IA",
      subtitle:
        "A IA acelera a execução. Segurança, arquitetura e experiência mobile continuam exigindo decisões técnicas.",
      generic: {
        badge: "Padrão Genérico • Risco Crítico",
        title: "Projeto gerado apenas por IA",
        items: [
          {
            title: "Chaves e credenciais expostas",
            description: "Secrets e tokens vazados no código-fonte ou client-side.",
          },
          {
            title: "Rotas e painéis sem proteção",
            description: "Caminhos vulneráveis e falta de autorização no servidor.",
          },
          {
            title: "Banco de dados sem isolamento",
            description: "Falta de permissões granulares e vulnerabilidade a injeções.",
          },
          {
            title: "Validação só no navegador",
            description: "Regras de negócio contornáveis por requisições diretas.",
          },
          {
            title: "APIs e webhooks abertos",
            description: "Falta de rate limiting e endpoints expostos a abusos.",
          },
          {
            title: "Mobile quebrado e visual de template",
            description: "Quebras de layout e falhas de usabilidade em smartphones.",
          },
        ],
      },
      engineered: {
        badge: "Engenharia Real • Arquitetura Blindada",
        title: "Engenharia assistida por IA",
        items: [
          {
            title: "Gestão estrita de segredos",
            description: "Variáveis de ambiente isoladas e segredos protegidos fora do código-fonte.",
          },
          {
            title: "Controle de acesso rigoroso",
            description: "Middlewares de proteção e autorização rigorosa no backend.",
          },
          {
            title: "Banco de dados protegido",
            description: "Modelagem relacional clara e permissões granulares por usuário.",
          },
          {
            title: "Validação no servidor e APIs seguras",
            description: "Regras validadas no backend, CORS restrito e webhooks seguros.",
          },
          {
            title: "Mobile-first e responsividade real",
            description: "Layout fluido, sem overflow horizontal e com boa usabilidade mobile.",
          },
          {
            title: "Identidade própria e performance",
            description: "Design autoral, paginação eficiente e carregamento otimizado.",
          },
        ],
      },
    },
    cards: [
      {
        number: "01",
        title: "Tecnologia & Front-end",
        desc: "Desenvolvimento com código limpo, arquitetura modular de componentes, alto desempenho e fidelidade de design.",
      },
      {
        number: "02",
        title: "Desenvolvimento Front-end",
        desc: "Implementação de interfaces responsivas, componentes reutilizáveis e interações funcionais em diferentes dispositivos.",
      },
      {
        number: "03",
        title: "Visão Prática de Negócio",
        desc: "Experiência real como fundador de e-commerce, entendendo na prática como interface e velocidade impactam a conversão.",
      },
    ],
  },

  skills: {
    sectionTag: "SKILLS & REPERTÓRIO",
    title: "O que eu trago pra mesa",
    buildTitle: "O que eu construo",
    buildItems: [
      { icon: "layers", label: "Aplicações Web & SaaS (B2C)" },
      { icon: "smartphone", label: "Interfaces Responsivas (mobile-first)" },
      { icon: "cpu", label: "Arquitetura enxuta & baixo custo" },
      { icon: "sparkles", label: "Automação & fluxos com IA" },
      { icon: "card", label: "E-commerce & pagamentos" },
    ],
    stackTitle: "Stack & Ferramentas",
    stackItems: [
      { name: "Next.js / React", level: 92 },
      { name: "TypeScript / JS", level: 90 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Node.js / SQLite / PostgreSQL", level: 82 },
      { name: "Python / Streamlit", level: 78 },
      { name: "Git / Vercel / Cloudflare", level: 88 },
    ],
    languagesTitle: "Idiomas",
    languages: [
      { name: "Português", level: "Nativo" },
      { name: "Inglês", level: "Intermediário" },
      { name: "Alemão", level: "Pouco contato" },
    ],
    otherTitle: "Outras Skills & Inspirações",
    otherItems: [
      "Visão de produto",
      "Simplicidade & execução rápida",
      "Atenção a detalhes",
      "Resolução prática de problemas",
    ],
    inspireTitle: "Fora da Tela",
    inspireItems: [
      "Esportes",
      "Futebol & camisas retro/streetwear",
      "Trilhas & mochilão",
      "Jogos online",
    ],
  },

  resume: {
    sectionTag: "04 / CURRÍCULO PROFISSIONAL",
    title: "Currículo",
    subtitle:
      "Acesse o documento completo em formato PDF estruturado no padrão ATS com histórico detalhado de experiências, projetos e formação acadêmica.",
    downloadButton: "Baixar currículo",
    viewButton: "Visualizar no navegador",
    badge: "PDF • Padrão ATS • Pronto para download",
    infoText: "Desenvolvedor Full-Stack & Micro SaaS",
    pdfLabel: "Currículo.pdf",
    educationLabel: "Formação",
    educationSub: "Base técnica & produto",
    experienceLabel: "Experiência",
    experienceSub: "Full-Stack • B2C & B2B",
    folderStamp: "DOSSIÊ · MARCO ALVES",
    folderHint: "Passe o cursor ou toque na maleta para puxar os documentos",
  },

  contact: {
    sectionTag: "05 / CONTATO",
    headline: "OBRIGADO POR CHEGAR ATÉ AQUI",
    editorialBridge: "e não deixe de",
    callout: "ENTRAR EM CONTATO",
    nokiaAlt: "Ilustração retrô em estilo editorial do celular Nokia 3310",
    email: "alvesbmarco@gmail.com",
    emailLabel: "E-mail",
    copyButton: "Copiar",
    copiedFeedback: "Copiado!",
    linkedin: "www.linkedin.com/in/omarcolvess",
    linkedinLink: "https://www.linkedin.com/in/omarcolvess",
    linkedinLabel: "LinkedIn",
    github: "github.com/alvesmarcola",
    githubLink: "https://github.com/alvesmarcola",
    githubLabel: "GitHub",
    availabilityNote: "Aberto para projetos, parcerias técnicas e oportunidades Full-Stack.",
    location: "Nova Petrópolis, RS • Brasil",
    emailAriaPrefix: "Enviar e-mail para",
    copyEmailAriaLabel: "Copiar endereço de e-mail alvesbmarco@gmail.com",
    linkedinAriaLabel: "Perfil de Marco Alves no LinkedIn",
    githubAriaLabel: "Perfil de Marco Alves no GitHub",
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
    heroItems: ["Desenvolvimento Front-end", "Sites 3D", "Desenvolvimento Web", "Social Media", "Criativos Digitais", "Experiências Interativas"],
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
    text: "Landing pages, experiências digitais e criativos pontuais para social media, com desenvolvimento visualmente marcante.",
    button: "INICIAR UM PROJETO",
  },
};

export type Dict = typeof pt;

const en: Dict = {
  meta: {
    title: "Marco Alves — Frontend Developer",
    description: "Portfolio of Marco Alves, frontend developer. Web projects, digital experiences, and creative assets for social media.",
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
    eyebrow: "01 // SOFTWARE ENGINEERING & PRODUCT",
    firstName: "Marco",
    lastName: "Alves",
    subtitle:
      "Full-Stack Developer focused on digital products and solid software engineering.",
    complement:
      "Building complete web applications, responsive interfaces, and practical end-to-end automations.",
    ctaProjects: "Explore Projects",
    ctaResume: "View Resume",
    location: "Nova Petrópolis, RS • Brazil",
    status: "Available for projects",
    dioramaCaption: "FREE 360° · DRAG TO ROTATE",
    resetAngleLabel: "Reset angle",
    dioramaFallbackAlt:
      "Isometric 3D workspace diorama of Marco Alves with laptop, monitor, and coffee",
  },

  tableOfContents: {
    sectionTag: "TABLE OF CONTENTS",
    title: "Index",
    subtitle: "Select a folder to jump to a case study or explore the portfolio sections.",
    wipBadge: "Soon",
    labBadge: "Lab · External",
    folders: {
      rota: {
        number: "01",
        title: "Rota",
        subtitle: "SaaS • Logistics & Routes",
        ariaLabel: "Jump to project 01: Rota",
      },
      upcoming: {
        number: "02",
        title: "New B2C SaaS",
        subtitle: "In development • Subscription",
        ariaLabel: "Jump to slot 02 in the projects section",
      },
      lab: {
        number: "03",
        title: "Code & Lab",
        subtitle: "GitHub • Repositories",
        ariaLabel: "Open Marco Alves GitHub profile in a new tab",
      },
    },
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
    liveBadge: "LIVE",
    privateRepoNote: "Private repository",
    authorStampLabel: "Authored by Marco",
    project1: {
      number: "01",
      shortName: "Rota",
      name: "Rota",
      type: "Web / Mobile SaaS (B2C & B2B)",
      category: "Micro SaaS • Travel Platform (B2C & B2B)",
      pitch: "Smart travel planning connecting travelers and tourism agencies inside a single ecosystem.",
      description:
        "An end-to-end Micro SaaS built to transform how trips are organized. Rota combines destination discovery in Atlas, guided itinerary structuring, connection and transport logistics, and a dedicated commercial demo for travel agencies.",
      features: [
        "Structured itinerary planning for destinations, connections, and transport logistics",
        "Atlas module for exploring destinations and traveler support tools",
        "Dedicated B2B experience and interactive demo for travel agencies",
        "Responsive, conversion-focused interface with an off-white and indigo palette and editorial typography",
      ],
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
      link: "https://rota-viagens-marco.vercel.app/",
      alt: "Rota — travel and smart itinerary platform, desktop and mobile",
      section1Marker: "[1] Rota",
      specs: [
        { label: "Type", value: "Web / Mobile SaaS (B2C & B2B)" },
        { label: "Stack", value: "Next.js, React, TypeScript, Tailwind CSS" },
        { label: "Architecture", value: "App Router, Atlas Module & B2B Agency Flow" },
        { label: "Scope", value: "Full-Stack Engineering & Deploy (Vercel)" },
        { label: "Status", value: "In production • Private repository", isStatus: true },
      ],
      section2Marker: "[2] Thesis, Flow & Solution",
      ideaHeading: "How the idea was born",
      ideaBody:
        "Building a complete trip itinerary usually means dozens of open tabs, scattered spreadsheets, and rework for agencies. Rota was created to bring everything into one clear flow: pick a destination in Atlas, organize connections and transport step by step, and deliver a conversion-ready B2C & B2B experience.",
      pillars: [
        {
          icon: "route",
          title: "Guided Itineraries",
          description: "Clear step-by-step planning for destination, connections, and transport.",
        },
        {
          icon: "compass",
          title: "Atlas Module",
          description: "Curated destination discovery paired with practical traveler tools.",
        },
        {
          icon: "building",
          title: "B2B Agency Flow",
          description: "Dedicated interactive demo for travel agencies presenting commercial trips.",
        },
      ],
      section3Marker: "[3] Care & Readiness",
      careHeading: "Security, privacy, and user focus",
      careBody:
        "Built for real everyday trip planning: data handled in alignment with LGPD principles, transparent travel preferences, consistent server/route validation, and responsive stability so it runs smoothly across desktop and mobile.",
      liveCtaLabel: "Visit Rota Live",
      previewLabels: {
        phone: "Mobile Flow · Traveler",
        desktop: "Main Platform",
        tablet: "Itinerary Panel · Lisbon",
        mobile: "Mobile",
      },
      mobileShowcaseCaption: {
        tag: "MOBILE INTERFACE",
        description: "Itinerary planning, interactive map, travel documents, and a pocket translator.",
      },
    },
    project2: {
      number: "02",
      shortName: "New B2C SaaS",
      name: "New B2C SaaS",
      type: "Subscription-based B2C SaaS",
      category: "ORGANIC ACQUISITION & SUBSCRIPTION",
      pitch: "A digital product in development, designed to turn organic discovery into recurring growth.",
      description:
        "This space is reserved for the next B2C SaaS: a subscription experience focused on organic acquisition. The case study structure is ready for its content, product screens, and launch results.",
      features: [
        "Organic acquisition at the core of the experience",
        "Discovery, activation, and subscription journey",
        "Product-led, mobile-first interface",
      ],
      tools: ["Product stack to be defined"],
      link: "#nova-saas-b2c",
      alt: "Reserved preview for the new B2C SaaS",
      section1Marker: "[1] New B2C SaaS",
      specs: [
        { label: "Type", value: "Subscription-based B2C SaaS" },
        { label: "Stack", value: "To be defined for the product" },
        { label: "Architecture", value: "Organic acquisition, activation, and retention" },
        { label: "Scope", value: "Product and full-stack engineering" },
        { label: "Status", value: "In development • reserved slot" },
      ],
      section2Marker: "[2] Thesis, Flow & Solution",
      ideaHeading: "A product in the works",
      ideaBody:
        "The goal is to build a B2C SaaS that connects organic content to a clear discovery and subscription journey. The problem, flow, and solution details will be shared when the product is ready to launch.",
      pillars: [
        {
          icon: "compass",
          title: "Organic discovery",
          description: "Content and experience designed to attract people with genuine intent.",
        },
        {
          icon: "route",
          title: "Simple activation",
          description: "A clear journey from the first visit to experiencing product value.",
        },
        {
          icon: "sliders",
          title: "B2C subscription",
          description: "Recurring model details will be shared alongside the launch.",
        },
      ],
      section3Marker: "[3] Care & Readiness",
      careHeading: "Structure reserved for launch",
      careBody:
        "Privacy, security, stability, and a clear user experience will be part of product readiness. Technical details and real screens will be published when the SaaS is ready.",
      liveCtaLabel: "In development",
      previewLabels: {
        phone: "Reserved mobile preview",
        desktop: "Platform preview",
        tablet: "Panel in development",
        mobile: "Mobile experience coming soon",
      },
      previewPlaceholder: {
        label: "Reserved slot",
        description: "Organic acquisition • B2C subscription",
      },
      placeholderStatus: "Product details arrive at launch",
    },
  },

  about: {
    label: "02 — ABOUT",
    name: "MARCO ALVES",
    focusTitle: "FOCUS",
    baseTitle: "BASE",
    baseText: "Brazil — 2026",
    skills: ["LANDING PAGES", "CREATIVES", "PAID TRAFFIC", "3D WEBSITES"],
    sectionTag: "BIOGRAPHY & REPERTOIRE",
    title: ["I CREATE", "DIGITAL", "EXPERIENCES."],
    titleLine1: "PEOPLE FIRST,",
    titleLine2: "TECHNOLOGY WITH PURPOSE.",
    description:
      "Full-stack developer focused on fast digital products and solid software engineering.",
    paragraph1:
      "Full-stack developer focused on building fast digital products with solid architecture.",
    paragraph2:
      "I use AI to accelerate delivery, never as a substitute for technical expertise — my foundation comes from hands-on programming before these tools became mainstream. Building a polished interface in minutes is easy; the real difference is delivering secure, genuinely responsive systems without the hidden failures of projects built without engineering.",
    comparison: {
      title: "Autopilot generation vs. AI-assisted engineering",
      subtitle:
        "AI accelerates implementation. Security, architecture, and mobile experience still require engineering decisions.",
      generic: {
        badge: "Generic Output • Critical Risk",
        title: "AI-only generated project",
        items: [
          {
            title: "Exposed keys and credentials",
            description:
              "README files and .env files may be committed with connection strings, API keys, and plaintext secrets; private tokens in front-end code are visible in DevTools.",
          },
          {
            title: "Unprotected routes and dashboards",
            description:
              "Predictable paths such as /admin without server-side session and authorization checks can expose administrative areas.",
          },
          {
            title: "Unisolated database access",
            description:
              "Missing or permissive RLS and unparameterized queries can expose data across users and create opportunities for SQL injection and authorization flaws such as IDOR.",
          },
          {
            title: "Browser-only validation",
            description:
              "Business rules and prices trusted only to the interface can be bypassed with direct API requests.",
          },
          {
            title: "Open APIs and webhooks",
            description:
              "Without rate limiting, endpoints are vulnerable to abuse; webhooks without signature validation may accept forged events.",
          },
          {
            title: "Broken mobile layouts and template visuals",
            description:
              "Fixed widths and no testing on real devices lead to horizontal overflow, clipped buttons, and generic interfaces.",
          },
        ],
      },
      engineered: {
        badge: "Real Engineering • Secure Architecture",
        title: "AI-assisted engineering",
        items: [
          {
            title: "Strict secrets management",
            description:
              "Credentials kept out of documentation and source code, environment variables isolated on the server, and .gitignore reviewed.",
          },
          {
            title: "Rigorous access control",
            description:
              "Authentication and authorization checked in the backend, protected middleware, and isolated administrative areas.",
          },
          {
            title: "Protected database",
            description:
              "Clear relational modeling, appropriate RLS policies, parameterized queries, and user-scoped permissions.",
          },
          {
            title: "Server-side validation and secure APIs",
            description:
              "Business rules validated in the backend, rate limiting, restricted CORS, and cryptographic webhook signature checks.",
          },
          {
            title: "Mobile-first, real responsiveness",
            description:
              "Layouts tested on narrow screens, without horizontal overflow, unwanted input zoom, or broken components.",
          },
          {
            title: "Distinct identity and performance",
            description:
              "Original design, pagination, and optimized queries keep the experience responsive as the product grows.",
          },
        ],
      },
    },
    cards: [
      {
        number: "01",
        title: "Technology & Front-End",
        desc: "Clean-code development, modular components, high-speed rendering, and faithful design fidelity.",
      },
      {
        number: "02",
        title: "Front-End Development",
        desc: "Building responsive interfaces, reusable components, and functional interactions across devices.",
      },
      {
        number: "03",
        title: "Commercial Acumen",
        desc: "Real founder experience managing an online store, understanding firsthand how interface speed drives conversion.",
      },
    ],
  },

  skills: {
    sectionTag: "SKILLS & REPERTOIRE",
    title: "What I bring to the table",
    buildTitle: "What I build",
    buildItems: [
      { icon: "layers", label: "Web Applications & SaaS (B2C)" },
      { icon: "smartphone", label: "Responsive Interfaces (mobile-first)" },
      { icon: "cpu", label: "Lean & low-cost architecture" },
      { icon: "sparkles", label: "AI automation & workflows" },
      { icon: "card", label: "E-commerce & payments" },
    ],
    stackTitle: "Stack & Tools",
    stackItems: [
      { name: "Next.js / React", level: 92 },
      { name: "TypeScript / JS", level: 90 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Node.js / SQLite / PostgreSQL", level: 82 },
      { name: "Python / Streamlit", level: 78 },
      { name: "Git / Vercel / Cloudflare", level: 88 },
    ],
    languagesTitle: "Languages",
    languages: [
      { name: "Portuguese", level: "Native" },
      { name: "English", level: "Intermediate" },
      { name: "German", level: "Basic" },
    ],
    otherTitle: "Other Skills & Inspiration",
    otherItems: [
      "Product mindset",
      "Simplicity & fast execution",
      "Attention to detail",
      "Practical problem solving",
    ],
    inspireTitle: "Beyond the Screen",
    inspireItems: [
      "Sports",
      "Football & retro jerseys / streetwear",
      "Hiking & backpacking",
      "Online games",
    ],
  },

  resume: {
    sectionTag: "04 / PROFESSIONAL RESUME",
    title: "Resume",
    subtitle:
      "Access the complete ATS-standard PDF document with full professional background, project history, and academic education.",
    downloadButton: "Download resume",
    viewButton: "View in browser",
    badge: "PDF • ATS Standard • Ready for download",
    infoText: "Full-Stack Developer & Micro SaaS",
    pdfLabel: "Resume.pdf",
    educationLabel: "Education",
    educationSub: "Engineering & product",
    experienceLabel: "Experience",
    experienceSub: "Full-Stack • B2C & B2B",
    folderStamp: "DOSSIER · MARCO ALVES",
    folderHint: "Hover or tap the briefcase to pull out the documents",
  },

  contact: {
    sectionTag: "05 / CONTACT",
    headline: "THANK YOU FOR MAKING IT THIS FAR",
    editorialBridge: "and be sure to",
    callout: "GET IN TOUCH",
    nokiaAlt: "Editorial retro illustration of a Nokia 3310 mobile phone",
    email: "alvesbmarco@gmail.com",
    emailLabel: "Email",
    copyButton: "Copy",
    copiedFeedback: "Copied!",
    linkedin: "www.linkedin.com/in/omarcolvess",
    linkedinLink: "https://www.linkedin.com/in/omarcolvess",
    linkedinLabel: "LinkedIn",
    github: "github.com/alvesmarcola",
    githubLink: "https://github.com/alvesmarcola",
    githubLabel: "GitHub",
    availabilityNote: "Open to projects, technical partnerships, and Full-Stack opportunities.",
    location: "Nova Petrópolis, RS • Brazil",
    emailAriaPrefix: "Send email to",
    copyEmailAriaLabel: "Copy email address alvesbmarco@gmail.com",
    linkedinAriaLabel: "Marco Alves on LinkedIn",
    githubAriaLabel: "Marco Alves on GitHub",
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
    heroItems: ["Front-end Development", "3D Websites", "Web Development", "Social Media", "Digital Creatives", "Interactive Experiences"],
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
    text: "Landing pages, digital experiences, and occasional social media creative assets with a distinct visual style.",
    button: "START A PROJECT",
  },
};

export const translations: Record<Lang, Dict> = {
  pt,
  en,
};
