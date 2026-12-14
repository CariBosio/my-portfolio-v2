// src/data/translations.js
export const translations = {
  es: {
    nav: {
      home: "Inicio",
      bio: "Sobre mí",
      projects: "Proyectos",
      contact: "Contacto",
    },
    hero: {
      title: "Carina Bosio",
      subtitle: "Psicóloga & Creative Frontend Developer",
      scroll: "Explorar",
      altPortrait: "Retrato de Carina Bosio",
    },

    bio: {
      tabDev: "Estructura",
      tabPsych: "Sentido",
      dev: {
        title: "La Desarrolladora",
        subtitle: "La Estructura",
        text: "La arquitectura lo sostiene todo. Utilizo React y metodologías de Clean Code para construir cimientos sólidos. Me obsesiona la performance y la escalabilidad, porque una gran experiencia necesita una estructura invisible pero perfecta.",
        tags: [
          "Ecosistema React",
          "Arquitectura",
          "Código Limpio",
          "Rendimiento",
        ],
      },
      psych: {
        title: "La Psicóloga",
        subtitle: "El Sentido",
        text: "El código sin propósito está vacío. Mi formación en psicología me permite anticipar frustraciones y diseñar flujos que se sienten naturales. No solo programo interacciones, diseño la emoción detrás de cada movimiento.",
        tags: [
          "Empatía",
          "Conducta del Usuario",
          "Lógica UX",
          "Diseño Emocional",
        ],
      },
    },
    marquee: {
      row1: "DESARROLLO CREATIVO — PSICOLOGÍA — REACT — ",
      row2: "CÓDIGO LIMPIO — DISEÑO DE INTERACCIÓN — GSAP — UI/UX — ",
    },

    projects: {
      sectionTitle: "Proyectos Destacados",
      viewLive: "Visitar",
      viewCode: "Código",
      labTrigger: "LAB & EXP",
      labTriggerAria: "Abrir galería de experimentos y laboratorio",
      labTag: "Archivo & Exploración",
      labTitle: "Laboratorio & Experimentos",
      labSubtitle: "Exploraciones técnicas, microinteracciones y shaders",
      descriptions: {
        nuevamente:
          "Suite B2B de autoría pedagógica con IA que transforma documentación técnica densa en rutas formativas de 5 estaciones interactivas, con anclaje RAG estricto y persistencia en OCI.",
        mentis:
          "Asistente clínico institucional con arquitectura RAG para recuperación contextual de información y flujos conversacionales empáticos.",
        wordScroll:
          "Experimento editorial interactivo con scrollytelling cinemático mediante GSAP y Lenis. Integra búsqueda semántica por intención con Google Gemini, micro-reseñas generadas dinámicamente ('La Esencia') y cartografía interactiva montada sobre una arquitectura serverless con Neon PostgreSQL.",
        qualityTrack:
          "Plataforma de aseguramiento y trazabilidad de calidad desarrollada en equipo simulando estándares corporativos ágiles.",
      },
    },
    contact: {
      titleLine1: "Iniciemos",
      titleLine2: "un proyecto",
      titleLine3: "juntos",
      cta: "Hablemos",
      based: "Desde Argentina",
      tagline: "Lógica para máquinas, empatía para personas",
      resume: "Currículum",
      links: {
        email: "Email",
        linkedin: "LinkedIn",
        github: "GitHub",
        codepen: "CodePen",
        whatsapp: "WhatsApp",
        resume: "Currículum",
      },
    },
    resumeDossier: {
      header: {
        eyebrow: "DOSSIER EJECUTIVO // 2026",
        role: "Frontend Engineer | React & TypeScript Specialist, UX/UI Strategist & AI-Driven Developer",
        downloadPdf: "Descargar PDF",
        close: "Cerrar Dossier",
      },
      tabs: {
        dossier: "Vista Curada",
        ai: "Preguntar a IA",
      },
      sections: {
        summaryTitle: "Perfil Híbrido",
        stackTitle: "Arquitectura & Stack",
        educationTitle: "Formación & Certificaciones",
        experienceTitle: "Trayectoria Profesional",
      },
      summary:
        "Ingeniera Frontend especializada en el ecosistema React y TypeScript, integrando Inteligencia Artificial Generativa (RAG, LLMs) y animaciones web de alto rendimiento. Mi formación de grado en Psicología aporta una lectura analítica del comportamiento humano para diseñar interfaces escalables, claras y centradas en las personas.",
      languages:
        "Español (Nativo) • Inglés (B1 - Lectura técnica y colaboración)",
      stack: [
        {
          category: "Frontend & Creative Dev",
          items: [
            "React 18",
            "TypeScript",
            "JavaScript ES6+",
            "Redux Toolkit",
            "GSAP",
            "Lenis",
            "SCSS / CSS Modules",
          ],
        },
        {
          category: "IA & Arquitectura RAG",
          items: [
            "Prompt Engineering",
            "RAG & LangGraph",
            "Google Gemini API",
            "OCI GenAI",
            "AI-Driven Workflows",
          ],
        },
        {
          category: "Backend, UX & Agile",
          items: [
            "Node.js",
            "Express",
            "PostgreSQL / Neon",
            "Prisma",
            "Figma (Cognitive UX)",
            "Git / SCRUM",
          ],
        },
      ],
      education: [
        {
          year: "2026",
          title:
            "ONE AI for Tech & Finalista Hackathon ONE G10 – LATAM (120 hs)",
          institution: "Oracle / Alura Latam & No Country",
        },
        {
          year: "2026",
          title: "OCI Certified AI Foundations Associate",
          institution: "Oracle Cloud Infrastructure",
        },
        {
          year: "2026",
          title: "Google AI Professional Certificate",
          institution: "Google",
        },

        {
          year: "2023",
          title: "Full Stack Web Development (+700 hs)",
          institution: "Henry Bootcamp",
        },
        {
          year: "2023",
          title: "Diseño UX/UI (208 hs) & Responsive Web Design (300 hs)",
          institution: "Codo a Codo 4.0 & freeCodeCamp",
        },
        {
          year: "UNC",
          title: "Licenciatura en Psicología",
          institution: "Universidad Nacional de Córdoba",
        },
      ],
      experience: [
        {
          role: "Full Stack & AI Integration Engineer",
          company: "Independent R&D — Córdoba, Argentina",
          period: "Ene 2026 – Presente",
          highlights: [
            "Arquitectura y desarrollo de suites con IA generativa y anclaje RAG estricto: NuevaMente (proyecto finalista del Hackathon ONE G10 – LATAM) y Mentis AI (asistente clínico contextual).",
            "Implementación de pipelines con Google Gemini, LangGraph y persistencia en Oracle Cloud Infrastructure (OCI) y Neon PostgreSQL serverless.",
            "Desarrollo de experiencias editoriales interactivas (World Scroll) con scrollytelling cinemático en GSAP y Lenis y búsqueda semántica por intención.",
          ],
        },
        {
          role: "Frontend Developer & Scrum Coordinator",
          company: "No Country (Simulación) — Remoto",
          period: "Ago 2026 – Sep 2026",
          highlights: [
            "Arquitectura frontend de QualityTrack, plataforma de trazabilidad digital con interfaces adaptativas ('Modo Planta').",
            "Coordinación de ceremonias Scrum, definición de backlog e integración ágil con backend.",
          ],
        },
        {
          role: "Frontend Developer, Project Leader & Tech Instructor",
          company: "Aptugo — Remoto",
          period: "Jun 2023 – Dic 2025",
          highlights: [
            "Liderazgo técnico frontend en plataformas institucionales y sistemas de gestión/reservas (Mental Test Lab, CAIM, TipTravel).",
            "Consumo de APIs REST complejas en tiempo real, refactorización para escalabilidad y optimización de performance.",
            "Diseño de bibliotecas de componentes reutilizables en React, code reviews y mentoría bajo estándares Clean Code.",
            "Docencia y mentoría tecnológica en programas de impacto social (Beta Hub de Globant, Oportunidades Únicas de UNICEF en escuelas rurales mediadas por TIC de Salta y Silver Tech +50), enseñando desarrollo web (HTML, CSS y herramientas visuales) para la creación de sus primeras páginas web.",
          ],
        },
        {
          role: "Frontend & UX Engineer (Simulación)",
          company: "Santex / XAcademy & No Country",
          period: "Feb 2023 – Oct 2023",
          highlights: [
            "Desarrollo de punta a punta de VolunTime (prototipado en Figma a React) y plataformas e-commerce / e-sports (Custom Sports con Mercado Pago y e/stadium).",
          ],
        },
      ],
      ai: {
        kicker: "// COPILOTO IA · ANCLAJE RAG ESTRICTO",
        subtitle:
          "Consultá sobre mi trayectoria, stack técnico o enfoque híbrido Psicología + IA.",
        welcomeMessage:
          "Hola, soy el asistente entrenado con el perfil de Carina Bosio. Podés preguntarme sobre su experiencia en React, sus certificaciones en IA (Oracle/Google) o cómo integra la Psicología en el desarrollo frontend.",
        youLabel: "Vos",
        placeholder: "Escribí tu pregunta sobre Carina...",
        sendBtn: "Enviar",
        prompts: [
          "¿Cómo combina Psicología y Frontend?",
          "Experiencia en IA, RAG y proyectos",
          "Resumen del stack para Tech Lead",
          "Disponibilidad e idiomas",
        ],
        knowledgeBase: {
          psychologyAndCode:
            "Carina es Licenciada en Psicología (UNC) y Frontend Engineer. Aplica principios cognitivos y análisis conductual para reducir la fricción en interfaces, diseñar flujos intuitivos, liderar equipos ágiles y facilitar procesos de aprendizaje técnico.",
          aiAndRag:
            "En 2026 obtuvo las certificaciones Oracle Cloud (OCI) AI Foundations Associate y Google AI Professional Certificate, y fue finalista del Hackathon ONE G10 – LATAM (Oracle / Alura / No Country). Aplicó arquitecturas RAG y agentes en NuevaMente (suite B2B con LangGraph y OCI), Mentis AI y World Scroll (con Google Gemini y Neon PostgreSQL).",
          techStack:
            "Su núcleo técnico es React 18, TypeScript, JavaScript (ES6+), Redux Toolkit y animaciones de alto rendimiento con GSAP y Lenis. En backend e integración trabaja con Node.js, Express, APIs REST, PostgreSQL / Neon y Prisma.",
          experience:
            "Lideró desarrollos frontend durante más de 2 años y medio en Aptugo (2023–2025) creando sistemas de componentes escalables y haciendo code reviews. Además, se desempeñó como docente y mentora enseñando HTML, CSS y desarrollo web a jóvenes (Beta Hub de Globant), estudiantes secundarios de escuelas rurales mediadas por TIC de Salta (Oportunidades Únicas de UNICEF) y adultos mayores (+50 en Silver Tech). También coordinó células Scrum en No Country (QualityTrack).",
          availability:
            "Reside en Córdoba, Argentina (UTC-3), con disponibilidad para roles remotos, proyectos freelance/contract o posiciones de mentoría y formación técnica. Habla español nativo e inglés B1 para lectura técnica y colaboración profesional.",
          fallback:
            "Carina es Frontend Engineer especializada en React, TypeScript e Inteligencia Artificial, con título de grado en Psicología (UNC), experiencia docente en tecnología y certificaciones oficiales de Oracle y Google en IA (2026). Probá con alguna de las preguntas sugeridas abajo para ver detalles específicos.",
        },
      },
    },
  },
  //==============================================================================
  en: {
    nav: {
      home: "Home",
      bio: "Bio",
      projects: "Selected Works",
      contact: "Contact",
    },
    hero: {
      title: "Carina Bosio",
      subtitle: "Psychologist & Creative Frontend Developer",
      scroll: "Scroll",
      altPortrait: "Carina Bosio Portrait",
    },
    bio: {
      tabDev: "Structure",
      tabPsych: "Meaning",
      dev: {
        title: "The Developer",
        subtitle: "The Structure",
        text: "Architecture sustains everything. I build on solid foundations using React and clean code practices. Performance and scalability drive my work, crafting the invisible mechanics behind seamless user experiences.",
        tags: ["React Ecosystem", "Architecture", "Clean Code", "Performance"],
      },
      psych: {
        title: "The Psychologist",
        subtitle: "The Purpose",
        text: "Code without purpose feels empty. My background in psychology helps me anticipate friction and design organic interactions. Beyond functional code, I shape the intentional emotion behind every movement.",
        tags: ["Empathy", "User Behavior", "UX Logic", "Emotional Design"],
      },
    },
    marquee: {
      row1: "CREATIVE DEVELOPMENT — PSYCHOLOGY — REACT — ",
      row2: "CLEAN CODE — INTERACTION DESIGN — GSAP — UI/UX — ",
    },
    projects: {
      sectionTitle: "Selected Works",
      viewLive: "Live Demo",
      viewCode: "Code",
      labTrigger: "LAB & EXP",
      labTriggerAria: "Open experiments and laboratory gallery",
      labTag: "Archive & Playground",
      labTitle: "Lab & Experiments",
      labSubtitle: "Technical explorations, micro-interactions and shaders",
      descriptions: {
        nuevamente:
          "B2B pedagogical authoring AI suite transforming dense technical docs into 5-stage interactive learning journeys, powered by strict RAG grounding and OCI persistence.",
        mentis:
          "AI clinical assistant featuring RAG architecture for context-aware knowledge retrieval and empathetic conversational flows.",
        wordScroll:
          "Creative frontend editorial experiment exploring international cultures, AI-generated insights via Google Gemini, and responsive GSAP scroll triggers integrated with serverless Neon PostgreSQL.",
        qualityTrack:
          "End-to-end quality assurance management suite developed under production-grade agile team collaboration.",
      },
    },
    contact: {
      titleLine1: "Let’s start",
      titleLine2: "a project",
      titleLine3: "together",
      cta: "Get in touch",
      based: "Based in Argentina",
      tagline: "Logic for machines, empathy for users",
      resume: "Resume",
      links: {
        email: "Email",
        linkedin: "LinkedIn",
        github: "GitHub",
        codepen: "CodePen",
        whatsapp: "WhatsApp",
        resume: "Resume",
      },
    },
    resumeDossier: {
      header: {
        eyebrow: "EXECUTIVE DOSSIER // 2026",
        role: "Frontend Engineer | React & TypeScript Specialist, UX/UI Strategist & AI-Driven Developer",
        downloadPdf: "Download PDF",
        close: "Close Dossier",
      },
      tabs: {
        dossier: "Curated View",
        ai: "Ask AI",
      },
      sections: {
        summaryTitle: "Hybrid Profile",
        stackTitle: "Architecture & Stack",
        educationTitle: "Education & Certifications",
        experienceTitle: "Work Experience",
      },
      summary:
        "Frontend Engineer specialized in the React and TypeScript ecosystem, integrating Generative AI (RAG, LLMs) and high-performance web animations. A Bachelor's degree in Psychology brings an analytical lens to human behavior, translating complex business logic into scalable, human-centered interfaces.",
      languages:
        "Spanish (Native) • English (B1 - Technical reading & collaboration)",
      stack: [
        {
          category: "Frontend & Creative Dev",
          items: [
            "React 18",
            "TypeScript",
            "JavaScript ES6+",
            "Redux Toolkit",
            "GSAP",
            "Lenis",
            "SCSS / CSS Modules",
          ],
        },
        {
          category: "AI & RAG Architecture",
          items: [
            "Prompt Engineering",
            "RAG & LangGraph",
            "Google Gemini API",
            "OCI GenAI",
            "AI-Driven Workflows",
          ],
        },
        {
          category: "Backend, UX & Agile",
          items: [
            "Node.js",
            "Express",
            "PostgreSQL / Neon",
            "Prisma",
            "Figma (Cognitive UX)",
            "Git / SCRUM",
          ],
        },
      ],
      education: [
        {
          year: "2026",
          title:
            "ONE AI for Tech & Hackathon ONE G10 – LATAM Finalist (120 hrs)",
          institution: "Oracle / Alura Latam & No Country",
        },
        {
          year: "2026",
          title: "OCI Certified AI Foundations Associate",
          institution: "Oracle Cloud Infrastructure",
        },
        {
          year: "2026",
          title: "Google AI Professional Certificate",
          institution: "Google",
        },
        {
          year: "2023",
          title: "Full Stack Web Development (700+ hrs)",
          institution: "Henry Bootcamp",
        },
        {
          year: "2023",
          title: "UX/UI Design (208 hrs) & Responsive Web Design (300 hrs)",
          institution: "Codo a Codo 4.0 & freeCodeCamp",
        },
        {
          year: "UNC",
          title: "Bachelor's Degree in Psychology",
          institution: "Universidad Nacional de Córdoba",
        },
      ],
      experience: [
        {
          role: "Full Stack & AI Integration Engineer",
          company: "Independent R&D — Córdoba, Argentina",
          period: "Jan 2026 – Present",
          highlights: [
            "Architected generative AI web suites with strict RAG grounding: NuevaMente (Hackathon ONE G10 – LATAM finalist project) and Mentis AI (contextual clinical assistant).",
            "Integrated Google Gemini, LangGraph pipelines, and persistence on Oracle Cloud Infrastructure (OCI) and serverless Neon PostgreSQL.",
            "Built interactive editorial experiences (World Scroll) featuring cinematic GSAP and Lenis scrollytelling and intent-based semantic search.",
          ],
        },
        {
          role: "Frontend Developer & Scrum Coordinator",
          company: "No Country (Simulation) — Remote",
          period: "Aug 2026 – Sep 2026",
          highlights: [
            "Built frontend architecture for QualityTrack, a digital traceability suite featuring adaptive shop-floor interfaces.",
            "Coordinated Scrum ceremonies, backlog grooming, and agile backend integrations.",
          ],
        },
        {
          role: "Frontend Developer, Project Leader & Tech Instructor",
          company: "Aptugo — Remote",
          period: "Jun 2023 – Dec 2025",
          highlights: [
            "Led frontend architecture for institutional and booking platforms (Mental Test Lab, CAIM, TipTravel).",
            "Consumed complex real-time REST APIs, refactoring legacy codebases for scalability and performance optimization.",
            "Designed reusable React component libraries, conducted code reviews, and mentored developers under Clean Code standards.",
            "Tech Instructor & Mentor in social impact programs (Globant Beta Hub, UNICEF 'Oportunidades Únicas' for ICT-mediated rural high schools in Salta, and Silver Tech 50+), teaching HTML, CSS, and web creation tools so students could build their first websites.",
          ],
        },
        {
          role: "Frontend & UX Engineer (Simulation)",
          company: "Santex / XAcademy & No Country",
          period: "Feb 2023 – Oct 2023",
          highlights: [
            "Delivered end-to-end frontend development for VolunTime (Figma to React) and e-commerce / e-sports platforms (Custom Sports with Mercado Pago & e/stadium).",
          ],
        },
      ],
      ai: {
        kicker: "// STRICT RAG GROUNDED COPILOT",
        subtitle:
          "Ask about my career path, technical stack, or hybrid Psychology + AI approach.",
        welcomeMessage:
          "Hi! I'm an assistant grounded in Carina Bosio's profile. Ask me about her React architecture experience, Oracle/Google AI certifications, or how she blends Psychology into frontend engineering.",
        youLabel: "You",
        placeholder: "Ask a question about Carina...",
        sendBtn: "Send",
        prompts: [
          "How does she blend Psychology & Frontend?",
          "AI, RAG & project experience",
          "Tech stack summary for a Tech Lead",
          "Availability & languages",
        ],
        knowledgeBase: {
          psychologyAndCode:
            "Carina holds a Bachelor's degree in Psychology (UNC) alongside her Frontend Engineering career. She applies cognitive principles and behavioral analysis to minimize UI friction, craft intuitive user journeys, lead agile teams, and facilitate technical learning.",
          aiAndRag:
            "In 2026, she earned both the Oracle Cloud (OCI) AI Foundations Associate certification and the Google AI Professional Certificate, and was a finalist at Hackathon ONE G10 – LATAM (Oracle / Alura / No Country). She built RAG and agentic workflows in NuevaMente (B2B suite with LangGraph & OCI), Mentis AI, and World Scroll (Google Gemini & Neon PostgreSQL).",
          techStack:
            "Her core stack centers on React 18, TypeScript, JavaScript (ES6+), Redux Toolkit, and 60fps creative motion with GSAP and Lenis. On the backend and integration side, she works with Node.js, Express, REST APIs, PostgreSQL / Neon, and Prisma.",
          experience:
            "She led frontend development for over 2.5 years at Aptugo (2023–2025), building scalable component systems and leading code reviews. She also taught HTML, CSS, and web development to youth (Globant Beta Hub), students in rural secondary schools in Salta that utilize ICTs (UNICEF), and 50+ learners (Silver Tech). Additionally, she coordinated Scrum teams at No Country (QualityTrack).",
          availability:
            "Based in Córdoba, Argentina (UTC-3), available for remote roles, contract/freelance collaborations, or tech instruction/mentorship. Native Spanish speaker with B1 English proficiency for technical documentation and team collaboration.",
          fallback:
            "Carina is a Frontend Engineer specializing in React, TypeScript, and Generative AI, holding a Psychology degree (UNC), tech teaching experience, and official 2026 AI certifications from Oracle and Google. Try one of the quick prompt pills below for deeper details.",
        },
      },
    },
  },
};
