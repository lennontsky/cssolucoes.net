/**
 * Conteúdo do site da C&S Soluções + seções Clara & Stella (Co-fundadoras)
 * + projetos + Estúdios Zinho (PT-BR padrão / EN / FR).
 *
 * Todos os links estão configurados (sem placeholders pendentes).
 *
 * Mantém script clássico (`window.PORTFOLIO_CONTENT`) para abrir direto via `file://`
 * e publicar sem etapa de build no GitHub Pages.
 */
window.PORTFOLIO_CONTENT = {
  meta: {
    promptUser: "cs@solucoes",
    asciiDesktop: [
      "  ,ad8888ba,     ,ad8888,     ad88888ba       ad88888ba              88",
      " d8\"'    `\"8b   d8'    '8b   d8\"     \"8b     d8\"     \"8b             88",
      "d8'             `8b   ,d8'   Y8,             Y8,                     88",
      "88               ,ad888P'    `Y8aaaaa,       `Y8aaaaa,    ,adPPYba,  88 88       88  ,adPPYba,   ,adPPYba,   ,adPPYba,  ,adPPYba,",
      "88              d8'  `8b  8b   `\"\"\"\"\"8b,       `\"\"\"\"\"8b, a8\"     \"8a 88 88       88 a8\"     \"\"  a8\"     \"8a a8P_____88  I8[    \"\"",
      "Y8,            88     `8bd8'         `8b             `8b 8b       d8 88 88       88 8b          8b       d8 8PP\"\"\"\"\"\"\"   `\"Y8ba,",
      " Y8a.    .a8P  Y8a.   .a88b  Y8a     a8P     Y8a     a8P \"8a,   ,a8\" 88 \"8a,   ,a88 \"8a,   ,aa  \"8a,   ,a8\" \"8b,   ,aa  aa    ]8I",
      "  `\"Y8888Y\"'    `\"Y8888P'`8b  \"Y88888P\"       \"Y88888P\"   `\"YbbdP\"'  88  `\"YbbdP'Y8  `\"Ybbd8\"'   `\"YbbdP\"'   `\"Ybbd8\"'  `\"YbbdP\"'"
    ].join("\n"),
    asciiMobile: [
      "  ,ad8888ba,     ,ad8888,     ad88888ba",
      " d8\"'    `\"8b   d8'    '8b   d8\"     \"8b",
      "d8'             `8b   ,d8'   Y8,",
      "88               ,ad888P'    `Y8aaaaa,",
      "88              d8'  `8b  8b   `\"\"\"\"\"8b,",
      "Y8,            88     `8bd8'         `8b",
      " Y8a.    .a8P  Y8a.   .a88b  Y8a     a8P",
      "  `\"Y8888Y\"'    `\"Y8888P'`8b  \"Y88888P\"",
      "",
      " ad88888ba              88",
      "d8\"     \"8b             88",
      "Y8,                     88",
      "`Y8aaaaa,    ,adPPYba,  88 88       88  ,adPPYba,   ,adPPYba,   ,adPPYba,  ,adPPYba,",
      "  `\"\"\"\"\"8b, a8\"     \"8a 88 88       88 a8\"     \"\"  a8\"     \"8a a8P_____88  I8[    \"\"",
      "        `8b 8b       d8 88 88       88 8b          8b       d8 8PP\"\"\"\"\"\"\"   `\"Y8ba,",
      "Y8a     a8P \"8a,   ,a8\" 88 \"8a,   ,a88 \"8a,   ,aa  \"8a,   ,a8\" \"8b,   ,aa  aa    ]8I",
      " \"Y88888P\"   `\"YbbdP\"'  88  `\"YbbdP'Y8  `\"Ybbd8\"'   `\"YbbdP\"'   `\"Ybbd8\"'  `\"YbbdP\"'"
    ].join("\n"),
    links: {
      email: {
        label: "contato@cssolucoes.net",
        url: "mailto:contato@cssolucoes.net",
        placeholder: false
      },
      emailClara: {
        label: "clara@cssolucoes.net",
        url: "mailto:clara@cssolucoes.net",
        placeholder: false
      },
      emailStella: {
        label: "stella@cssolucoes.net",
        url: "mailto:stella@cssolucoes.net",
        placeholder: false
      },
      github: {
        label: "github.com/lennontsky",
        url: "https://github.com/lennontsky",
        placeholder: false
      },
      linkedinClara: {
        label: "linkedin.com/in/cannamiranda",
        url: "https://linkedin.com/in/cannamiranda",
        placeholder: false
      },
      linkedinStella: {
        label: "linkedin.com/in/stella-l-lage",
        url: "https://www.linkedin.com/in/stella-l-lage",
        placeholder: false
      }
    },
    photos: {
      stella: {
        src: "assets/stella.jpg",
        caption: "stella.jpg",
        alt: "Stella Lourenço Lage",
        position: "58% 18%"
      },
      clara: {
        src: "assets/clara.jpg",
        caption: "clara.jpg",
        alt: "Clara Anna",
        position: "50% 24%"
      }
    }
  },

  pt: {
    metaTitle: "C&S Soluções — Engenharia de Sistemas Interligados & Arquitetura",
    manualHeader: {
      left: "CS-SOLUCOES(1)",
      center: "Engenharia de Sistemas · Clara Anna & Stella",
      right: "BRASIL"
    },
    nav: [
      { id: "cs", key: "1", label: "cs" },
      { id: "cases", key: "2", label: "cases" },
      { id: "clara", key: "3", label: "clara" },
      { id: "stella", key: "4", label: "stella" },
      { id: "labs", key: "5", label: "labs" },
      { id: "stack", key: "6", label: "stack" },
      { id: "contact", key: "7", label: "contact" }
    ],
    ui: {
      skipToContent: "Ir para o conteúdo",
      expandAll: "+ expandir todos",
      collapseAll: "- recolher todos",
      promptHint: "digite 'help' ou pressione '/'",
      clearDrawer: "limpar",
      closeDrawer: "esc",
      backToTop: "topo",
      footerNote: "cs@solucoes · HTML/CSS/JS puro · GitHub Pages",
      placeholderNotice: "Placeholder ainda não configurado. Atualize meta.links.{key} em data/content.js.",
      labels: {
        role: "CARGO",
        location: "LOCAL",
        languages: "IDIOMAS",
        bio: "BIO",
        links: "LINKS",
        education: "FORMAÇÃO",
        techContext: "Contexto técnico",
        caseRepos: "REPOSITÓRIOS",
        source: "Repositório",
        status: "STATUS",
        csWhat: "FILOSOFIA",
        csServices: "O QUE RESOLVEMOS",
        csAudience: "PARA QUEM É",
        csPartners: "SÓCIAS",
        csWhy: "POR QUE A GENTE",
        csContact: "CONTATO",
        readChapter: "ver capítulo ↓",
        historyCmd: "git log --graph --oneline",
        labsSubtitle: "Repositórios públicos, experimentos de homelab e código aberto — para quem quiser ver código de perto.",
        available: "Em operação — aberta para conversas com parceiros, projetos sob medida, consultoria de arquitetura ou alocação técnica"
      },
      sections: {
        cs: { command: "man cs-solucoes", title: "CONSULTORIA" },
        cases: { command: "cat ./cases/*.txt", title: "CASES" },
        caseHomelab: { command: "cat ./cases/homelab.txt", title: "CASE 01 · NA PRÁTICA" },
        caseProduction: { command: "cat ./cases/producao.txt", title: "CASE 02 · EM PRODUÇÃO" },
        stella: { command: "whoami --stella", title: "CO-FUNDADORA" },
        clara: { command: "whoami --clara", title: "CO-FUNDADORA" },
        labs: { command: "ls -la ~/labs", title: "OPEN-SOURCE & LABS" },
        zinho: { command: "cat ~/labs/studios-zinho.txt", title: "FRENTE CRIATIVA" },
        stack: { command: "cat /etc/stack.conf", title: "STACK" },
        contact: { command: "cat ~/.contact", title: "CONTATO" }
      }
    },
    cs: {
      title: "C&S Soluções",
      tagline: "Consultoria de Engenharia de Sistemas & Arquitetura · Brasil · Remote-friendly",
      status: "status: open_for_projects",
      whatIs: "Engenharia de sistemas interligados sob medida para a necessidade real. Sem reinventar a roda: entendemos o problema, aproveitamos o que já funciona no seu ecossistema e desenhamos as integrações e automações que fazem tudo conversar.",
      services: [
        "Automação e integração de ponta a ponta: conectar ferramentas do dia a dia (chatbots, APIs, planilhas, bancos de dados, infra) para eliminar trabalho manual sem criar software desnecessário.",
        "Arquitetura e desenvolvimento back-end (APIs, microsserviços, BFFs e modernização de sistemas legados).",
        "Integração entre ecossistemas diferentes (front-ends React/React Native, apps em Unity, gateways de pagamento e APIs externas).",
        "Engenharia de dados e data lakes em cloud (extração, modelagem e camadas analíticas).",
        "Observabilidade, CI/CD e automação de ferramentas internas."
      ],
      audience: "Startups e empresas de tecnologia que precisam de engenharia e arquitetura sênior — seja para tirar uma base técnica do zero, destravar integrações complexas ou reforçar o time em entregas críticas.",
      partners: [
        {
          id: "clara",
          name: "Clara Anna",
          role: "Co-fundadora",
          desc: "Liderança da frente de consultoria — arquitetura de software, back-end, cloud, dados e entregas técnicas (10+ anos de desenvolvimento)."
        },
        {
          id: "stella",
          name: "Stella Lourenço Lage",
          role: "Co-fundadora",
          desc: "Gestão da empresa, operação, relacionamento comercial e liderança criativa do Estúdios Zinho. Programadora Unity & UI (7+ anos)."
        }
      ],
      whyUs: "Contato direto com quem projeta e escreve o código (sem telefone sem fio), foco em soluções sustentáveis sem over-engineering e bagagem real em sistemas de produção de alta escala.",
      statusNote: "Em operação — aberta para conversas com parceiros, projetos sob medida, consultoria de arquitetura ou alocação técnica."
    },
    caseProduction: {
      title: "Em produção: back-end em escala, dados e jogos live",
      intro: "Parte relevante da bagagem técnica da C&S Soluções vem de sistemas privados em produção. Os cenários abaixo resumem o tipo de problema que já operamos:",
      items: [
        {
          domain: "CROSS-PLATFORM & DATA LAKE · GCP",
          title: "Unity, React Native, back-office e camada analítica",
          desc: "Arquitetura integrando app Unity, React Native e back-office React via BFFs em Node.js/TypeScript na GCP, além de Data Lake construído do zero (Python em Cloud Functions + BigQuery em Medallion Bronze/Silver/Gold)."
        },
        {
          domain: "PAGAMENTOS EM ALTA ESCALA · AWS",
          title: "Microsserviços PIX, mensageria e observabilidade",
          desc: "Microsserviços Java/Kotlin no ecossistema PIX (API de consulta com 7–8 bilhões de requisições/mês), mensageria Kafka, observabilidade (Datadog, CloudWatch, Trace ID) e testes resilientes (Robot Framework + virtualização)."
        },
        {
          domain: "JOGOS LIVE, UI & TOOLING · UNITY/C#",
          title: "Interfaces responsivas, localização e automação",
          desc: "Desenvolvimento e refatoração de UI responsiva, localização multi-cultura, integração de configurações com back-end e ferramentas internas em Unity para eliminar processos manuais (títulos na BitCake Studio, Rogue Snail e Kinship Entertainment)."
        }
      ]
    },
    caseHomelab: {
      title: "Na prática: um ecossistema real sem reinventar a roda",
      context: "Em vez de criar um painel novo para cada tarefa de casa, usei o Discord como interface única para orquestrar serviços diferentes rodando no meu homelab.",
      diagramDesktop: [
        "[ Discord ] --> [ homelab-bot ]",
        "                      |",
        "   +------------------+----------------------------------------------------+",
        "   | 1. Infra & LiveOps                                                    |",
        "   |    Containers Docker, heartbeats, backups e alertas                   |",
        "   +-----------------------------------------------------------------------+",
        "   | 2. Automação Financeira (Pix)                                         |",
        "   |    Comprovante no Discord -> OCR local -> finance-tracker (Postgres)  |",
        "   |    comunicação via rede Docker privada                                |",
        "   +-----------------------------------------------------------------------+",
        "   | 3. Game Servers sob demanda                                           |",
        "   |    Comandos no Discord para subir e desligar servidor de Palworld     |",
        "   +-----------------------------------------------------------------------+"
      ].join("\n"),
      diagramMobile: [
        "[ Discord ]",
        "    |",
        "    v",
        "[ homelab-bot ]",
        "    |-- 1. Infra & LiveOps",
        "    |   Docker, heartbeats, backups",
        "    |   e alertas",
        "    |",
        "    |-- 2. Automação Financeira (Pix)",
        "    |   Comprovante -> OCR local",
        "    |   -> finance-tracker (Postgres)",
        "    |   via rede Docker privada",
        "    |",
        "    `-- 3. Game Servers sob demanda",
        "        Comandos para subir/desligar",
        "        servidor de Palworld"
      ].join("\n"),
      links: [
        { label: "lennontsky/homelab-bot", url: "https://github.com/lennontsky/homelab-bot" },
        { label: "lennontsky/finance-tracker", url: "https://github.com/lennontsky/finance-tracker" }
      ],
      closing: "É exatamente essa lógica — entender a rotina real e conectar as peças certas — que levamos para os projetos da C&S Soluções."
    },
    stella: {
      name: "Stella Lourenço Lage",
      nickname: "",
      title: "Co-fundadora @ C&S Soluções | Liderança Criativa @ Estúdios Zinho · Unity & UI (7+ anos)",
      location: "Brasil · Remote-friendly",
      languages: "Português (Nativo) · Inglês (Profissional Completo)",
      bio: [
        "Na C&S Soluções, cuida da gestão da empresa, operação, relacionamento comercial e condução de contratos — além de liderar a frente criativa do Estúdios Zinho. Na parte técnica, atua há 7+ anos como programadora Unity com foco em interfaces responsivas e dinâmicas para jogos (BitCake Studio, Rogue Snail e Kinship Entertainment).",
        "Experiência em localização multi-cultura, criação de ferramentas internas em Unity para automatizar processos manuais, integração de configurações com back-end e otimização de fluxos entre times de arte, UI/UX, QA e engenharia."
      ],
      experience: {
        items: [
          {
            hash: "f1b3d7a",
            ref: "HEAD -> stella",
            company: "C&S Soluções",
            period: "Atual",
            role: "Co-fundadora",
            bullets: [
              "Gestão da empresa, operação, relacionamento comercial, condução de contratos e liderança criativa do Estúdios Zinho."
            ]
          },
          {
            hash: "e2c8a4b",
            ref: "",
            company: "BitCake Studio",
            period: "Mar/2024 – Atual",
            role: "UI Programmer (Atomic Picnic)",
            bullets: [
              "Criação, manutenção e refatoração de UI em Unity, trabalhando próximo ao time de UI/UX.",
              "Suporte a localização multi-cultura (compatibilidade de fontes e adaptação de interface) e melhorias de QoL."
            ]
          },
          {
            hash: "a7d4f1c",
            ref: "",
            company: "Rogue Snail",
            period: "Nov/2021 – Nov/2023",
            role: "Unity Programmer (Relic Hunters: Rebels & Legend)",
            bullets: [
              "Desenvolvimento e manutenção de UI em Unity, localização multi-cultura e otimização de processos de projeto.",
              "Participação em playtests internos e apoio ao time de QA na identificação e reprodução de bugs."
            ]
          },
          {
            hash: "8c5e2b9",
            ref: "",
            company: "Kinship Entertainment",
            period: "Fev/2019 – Nov/2021",
            role: "Unity Programmer (Skydome)",
            bullets: [
              "Desenvolvimento de UI integrado a UI/UX, front-end e back-end; configuração de integrações com modelos do back-end.",
              "Criação de ferramentas internas para Unity automatizando processos manuais e apoio direto ao QA."
            ]
          },
          {
            hash: "5b2a9e3",
            ref: "",
            company: "Arch Works",
            period: "Ago/2018 – Jan/2019",
            role: "UI Programming Intern",
            bullets: [
              "Criação, manutenção e refatoração de UI em Unity para jogo mobile."
            ]
          }
        ],
        education: {
          hash: "1e9d0c4",
          ref: "root",
          degree: "Bacharelado em Game Design — Universidade Anhembi Morumbi (2016 – 2019)",
          details: [
            "Técnico em Informática — IFSULDEMINAS (2013 – 2015)",
            "Prêmios: \"Florescer\" — Finalista BIG Impact (Social Matters, 2018) e mostra NEXT Exhibit (2018)"
          ]
        }
      }
    },
    clara: {
      name: "Clara Anna",
      nickname: "",
      title: "Co-fundadora @ C&S Soluções (Consultoria) | Engenheira Back-end Sênior & Arquiteta (10+ anos)",
      location: "Brasil · Remote-friendly",
      languages: "Português (Nativo) · Inglês (Profissional Completo)",
      bio: [
        "Engenheira de software back-end (10+ anos) e javeira em recuperação. Planejo e desenvolvo software que conversa com um pouco de tudo — de front-ends em React/React Native e apps em Unity até data lakes e serviços de terceiros — além de garantir que tudo isso continue de pé em produção.",
        "Hoje lidero a frente de consultoria da C&S Soluções (desenvolvimento e arquitetura sob medida), enquanto construo em paralelo com a Stella o Estúdios Zinho e mantenho projetos self-hosted no meu homelab."
      ],
      experience: {
        items: [
          {
            hash: "d4a9c2e",
            ref: "HEAD -> clara",
            company: "C&S Soluções",
            period: "Atual",
            role: "Co-fundadora",
            bullets: [
              "Liderança da frente de consultoria: arquitetura de soluções e desenvolvimento sob demanda para clientes (back-end, cloud, integrações e dados)."
            ]
          },
          {
            hash: "c8f2a1d",
            ref: "",
            company: "Dinx App",
            period: "Jan/2026 – Atual",
            role: "Senior Back-end Developer / Solutions Architect",
            bullets: [
              "Arquitetura cross-platform integrando app Unity, React Native e back-office React via BFFs/Node.js na GCP.",
              "Data Lake estruturado do zero: extratores Python em Cloud Functions + BigQuery (Medallion Architecture: Bronze/Silver/Gold).",
              "Adoção prática de IA no ciclo de desenvolvimento (SDLC) e apoio a iniciativas de produto."
            ]
          },
          {
            hash: "9a4e7b2",
            ref: "",
            company: "Itaú Unibanco",
            period: "Mai/2024 – Nov/2025",
            role: "Back-end Engineer (Meios de Pagamentos / PIX)",
            bullets: [
              "Microsserviços em Java/Kotlin na AWS; manutenção de API de consulta PIX com 7–8 bilhões de requisições/mês.",
              "Observabilidade (Datadog, CloudWatch, Trace ID), mensageria com Kafka e testes resilientes (Robot Framework + virtualização de serviços)."
            ]
          },
          {
            hash: "6d1c3f8",
            ref: "",
            company: "Onnitech",
            period: "",
            role: "Tech Lead",
            bullets: [
              "Plataforma de benefícios flexíveis em Java (Spring Boot), Keycloak, AWS e SQL; liderança de fóruns de arquitetura e ponto focal de cliente."
            ]
          },
          {
            hash: "4b8a0e5",
            ref: "",
            company: "Grupo O Estado de São Paulo (Estadão)",
            period: "Out/2021 – Jun/2022",
            role: "Tech Lead",
            bullets: [
              "Liderança de 2 squads, modernização de sistemas legados e migrações de alto volume de dados."
            ]
          },
          {
            hash: "2f5d9c1",
            ref: "tag: ensino",
            company: "FIAP",
            period: "",
            role: "Professora",
            bullets: [
              "Ensino de Domain-Driven Design (DDD) em Java."
            ]
          }
        ],
        education: {
          hash: "0a1b2c3",
          ref: "root",
          degree: "Análise e Desenvolvimento de Sistemas — Unicamp (2020)"
        }
      }
    },
    projects: {
      totalLine: "total 6 repositórios · clique para expandir o contexto técnico",
      items: [
        {
          id: "health-tracker",
          name: "health-tracker",
          perms: "drwxr-xr-x",
          category: "self-hosted / ci-cd",
          repo: "https://github.com/lennontsky/health-tracker",
          tags: ["TypeScript", "Node.js", "Docker", "PostgreSQL", "GitHub Actions", "Bash"],
          summary: "App familiar self-hosted para cuidar de remédios, hábitos, consultas e plantas sem vender seus dados.",
          techContext: "4 pipelines CI/CD em GitHub Actions, Docker multi-ambiente (dev/staging/prod), scripts Bash/Node (deploy, backup/restore), ETL SQLite→PostgreSQL e ADRs."
        },
        {
          id: "finance-tracker",
          name: "finance-tracker",
          perms: "drwxr-xr-x",
          category: "domain / monorepo",
          repo: "https://github.com/lennontsky/finance-tracker",
          tags: ["TypeScript", "pnpm", "Fastify 5", "Drizzle ORM", "PostgreSQL 17", "React", "Swagger", "Docker"],
          summary: "Gestor financeiro pessoal e PJ 100% local-first que nasceu dentro do health-tracker e ganhou vida própria.",
          techContext: "Decomposição de domínio em pnpm monorepo, Fastify 5, Drizzle ORM, PostgreSQL 17, React, Swagger e Docker."
        },
        {
          id: "homelab-bot",
          name: "homelab-bot",
          perms: "drwxr-xr-x",
          category: "liveops / observability",
          repo: "https://github.com/lennontsky/homelab-bot",
          tags: ["TypeScript", "Discord.js", "Docker", "Vitest"],
          summary: "Bot de Discord somente leitura para vigiar meus containers, checar backups e avisar quando algo cai no homelab.",
          techContext: "TypeScript, Discord.js, Docker, métricas de host, heartbeats, alertas com máquina de estado/histerese, OCR local e testes em Vitest."
        },
        {
          id: "tab-finder",
          name: "tab-finder",
          perms: "drwxr-xr-x",
          category: "local-first / scraping",
          repo: "https://github.com/lennontsky/tab-finder",
          tags: ["TypeScript", "Fastify", "JSON Schema"],
          summary: "Ferramenta local para buscar, baixar e organizar tablaturas Guitar Pro (.gp*) integrada ao TuxGuitar.",
          techContext: "TypeScript/Fastify, scraping paralelo multi-provider (Promise.allSettled), contratos JSON Schema e proteção contra path traversal."
        },
        {
          id: "vehicles-api",
          name: "vehicles-api",
          perms: "drwxr-xr-x",
          category: "java / resilience",
          repo: "https://github.com/lennontsky/vehicles-api",
          tags: ["Java 17", "Spring Boot 3", "Flyway", "OpenAPI", "Docker"],
          summary: "API REST em Java 17 / Spring Boot 3 para gestão de veículos com resiliência em API externa.",
          techContext: "Migrations Flyway, fallback automático, OpenAPI/Swagger, Docker non-root e testes unitários em camadas."
        },
        {
          id: "joguinhos-em-tudo",
          name: "joguinhos-em-tudo",
          perms: "drwxr-xr-x",
          category: "open-source",
          repo: "https://github.com/lennontsky/joguinhos-em-tudo",
          tags: ["Python", "C#", "Open Source"],
          summary: "Projeto open-source de jogos com Python e C# e contribuições da comunidade.",
          techContext: ""
        }
      ],
      privateNote: "Grande parte do trabalho profissional em produção (microsserviços em escala, AWS/GCP, Kafka, Datadog, BigQuery e integrações/UI em Unity) reside em repositórios privados."
    },
    zinho: {
      title: "Estúdios Zinho",
      status: "status: tbd",
      statusLabel: "em fase inicial de concepção",
      text: "Frente criativa independente voltada para o desenvolvimento de jogos autorais. Um espaço próprio para explorar game design, mecânicas e protótipos com liberdade técnica e criativa, fora da lógica de consultoria. Escopo, gênero e primeiro projeto ainda em definição."
    },
    stack: [
      {
        category: "Linguagens",
        items: ["Java", "Kotlin", "C#", "TypeScript/Node.js", "Python", "SQL", "Bash"]
      },
      {
        category: "Back-end, Unity & UI",
        items: ["Spring Boot", "Fastify", "Microsserviços", "BFFs", "DDD", "REST/OpenAPI", "Kafka", "Unity", "UI Engineering", "Internal Unity Tools", "Localization"]
      },
      {
        category: "Cloud & Infra",
        items: ["AWS", "GCP", "Docker", "Kubernetes", "GitHub Actions (CI/CD)", "Linux/Self-hosting"]
      },
      {
        category: "Dados & Observabilidade",
        items: ["PostgreSQL", "MySQL", "BigQuery", "Drizzle ORM", "Flyway", "Datadog", "CloudWatch"]
      }
    ],
    contact: {
      emailLabel: "Comercial",
      stellaLabel: "Stella Lage",
      claraLabel: "Clara Anna",
      githubLabel: "GitHub"
    },
    terminal: {
      helpTitle: "Comandos disponíveis:",
      commands: [
        ["help", "Exibe esta ajuda e os atalhos de teclado"],
        ["cs", "Volta para o topo / C&S Soluções (alias: home)"],
        ["cases", "Cases de arquitetura e produção (alias: case, homelab)"],
        ["clara", "Capítulo Clara Anna — Co-fundadora (alias: whoami, exp)"],
        ["stella", "Capítulo Stella Lourenço Lage — Co-fundadora"],
        ["labs", "Open-source e projetos públicos (alias: projects, ls, ls -la, tree)"],
        ["open <repo>", "Expande e foca um projeto (alias: cat <repo>)"],
        ["zinho", "Abre a nota do Estúdios Zinho"],
        ["stack", "Navega até a stack técnica (alias: cat stack)"],
        ["cat cv", "Imprime resumo da C&S Soluções, Clara Anna e Stella"],
        ["contact", "Navega até os links e contato"],
        ["lang [pt|en|fr]", "Alterna ou define o idioma"],
        ["clear", "Limpa a saída do terminal"]
      ],
      shortcutsTitle: "Atalhos de teclado (fora do input):",
      shortcuts: [
        ["1-7", "Pular para seção (cs .. contact)"],
        ["j / k", "Próxima seção / seção anterior"],
        ["/", "Focar no prompt"],
        ["?", "Exibir ajuda"],
        ["Tab", "Autocompletar comando ou projeto"],
        ["↑ / ↓", "Histórico de comandos"],
        ["Esc", "Sair do prompt ou fechar saída"]
      ],
      unknownCommand: "comando não encontrado: {cmd}. Digite 'help' para listar comandos.",
      projectNotFound: "projeto não encontrado: {arg}. Use 'projects' para ver os nomes.",
      missingProjectArg: "uso: open <projeto>. Use 'projects' para ver os nomes.",
      langSwitched: "Idioma alterado para PT-BR.",
      invalidLang: "uso: lang | lang pt | lang en | lang fr",
      openedProject: "Aberto {name} → {url}"
    }
  },

  en: {
    metaTitle: "C&S Soluções — Interconnected Systems Engineering & Architecture",
    manualHeader: {
      left: "CS-SOLUCOES(1)",
      center: "Systems Engineering · Clara Anna & Stella",
      right: "BRAZIL"
    },
    nav: [
      { id: "cs", key: "1", label: "cs" },
      { id: "cases", key: "2", label: "cases" },
      { id: "clara", key: "3", label: "clara" },
      { id: "stella", key: "4", label: "stella" },
      { id: "labs", key: "5", label: "labs" },
      { id: "stack", key: "6", label: "stack" },
      { id: "contact", key: "7", label: "contact" }
    ],
    ui: {
      skipToContent: "Skip to content",
      expandAll: "+ expand all",
      collapseAll: "- collapse all",
      promptHint: "type 'help' or press '/'",
      clearDrawer: "clear",
      closeDrawer: "esc",
      backToTop: "top",
      footerNote: "cs@solucoes · plain HTML/CSS/JS · GitHub Pages",
      placeholderNotice: "Placeholder not configured yet. Update meta.links.{key} in data/content.js.",
      labels: {
        role: "ROLE",
        location: "LOCATION",
        languages: "LANGUAGES",
        bio: "BIO",
        links: "LINKS",
        education: "EDUCATION",
        techContext: "Technical context",
        caseRepos: "REPOSITORIES",
        source: "Source",
        status: "STATUS",
        csWhat: "PHILOSOPHY",
        csServices: "WHAT WE SOLVE",
        csAudience: "WHO IT'S FOR",
        csPartners: "PARTNERS",
        csWhy: "WHY WORK WITH US",
        csContact: "CONTACT",
        readChapter: "read chapter ↓",
        historyCmd: "git log --graph --oneline",
        labsSubtitle: "Public repositories, homelab experiments, and open-source code — for anyone who wants to inspect code up close.",
        available: "Operating — open to conversations with partners, custom projects, architecture consulting, or embedded technical engagements"
      },
      sections: {
        cs: { command: "man cs-solucoes", title: "CONSULTANCY" },
        cases: { command: "cat ./cases/*.txt", title: "CASES" },
        caseHomelab: { command: "cat ./cases/homelab.txt", title: "CASE 01 · IN PRACTICE" },
        caseProduction: { command: "cat ./cases/production.txt", title: "CASE 02 · PRODUCTION" },
        stella: { command: "whoami --stella", title: "CO-FOUNDER" },
        clara: { command: "whoami --clara", title: "CO-FOUNDER" },
        labs: { command: "ls -la ~/labs", title: "OPEN-SOURCE & LABS" },
        zinho: { command: "cat ~/labs/studios-zinho.txt", title: "CREATIVE LAB" },
        stack: { command: "cat /etc/stack.conf", title: "STACK" },
        contact: { command: "cat ~/.contact", title: "CONTACT" }
      }
    },
    cs: {
      title: "C&S Soluções",
      tagline: "Systems Engineering & Architecture Consultancy · Brazil · Remote-friendly",
      status: "status: open_for_projects",
      whatIs: "Tailored interconnected systems engineering built around the real need. No reinventing the wheel: we understand the problem, leverage what already works in your ecosystem, and design the integrations and automations that make everything talk.",
      services: [
        "End-to-end automation and integration: connecting everyday tools (chatbots, APIs, spreadsheets, databases, infra) to eliminate manual work without building unnecessary software.",
        "Back-end architecture and development (APIs, microservices, BFFs, and legacy modernization).",
        "Integration across different ecosystems (React/React Native front-ends, Unity apps, payment gateways, and external APIs).",
        "Data engineering and cloud data lakes (extraction, modeling, and analytical layers).",
        "Observability, CI/CD, and internal tooling automation."
      ],
      audience: "Startups and tech companies that need senior engineering and architecture — whether standing up a technical foundation from scratch, unblocking complex integrations, or reinforcing the team on critical deliveries.",
      partners: [
        {
          id: "clara",
          name: "Clara Anna",
          role: "Co-founder",
          desc: "Head of the consultancy branch — software architecture, back-end, cloud, data, and technical delivery (10+ years of development)."
        },
        {
          id: "stella",
          name: "Stella Lourenço Lage",
          role: "Co-founder",
          desc: "Company management, operations, commercial relations, and creative lead at Estúdios Zinho. Unity & UI programmer (7+ years)."
        }
      ],
      whyUs: "Direct contact with the people designing and writing the code (no broken telephone), focus on maintainable solutions without over-engineering, and real experience with high-scale production systems.",
      statusNote: "Operating — open to conversations with partners, custom projects, architecture consulting, or embedded technical engagements."
    },
    caseProduction: {
      title: "In production: high-scale back-end, data, and live games",
      intro: "Much of C&S Soluções' engineering background comes from private production systems. The scenarios below summarize the kinds of problems we have operated:",
      items: [
        {
          domain: "CROSS-PLATFORM & DATA LAKE · GCP",
          title: "Unity, React Native, back-office, and analytics layer",
          desc: "Architecture connecting Unity app, React Native, and React back-office via Node.js/TypeScript BFFs on GCP, plus a Data Lake built from scratch (Python on Cloud Functions + BigQuery Medallion Bronze/Silver/Gold)."
        },
        {
          domain: "HIGH-SCALE PAYMENTS · AWS",
          title: "PIX microservices, messaging, and observability",
          desc: "Java/Kotlin microservices in the PIX ecosystem (query API handling 7–8 billion requests/month), Kafka messaging, observability (Datadog, CloudWatch, Trace ID), and resilient testing (Robot Framework + service virtualization)."
        },
        {
          domain: "LIVE GAMES, UI & TOOLING · UNITY/C#",
          title: "Responsive interfaces, localization, and automation",
          desc: "Responsive UI development and refactoring, multi-culture localization, backend configuration integration, and internal Unity tools eliminating manual workflows (shipped/live titles at BitCake Studio, Rogue Snail, and Kinship Entertainment)."
        }
      ]
    },
    caseHomelab: {
      title: "In practice: a real ecosystem without reinventing the wheel",
      context: "Instead of building a new dashboard for every household task, I used Discord as a single interface to orchestrate different services running on my homelab.",
      diagramDesktop: [
        "[ Discord ] --> [ homelab-bot ]",
        "                      |",
        "   +------------------+----------------------------------------------------+",
        "   | 1. Infra & LiveOps                                                    |",
        "   |    Docker containers, heartbeats, backups, and alerts                 |",
        "   +-----------------------------------------------------------------------+",
        "   | 2. Financial Automation (Pix)                                         |",
        "   |    Receipt in Discord -> local OCR -> finance-tracker (Postgres)      |",
        "   |    connected over a private Docker network                            |",
        "   +-----------------------------------------------------------------------+",
        "   | 3. On-demand Game Servers                                             |",
        "   |    Discord commands to start and stop the Palworld server             |",
        "   +-----------------------------------------------------------------------+"
      ].join("\n"),
      diagramMobile: [
        "[ Discord ]",
        "    |",
        "    v",
        "[ homelab-bot ]",
        "    |-- 1. Infra & LiveOps",
        "    |   Docker, heartbeats, backups",
        "    |   and alerts",
        "    |",
        "    |-- 2. Financial Automation (Pix)",
        "    |   Receipt -> local OCR",
        "    |   -> finance-tracker (Postgres)",
        "    |   via private Docker network",
        "    |",
        "    `-- 3. On-demand Game Servers",
        "        Commands to start/stop",
        "        the Palworld server"
      ].join("\n"),
      links: [
        { label: "lennontsky/homelab-bot", url: "https://github.com/lennontsky/homelab-bot" },
        { label: "lennontsky/finance-tracker", url: "https://github.com/lennontsky/finance-tracker" }
      ],
      closing: "That exact logic — understanding the real workflow and connecting the right pieces — is what we bring to C&S Soluções projects."
    },
    stella: {
      name: "Stella Lourenço Lage",
      nickname: "",
      title: "Co-founder @ C&S Soluções | Creative Lead @ Estúdios Zinho · Unity & UI (7+ years)",
      location: "Brazil · Remote-friendly",
      languages: "Portuguese (Native) · English (Full Professional)",
      bio: [
        "At C&S Soluções, she handles company management, operations, commercial relations, and contracts — and leads the creative direction of Estúdios Zinho. On the technical side, she has 7+ years of Unity programming focused on responsive, dynamic game UI (BitCake Studio, Rogue Snail, and Kinship Entertainment).",
        "Experience with multi-culture localization, internal Unity tooling to automate manual workflows, backend configuration integration, and cross-team process optimization across art, UI/UX, QA, and engineering."
      ],
      experience: {
        items: [
          {
            hash: "f1b3d7a",
            ref: "HEAD -> stella",
            company: "C&S Soluções",
            period: "Present",
            role: "Co-founder",
            bullets: [
              "Company management, operations, commercial relations, contracts, and creative lead of Estúdios Zinho."
            ]
          },
          {
            hash: "e2c8a4b",
            ref: "",
            company: "BitCake Studio",
            period: "Mar/2024 – Present",
            role: "UI Programmer (Atomic Picnic)",
            bullets: [
              "UI creation, maintenance, and refactoring in Unity collaborating closely with UI/UX.",
              "Multi-culture localization support (font compatibility and UI adaptation) and quality-of-life improvements."
            ]
          },
          {
            hash: "a7d4f1c",
            ref: "",
            company: "Rogue Snail",
            period: "Nov/2021 – Nov/2023",
            role: "Unity Programmer (Relic Hunters: Rebels & Legend)",
            bullets: [
              "Unity UI development and maintenance, multi-culture localization, and project process optimization.",
              "Internal playtests and direct QA support for bug identification and reproduction."
            ]
          },
          {
            hash: "8c5e2b9",
            ref: "",
            company: "Kinship Entertainment",
            period: "Feb/2019 – Nov/2021",
            role: "Unity Programmer (Skydome)",
            bullets: [
              "UI development across UI/UX, front-end, and back-end; configuration setup integrating backend feature models.",
              "Internal Unity tools automating manual processes and direct QA support."
            ]
          },
          {
            hash: "5b2a9e3",
            ref: "",
            company: "Arch Works",
            period: "Aug/2018 – Jan/2019",
            role: "UI Programming Intern",
            bullets: [
              "UI creation, maintenance, and refactoring in Unity for a mobile game."
            ]
          }
        ],
        education: {
          hash: "1e9d0c4",
          ref: "root",
          degree: "B.A. in Game Design — Universidade Anhembi Morumbi (2016 – 2019)",
          details: [
            "Technical Diploma in Computer Science — IFSULDEMINAS (2013 – 2015)",
            "Honors: \"Florescer\" — BIG Impact Finalist (Social Matters, 2018) & NEXT Exhibit showcase (2018)"
          ]
        }
      }
    },
    clara: {
      name: "Clara Anna",
      nickname: "",
      title: "Co-founder @ C&S Soluções (Consultancy) | Senior Back-end Engineer & Architect (10+ years)",
      location: "Brazil · Remote-friendly",
      languages: "Portuguese (Native) · English (Full Professional)",
      bio: [
        "Back-end software engineer (10+ years) and recovering Java dev. I design and build software that talks to a bit of everything — from React/React Native front-ends and Unity apps to data lakes and third-party services — and make sure it all stays up in production.",
        "Today I lead the consultancy branch at C&S Soluções (custom development and architecture), while building Estúdios Zinho in parallel with Stella and running self-hosted projects on my homelab."
      ],
      experience: {
        items: [
          {
            hash: "d4a9c2e",
            ref: "HEAD -> clara",
            company: "C&S Soluções",
            period: "Present",
            role: "Co-founder",
            bullets: [
              "Head of consultancy: solutions architecture and custom engineering delivery for clients (back-end, cloud, integrations, and data)."
            ]
          },
          {
            hash: "c8f2a1d",
            ref: "",
            company: "Dinx App",
            period: "Jan/2026 – Present",
            role: "Senior Back-end Developer / Solutions Architect",
            bullets: [
              "Cross-platform architecture integrating Unity app, React Native, and React back-office via Node.js BFFs on GCP.",
              "Data Lake built from scratch: Python extractors on Cloud Functions + BigQuery (Medallion Architecture: Bronze/Silver/Gold).",
              "Practical AI adoption in the SDLC and support for product initiatives."
            ]
          },
          {
            hash: "9a4e7b2",
            ref: "",
            company: "Itaú Unibanco",
            period: "May/2024 – Nov/2025",
            role: "Back-end Engineer (Payments / PIX)",
            bullets: [
              "Java/Kotlin microservices on AWS; maintenance of PIX query API handling 7–8 billion requests/month.",
              "Observability (Datadog, CloudWatch, Trace ID), Kafka messaging, and resilient testing (Robot Framework + service virtualization)."
            ]
          },
          {
            hash: "6d1c3f8",
            ref: "",
            company: "Onnitech",
            period: "",
            role: "Tech Lead",
            bullets: [
              "Flexible benefits platform in Java (Spring Boot), Keycloak, AWS, and SQL; architecture forums leadership and client focal point."
            ]
          },
          {
            hash: "4b8a0e5",
            ref: "",
            company: "Grupo O Estado de São Paulo (Estadão)",
            period: "Oct/2021 – Jun/2022",
            role: "Tech Lead",
            bullets: [
              "Led 2 squads, legacy system modernization, and high-volume data migrations."
            ]
          },
          {
            hash: "2f5d9c1",
            ref: "tag: teaching",
            company: "FIAP",
            period: "",
            role: "Lecturer",
            bullets: [
              "Taught Domain-Driven Design (DDD) in Java."
            ]
          }
        ],
        education: {
          hash: "0a1b2c3",
          ref: "root",
          degree: "Analysis and Systems Development — Unicamp (2020)"
        }
      }
    },
    projects: {
      totalLine: "total 6 repositories · click to expand technical context",
      items: [
        {
          id: "health-tracker",
          name: "health-tracker",
          perms: "drwxr-xr-x",
          category: "self-hosted / ci-cd",
          repo: "https://github.com/lennontsky/health-tracker",
          tags: ["TypeScript", "Node.js", "Docker", "PostgreSQL", "GitHub Actions", "Bash"],
          summary: "Self-hosted family app for tracking medications, habits, appointments, and plants without selling your data.",
          techContext: "4 GitHub Actions CI/CD pipelines, multi-environment Docker (dev/staging/prod), Bash/Node scripts (deploy, backup/restore), SQLite→PostgreSQL ETL, and ADRs."
        },
        {
          id: "finance-tracker",
          name: "finance-tracker",
          perms: "drwxr-xr-x",
          category: "domain / monorepo",
          repo: "https://github.com/lennontsky/finance-tracker",
          tags: ["TypeScript", "pnpm", "Fastify 5", "Drizzle ORM", "PostgreSQL 17", "React", "Swagger", "Docker"],
          summary: "100% local-first personal and business (PF/PJ) finance tracker that started inside health-tracker and spun off into its own repo.",
          techContext: "Domain decomposition in a pnpm monorepo, Fastify 5, Drizzle ORM, PostgreSQL 17, React, Swagger, and Docker."
        },
        {
          id: "homelab-bot",
          name: "homelab-bot",
          perms: "drwxr-xr-x",
          category: "liveops / observability",
          repo: "https://github.com/lennontsky/homelab-bot",
          tags: ["TypeScript", "Discord.js", "Docker", "Vitest"],
          summary: "Read-only Discord bot to watch my containers, check backups, and ping me when something goes down in the homelab.",
          techContext: "TypeScript, Discord.js, Docker, host metrics, heartbeats, state-machine/hysteresis alerting, local OCR, and Vitest test suites."
        },
        {
          id: "tab-finder",
          name: "tab-finder",
          perms: "drwxr-xr-x",
          category: "local-first / scraping",
          repo: "https://github.com/lennontsky/tab-finder",
          tags: ["TypeScript", "Fastify", "JSON Schema"],
          summary: "Local tool to search, download, and organize Guitar Pro (.gp*) tabs integrated with TuxGuitar.",
          techContext: "TypeScript/Fastify, parallel multi-provider scraping (Promise.allSettled), JSON Schema contracts, and path traversal protection."
        },
        {
          id: "vehicles-api",
          name: "vehicles-api",
          perms: "drwxr-xr-x",
          category: "java / resilience",
          repo: "https://github.com/lennontsky/vehicles-api",
          tags: ["Java 17", "Spring Boot 3", "Flyway", "OpenAPI", "Docker"],
          summary: "Java 17 / Spring Boot 3 REST API for vehicle management with external API resilience.",
          techContext: "Flyway migrations, automatic fallback, OpenAPI/Swagger, non-root Docker image, and layered unit tests."
        },
        {
          id: "joguinhos-em-tudo",
          name: "joguinhos-em-tudo",
          perms: "drwxr-xr-x",
          category: "open-source",
          repo: "https://github.com/lennontsky/joguinhos-em-tudo",
          tags: ["Python", "C#", "Open Source"],
          summary: "Open-source mini-games project with Python and C# and community contributions.",
          techContext: ""
        }
      ],
      privateNote: "Much of our production work (high-scale microservices, AWS/GCP, Kafka, Datadog, BigQuery, and Unity integrations/UI) lives in private repositories."
    },
    zinho: {
      title: "Estúdios Zinho",
      status: "status: tbd",
      statusLabel: "early conception stage",
      text: "Independent creative branch focused on original games. A space of our own to explore game design, mechanics, and prototypes with technical and creative freedom, outside consultancy constraints. Scope, genre, and first project are still being defined."
    },
    stack: [
      {
        category: "Languages",
        items: ["Java", "Kotlin", "C#", "TypeScript/Node.js", "Python", "SQL", "Bash"]
      },
      {
        category: "Back-end, Unity & UI",
        items: ["Spring Boot", "Fastify", "Microservices", "BFFs", "DDD", "REST/OpenAPI", "Kafka", "Unity", "UI Engineering", "Internal Unity Tools", "Localization"]
      },
      {
        category: "Cloud & Infra",
        items: ["AWS", "GCP", "Docker", "Kubernetes", "GitHub Actions (CI/CD)", "Linux/Self-hosting"]
      },
      {
        category: "Data & Observability",
        items: ["PostgreSQL", "MySQL", "BigQuery", "Drizzle ORM", "Flyway", "Datadog", "CloudWatch"]
      }
    ],
    contact: {
      emailLabel: "Business",
      stellaLabel: "Stella Lage",
      claraLabel: "Clara Anna",
      githubLabel: "GitHub"
    },
    terminal: {
      helpTitle: "Available commands:",
      commands: [
        ["help", "Show this help message and shortcuts"],
        ["cs", "Back to top / C&S Soluções (alias: home)"],
        ["cases", "Architecture and production cases (alias: case, homelab)"],
        ["clara", "Clara Anna — Co-founder chapter (alias: whoami, exp)"],
        ["stella", "Stella Lourenço Lage — Co-founder chapter"],
        ["labs", "Open-source and public repos (alias: projects, ls, ls -la, tree)"],
        ["open <repo>", "Expand and focus a project (alias: cat <repo>)"],
        ["zinho", "Open Estúdios Zinho note"],
        ["stack", "Jump to technical stack (alias: cat stack)"],
        ["cat cv", "Print C&S Soluções, Clara Anna & Stella summary"],
        ["contact", "Jump to links and contact"],
        ["lang [pt|en|fr]", "Toggle or set interface language"],
        ["clear", "Clear terminal output drawer"]
      ],
      shortcutsTitle: "Keyboard shortcuts (outside input):",
      shortcuts: [
        ["1-7", "Jump to section (cs .. contact)"],
        ["j / k", "Next / previous section"],
        ["/", "Focus terminal prompt"],
        ["?", "Show help"],
        ["Tab", "Autocomplete command or project name"],
        ["↑ / ↓", "Command history"],
        ["Esc", "Blur prompt or close output drawer"]
      ],
      unknownCommand: "command not found: {cmd}. Type 'help' for available commands.",
      projectNotFound: "project not found: {arg}. Try 'projects' to see valid names.",
      missingProjectArg: "usage: open <project>. Try 'projects' to see valid names.",
      langSwitched: "Language set to EN.",
      invalidLang: "usage: lang | lang pt | lang en | lang fr",
      openedProject: "Opened {name} → {url}"
    }
  },

  fr: {
    metaTitle: "C&S Soluções — Ingénierie de systèmes interconnectés & Architecture",
    manualHeader: {
      left: "CS-SOLUCOES(1)",
      center: "Ingénierie logicielle · Clara Anna & Stella",
      right: "BRÉSIL"
    },
    nav: [
      { id: "cs", key: "1", label: "cs" },
      { id: "cases", key: "2", label: "cases" },
      { id: "clara", key: "3", label: "clara" },
      { id: "stella", key: "4", label: "stella" },
      { id: "labs", key: "5", label: "labs" },
      { id: "stack", key: "6", label: "stack" },
      { id: "contact", key: "7", label: "contact" }
    ],
    ui: {
      skipToContent: "Aller au contenu",
      expandAll: "+ tout déplier",
      collapseAll: "- tout replier",
      promptHint: "tapez 'help' ou appuyez sur '/'",
      clearDrawer: "effacer",
      closeDrawer: "esc",
      backToTop: "haut",
      footerNote: "cs@solucoes · HTML/CSS/JS pur · GitHub Pages",
      placeholderNotice: "Lien non configuré. Mettez à jour meta.links.{key} dans data/content.js.",
      labels: {
        role: "RÔLE",
        location: "LIEU",
        languages: "LANGUES",
        bio: "BIO",
        links: "LIENS",
        education: "FORMATION",
        techContext: "Contexte technique",
        caseRepos: "DÉPÔTS",
        source: "Dépôt",
        status: "STATUT",
        csWhat: "PHILOSOPHIE",
        csServices: "CE QUE NOUS RÉSOLVONS",
        csAudience: "POUR QUI",
        csPartners: "ASSOCIÉES",
        csWhy: "POURQUOI NOUS",
        csContact: "CONTACT",
        readChapter: "voir profil ↓",
        historyCmd: "git log --graph --oneline",
        labsSubtitle: "Dépôts publics, expérimentations homelab et open source — pour celles et ceux qui veulent lire le code de près.",
        available: "En activité — ouvertes aux échanges avec des partenaires, projets sur mesure, conseil en architecture ou missions techniques"
      },
      sections: {
        cs: { command: "man cs-solucoes", title: "CONSEIL" },
        cases: { command: "cat ./cases/*.txt", title: "CAS" },
        caseHomelab: { command: "cat ./cases/homelab.txt", title: "CAS 01 · EN PRATIQUE" },
        caseProduction: { command: "cat ./cases/production.txt", title: "CAS 02 · EN PRODUCTION" },
        clara: { command: "whoami --clara", title: "CO-FONDATRICE" },
        stella: { command: "whoami --stella", title: "CO-FONDATRICE" },
        labs: { command: "ls -la ~/labs", title: "OPEN-SOURCE & LABS" },
        zinho: { command: "cat ~/labs/studios-zinho.txt", title: "LABO CRÉATIF" },
        stack: { command: "cat /etc/stack.conf", title: "STACK" },
        contact: { command: "cat ~/.contact", title: "CONTACT" }
      }
    },
    cs: {
      title: "C&S Soluções",
      tagline: "Cabinet d'ingénierie de systèmes & architecture · Brésil · Remote-friendly",
      status: "status: open_for_projects",
      whatIs: "Ingénierie de systèmes interconnectés sur mesure pour des besoins réels. Sans réinventer la roue : nous comprenons le problème, réutilisons ce qui fonctionne déjà dans votre écosystème et concevons les intégrations et automatisations qui font tout communiquer.",
      services: [
        "Automatisation et intégration de bout en bout : relier les outils du quotidien (chatbots, API, tableurs, bases de données, infra) pour supprimer le travail manuel sans créer de logiciel inutile.",
        "Architecture et développement back-end (API, microservices, BFF et modernisation de systèmes legacy).",
        "Intégration entre écosystèmes variés (front-ends React/React Native, apps Unity, passerelles de paiement et API tierces).",
        "Ingénierie des données et data lakes cloud (extraction, modélisation et couches analytiques).",
        "Observabilité, CI/CD et automatisation d'outillage interne."
      ],
      audience: "Startups et entreprises tech ayant besoin d'ingénierie et d'architecture senior — pour poser des fondations solides, débloquer des intégrations complexes ou renforcer l'équipe sur des livraisons critiques.",
      partners: [
        {
          id: "clara",
          name: "Clara Anna",
          role: "Co-fondatrice",
          desc: "Responsable du pôle conseil — architecture logicielle, back-end, cloud, données et livraisons techniques (10+ ans de développement)."
        },
        {
          id: "stella",
          name: "Stella Lourenço Lage",
          role: "Co-fondatrice",
          desc: "Gestion de l'entreprise, opérations, relations commerciales et direction créative d'Estúdios Zinho. Programmeuse Unity & UI (7+ ans)."
        }
      ],
      whyUs: "Contact direct avec les personnes qui conçoivent et écrivent le code (sans intermédiaires), priorité aux solutions maintenables sans sur-ingénierie et solide expérience sur des systèmes en production à grande échelle.",
      statusNote: "En activité — ouvertes aux échanges avec des partenaires, projets sur mesure, conseil en architecture ou missions techniques."
    },
    caseProduction: {
      title: "En production : back-end à grande échelle, données et jeux live",
      intro: "Une grande partie du bagage technique de C&S Soluções provient de systèmes privés en production. Voici les contextes que nous avons opérés :",
      items: [
        {
          domain: "CROSS-PLATFORM & DATA LAKE · GCP",
          title: "Unity, React Native, back-office et couche analytique",
          desc: "Architecture reliant app Unity, React Native et back-office React via des BFF Node.js/TypeScript sur GCP, ainsi qu'un Data Lake construit de zéro (Python sur Cloud Functions + BigQuery en Medallion Bronze/Silver/Gold)."
        },
        {
          domain: "PAIEMENTS À HAUTE ÉCHELLE · AWS",
          title: "Microservices PIX, messaging et observabilité",
          desc: "Microservices Java/Kotlin dans l'écosystème PIX (API de consultation à 7–8 milliards de requêtes/mois), Kafka, observabilité (Datadog, CloudWatch, Trace ID) et tests résilients (Robot Framework + virtualisation)."
        },
        {
          domain: "JEUX LIVE, UI & OUTILLAGE · UNITY/C#",
          title: "Interfaces réactives, localisation et automatisation",
          desc: "Développement et refactoring d'UI réactives, localisation multiculturelle, intégration de configurations back-end et outils internes Unity éliminant les tâches manuelles (BitCake Studio, Rogue Snail et Kinship Entertainment)."
        }
      ]
    },
    caseHomelab: {
      title: "En pratique : un écosystème réel sans réinventer la roue",
      context: "Plutôt que de créer un nouveau tableau de bord pour chaque tâche domestique, j'ai utilisé Discord comme interface unique pour orchestrer différents services sur mon homelab.",
      diagramDesktop: [
        "[ Discord ] --> [ homelab-bot ]",
        "                      |",
        "   +------------------+----------------------------------------------------+",
        "   | 1. Infra & LiveOps                                                    |",
        "   |    Conteneurs Docker, heartbeats, sauvegardes et alertes              |",
        "   +-----------------------------------------------------------------------+",
        "   | 2. Automatisation financière (Pix)                                    |",
        "   |    Reçu sur Discord -> OCR local -> finance-tracker (Postgres)        |",
        "   |    communication via un réseau Docker privé                           |",
        "   +-----------------------------------------------------------------------+",
        "   | 3. Serveurs de jeu à la demande                                       |",
        "   |    Commandes Discord pour démarrer et arrêter le serveur Palworld     |",
        "   +-----------------------------------------------------------------------+"
      ].join("\n"),
      diagramMobile: [
        "[ Discord ]",
        "    |",
        "    v",
        "[ homelab-bot ]",
        "    |-- 1. Infra & LiveOps",
        "    |   Docker, heartbeats,",
        "    |   sauvegardes et alertes",
        "    |",
        "    |-- 2. Finance (Pix)",
        "    |   Reçu -> OCR local",
        "    |   -> finance-tracker (Postgres)",
        "    |   via réseau Docker privé",
        "    |",
        "    `-- 3. Serveurs à la demande",
        "        Démarrer / arrêter Palworld"
      ].join("\n"),
      links: [
        { label: "lennontsky/homelab-bot", url: "https://github.com/lennontsky/homelab-bot" },
        { label: "lennontsky/finance-tracker", url: "https://github.com/lennontsky/finance-tracker" }
      ],
      closing: "C'est exactement cette logique — comprendre le flux réel et relier les bonnes briques — que nous appliquons aux projets de C&S Soluções."
    },
    stella: {
      name: "Stella Lourenço Lage",
      nickname: "",
      title: "Co-fondatrice @ C&S Soluções | Direction créative @ Estúdios Zinho · Unity & UI (7+ ans)",
      location: "Brésil · Remote-friendly",
      languages: "Portugais (Langue maternelle) · Anglais (Professionnel complet)",
      bio: [
        "Chez C&S Soluções, elle assure la gestion de l'entreprise, les opérations, les relations commerciales et les contrats — tout en portant la direction créative d'Estúdios Zinho. Côté technique, elle développe depuis 7+ ans sous Unity des interfaces de jeu réactives et dynamiques (BitCake Studio, Rogue Snail et Kinship Entertainment).",
        "Expérience en localisation multiculturelle, outillage interne Unity pour automatiser les tâches manuelles, intégration de configurations back-end et optimisation des flux entre art, UI/UX, QA et ingénierie."
      ],
      experience: {
        items: [
          {
            hash: "f1b3d7a",
            ref: "HEAD -> stella",
            company: "C&S Soluções",
            period: "Actuel",
            role: "Co-fondatrice",
            bullets: [
              "Gestion de l'entreprise, opérations, relations commerciales, contrats et direction créative d'Estúdios Zinho."
            ]
          },
          {
            hash: "e2c8a4b",
            ref: "",
            company: "BitCake Studio",
            period: "Mars/2024 – Actuel",
            role: "UI Programmer (Atomic Picnic)",
            bullets: [
              "Création, maintenance et refactoring d'UI sous Unity en étroite collaboration avec l'équipe UI/UX.",
              "Support de localisation multiculturelle (compatibilité des polices et adaptation des interfaces) et améliorations QoL."
            ]
          },
          {
            hash: "a7d4f1c",
            ref: "",
            company: "Rogue Snail",
            period: "Nov/2021 – Nov/2023",
            role: "Unity Programmer (Relic Hunters: Rebels & Legend)",
            bullets: [
              "Développement et maintenance d'UI Unity, localisation multiculturelle et optimisation des processus projet.",
              "Playtests internes et appui direct à la QA pour identifier et reproduire les bugs."
            ]
          },
          {
            hash: "8c5e2b9",
            ref: "",
            company: "Kinship Entertainment",
            period: "Fév/2019 – Nov/2021",
            role: "Unity Programmer (Skydome)",
            bullets: [
              "Développement d'UI reliant UI/UX, front-end et back-end ; configurations intégrant les modèles back-end.",
              "Outils internes Unity automatisant des processus manuels et support QA."
            ]
          },
          {
            hash: "5b2a9e3",
            ref: "",
            company: "Arch Works",
            period: "Août/2018 – Jan/2019",
            role: "UI Programming Intern",
            bullets: [
              "Création, maintenance et refactoring d'UI sous Unity pour jeu mobile."
            ]
          }
        ],
        education: {
          hash: "1e9d0c4",
          ref: "root",
          degree: "Licence en Game Design — Universidade Anhembi Morumbi (2016 – 2019)",
          details: [
            "Diplôme technique en informatique — IFSULDEMINAS (2013 – 2015)",
            "Distinctions : \"Florescer\" — Finaliste BIG Impact (Social Matters, 2018) et exposition NEXT Exhibit (2018)"
          ]
        }
      }
    },
    clara: {
      name: "Clara Anna",
      nickname: "",
      title: "Co-fondatrice @ C&S Soluções (Conseil) | Ingénieure Back-end Senior & Architecte (10+ ans)",
      location: "Brésil · Remote-friendly",
      languages: "Portugais (Langue maternelle) · Anglais (Professionnel complet)",
      bio: [
        "Ingénieure back-end (10+ ans) et développeuse Java en voie de guérison. Je conçois et développe des logiciels qui dialoguent avec un peu de tout — des front-ends React/React Native et apps Unity aux data lakes et services tiers — en veillant à ce que tout reste debout en production.",
        "Aujourd'hui je dirige le pôle conseil de C&S Soluções (développement et architecture sur mesure), tout en construisant Estúdios Zinho en parallèle avec Stella et en maintenant des services self-hosted sur mon homelab."
      ],
      experience: {
        items: [
          {
            hash: "d4a9c2e",
            ref: "HEAD -> clara",
            company: "C&S Soluções",
            period: "Actuel",
            role: "Co-fondatrice",
            bullets: [
              "Direction du pôle conseil : architecture logicielle et développement sur mesure pour clients (back-end, cloud, intégrations et données)."
            ]
          },
          {
            hash: "c8f2a1d",
            ref: "",
            company: "Dinx App",
            period: "Jan/2026 – Actuel",
            role: "Senior Back-end Developer / Solutions Architect",
            bullets: [
              "Architecture cross-platform intégrant app Unity, React Native et back-office React via des BFF Node.js sur GCP.",
              "Data Lake bâti de zéro : extracteurs Python sur Cloud Functions + BigQuery (Architecture Medallion : Bronze/Silver/Gold).",
              "Adoption pratique de l'IA dans le cycle de développement (SDLC) et appui produit."
            ]
          },
          {
            hash: "9a4e7b2",
            ref: "",
            company: "Itaú Unibanco",
            period: "Mai/2024 – Nov/2025",
            role: "Back-end Engineer (Paiements / PIX)",
            bullets: [
              "Microservices Java/Kotlin sur AWS ; maintenance d'une API de consultation PIX traitant 7–8 milliards de requêtes/mois.",
              "Observabilité (Datadog, CloudWatch, Trace ID), Kafka et tests résilients (Robot Framework + virtualisation de services)."
            ]
          },
          {
            hash: "6d1c3f8",
            ref: "",
            company: "Onnitech",
            period: "",
            role: "Tech Lead",
            bullets: [
              "Plateforme d'avantages flexibles en Java (Spring Boot), Keycloak, AWS et SQL ; animation des forums d'architecture et contact client."
            ]
          },
          {
            hash: "4b8a0e5",
            ref: "",
            company: "Grupo O Estado de São Paulo (Estadão)",
            period: "Oct/2021 – Juin/2022",
            role: "Tech Lead",
            bullets: [
              "Management de 2 squads, modernisation de systèmes legacy et migrations de données à fort volume."
            ]
          },
          {
            hash: "2f5d9c1",
            ref: "tag: enseignement",
            company: "FIAP",
            period: "",
            role: "Enseignante",
            bullets: [
              "Cours de Domain-Driven Design (DDD) en Java."
            ]
          }
        ],
        education: {
          hash: "0a1b2c3",
          ref: "root",
          degree: "Analyse et développement de systèmes — Unicamp (2020)"
        }
      }
    },
    projects: {
      totalLine: "total 6 dépôts · cliquez pour afficher le contexte technique",
      items: [
        {
          id: "health-tracker",
          name: "health-tracker",
          perms: "drwxr-xr-x",
          category: "self-hosted / ci-cd",
          repo: "https://github.com/lennontsky/health-tracker",
          tags: ["TypeScript", "Node.js", "Docker", "PostgreSQL", "GitHub Actions", "Bash"],
          summary: "App familiale self-hosted pour suivre traitements, habitudes, rendez-vous et plantes sans revendre ses données.",
          techContext: "4 pipelines CI/CD GitHub Actions, Docker multi-environnement (dev/staging/prod), scripts Bash/Node (déploiement, backup/restore), ETL SQLite→PostgreSQL et ADR."
        },
        {
          id: "finance-tracker",
          name: "finance-tracker",
          perms: "drwxr-xr-x",
          category: "domain / monorepo",
          repo: "https://github.com/lennontsky/finance-tracker",
          tags: ["TypeScript", "pnpm", "Fastify 5", "Drizzle ORM", "PostgreSQL 17", "React", "Swagger", "Docker"],
          summary: "Gestionnaire financier personnel et pro (PF/PJ) 100% local-first né dans health-tracker avant de devenir un dépôt dédié.",
          techContext: "Découpage de domaine en monorepo pnpm, Fastify 5, Drizzle ORM, PostgreSQL 17, React, Swagger et Docker."
        },
        {
          id: "homelab-bot",
          name: "homelab-bot",
          perms: "drwxr-xr-x",
          category: "liveops / observabilité",
          repo: "https://github.com/lennontsky/homelab-bot",
          tags: ["TypeScript", "Discord.js", "Docker", "Vitest"],
          summary: "Bot Discord en lecture seule pour surveiller mes conteneurs, vérifier les backups et alerter quand un service tombe.",
          techContext: "TypeScript, Discord.js, Docker, métriques hôte, heartbeats, alertes par machine à états/hystérésis, OCR local et tests Vitest."
        },
        {
          id: "tab-finder",
          name: "tab-finder",
          perms: "drwxr-xr-x",
          category: "local-first / scraping",
          repo: "https://github.com/lennontsky/tab-finder",
          tags: ["TypeScript", "Fastify", "JSON Schema"],
          summary: "Outil local pour rechercher, télécharger et organiser des tablatures Guitar Pro (.gp*) intégré à TuxGuitar.",
          techContext: "TypeScript/Fastify, scraping parallèle multi-fournisseurs (Promise.allSettled), contrats JSON Schema et protection path traversal."
        },
        {
          id: "vehicles-api",
          name: "vehicles-api",
          perms: "drwxr-xr-x",
          category: "java / résilience",
          repo: "https://github.com/lennontsky/vehicles-api",
          tags: ["Java 17", "Spring Boot 3", "Flyway", "OpenAPI", "Docker"],
          summary: "API REST Java 17 / Spring Boot 3 de gestion de véhicules avec résilience sur API externe.",
          techContext: "Migrations Flyway, fallback automatique, OpenAPI/Swagger, image Docker non-root et tests unitaires en couches."
        },
        {
          id: "joguinhos-em-tudo",
          name: "joguinhos-em-tudo",
          perms: "drwxr-xr-x",
          category: "open-source",
          repo: "https://github.com/lennontsky/joguinhos-em-tudo",
          tags: ["Python", "C#", "Open Source"],
          summary: "Projet open source de mini-jeux en Python et C# avec contributions de la communauté.",
          techContext: ""
        }
      ],
      privateNote: "Une grande partie de notre travail en production (microservices à grande échelle, AWS/GCP, Kafka, Datadog, BigQuery et intégrations/UI Unity) réside dans des dépôts privés."
    },
    zinho: {
      title: "Estúdios Zinho",
      status: "status: tbd",
      statusLabel: "phase initiale de conception",
      text: "Branche créative indépendante dédiée aux jeux originaux. Un espace propre pour explorer game design, mécaniques et prototypes en toute liberté technique et créative, hors contraintes de conseil. Périmètre, genre et premier projet encore en cours de définition."
    },
    stack: [
      {
        category: "Langages",
        items: ["Java", "Kotlin", "C#", "TypeScript/Node.js", "Python", "SQL", "Bash"]
      },
      {
        category: "Back-end, Unity & UI",
        items: ["Spring Boot", "Fastify", "Microservices", "BFF", "DDD", "REST/OpenAPI", "Kafka", "Unity", "UI Engineering", "Outils internes Unity", "Localisation"]
      },
      {
        category: "Cloud & Infra",
        items: ["AWS", "GCP", "Docker", "Kubernetes", "GitHub Actions (CI/CD)", "Linux/Self-hosting"]
      },
      {
        category: "Données & Observabilité",
        items: ["PostgreSQL", "MySQL", "BigQuery", "Drizzle ORM", "Flyway", "Datadog", "CloudWatch"]
      }
    ],
    contact: {
      emailLabel: "Commercial",
      claraLabel: "Clara Anna",
      stellaLabel: "Stella Lage",
      githubLabel: "GitHub"
    },
    terminal: {
      helpTitle: "Commandes disponibles :",
      commands: [
        ["help", "Affiche cette aide et les raccourcis clavier"],
        ["cs", "Retour en haut / C&S Soluções (alias : home)"],
        ["cases", "Cas d'architecture et production (alias : case, homelab)"],
        ["clara", "Profil Clara Anna — Co-fondatrice (alias : whoami, exp)"],
        ["stella", "Profil Stella Lourenço Lage — Co-fondatrice"],
        ["labs", "Open source et dépôts publics (alias : projects, ls, ls -la, tree)"],
        ["open <repo>", "Ouvre et cible un projet (alias : cat <repo>)"],
        ["zinho", "Affiche la note Estúdios Zinho"],
        ["stack", "Aller à la stack technique (alias : cat stack)"],
        ["cat cv", "Affiche le résumé C&S Soluções, Clara Anna et Stella"],
        ["contact", "Aller aux liens et contacts"],
        ["lang [pt|en|fr]", "Change ou définit la langue"],
        ["clear", "Efface la sortie du terminal"]
      ],
      shortcutsTitle: "Raccourcis clavier (hors saisie) :",
      shortcuts: [
        ["1-7", "Aller à une section (cs .. contact)"],
        ["j / k", "Section suivante / précédente"],
        ["/", "Focaliser le prompt"],
        ["?", "Afficher l'aide"],
        ["Tab", "Autocompléter une commande ou un projet"],
        ["↑ / ↓", "Historique des commandes"],
        ["Esc", "Quitter le prompt ou fermer la sortie"]
      ],
      unknownCommand: "commande introuvable : {cmd}. Tapez 'help' pour voir la liste.",
      projectNotFound: "projet introuvable : {arg}. Essayez 'projects' pour voir les noms.",
      missingProjectArg: "usage : open <projet>. Essayez 'projects' pour voir les noms.",
      langSwitched: "Langue définie sur FR.",
      invalidLang: "usage : lang | lang pt | lang en | lang fr",
      openedProject: "Ouvert : {name} → {url}"
    }
  }
};
