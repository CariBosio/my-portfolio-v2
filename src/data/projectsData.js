// src/data/projectsData.js
export const projectsData = [
  {
    id: 1,
    number: "01",
    tagKey: "aiEducation",
    title: "Nueva",
    highlight: "Mente",
    description:
      "Suite B2B de autoría pedagógica con IA que transforma documentación técnica densa en rutas formativas de 5 estaciones interactivas, con anclaje RAG estricto y persistencia en OCI.",
    liveUrl: "https://novamind.techgk.cl/",
    githubUrl:
      "https://github.com/No-Country-simulation/G10-LATAM-equipo10NovaMind",
    image: "/images/NuevaMente.png",
    color: "#c084fc", // Violeta característico de NuevaMente
    bgColor: "#17121d", // Tinte violeta profundo / Deep Void
    borderColor: "rgba(192, 132, 252, 0.28)",
    rotation: 0,
    endRotation: -6,
    tags: [
      "React",
      "TypeScript",
      "GSAP & Motion",
      "Modular CSS",
      "RAG & LangGraph",
      "OCI Always Free",
      "Cognitive UX",
    ],
  },
  {
    id: 2,
    number: "02",
    tagKey: "ragAssistant",
    title: "Mentis",
    highlight: "AI",
    description:
      "Asistente clínico institucional con arquitectura RAG para recuperación contextual de información y flujos conversacionales empáticos.",
    // description:
    //   "AI clinical assistant featuring RAG architecture for context-aware knowledge retrieval and empathetic conversational flows.",
    liveUrl: "https://mentis-rag-agent.vercel.app/",
    githubUrl: "https://github.com/CariBosio/mentis-rag-agent",
    image: "/images/Mentis.png",
    color: "#77d16e", // Tono exacto de Mentis
    bgColor: "#111a12", // Fondo oscuro con sutil tinte verde
    borderColor: "rgba(119, 209, 110, 0.28)",
    rotation: 5,
    endRotation: 2,
    tags: [
      "React",
      "TypeScript",
      "Fullstack",
      "RAG Architecture",
      "n8n",
      "PostgreSQL",
      "Vercel",
      "ONE Alura Latam",
    ],
  },
  {
    id: 3,
    number: "03",
    tagKey: "editorialScroll",
    title: "World",
    highlight: "Scroll",
    description:
      "Experimento editorial interactivo con scrollytelling cinemático mediante GSAP y Lenis. Integra búsqueda semántica por intención con Google Gemini, micro-reseñas generadas dinámicamente ('La Esencia') y cartografía interactiva montada sobre una arquitectura serverless con Neon PostgreSQL.",
    // description:
    // "Creative frontend editorial experiment exploring international cultures, AI-generated insights via Google Gemini, and responsive GSAP scroll triggers integrated with serverless Neon PostgreSQL."
    liveUrl: "https://word-animation-scroll.vercel.app/",
    githubUrl: "https://github.com/CariBosio/word-animation-scroll",
    image: "/images/Countries.png",
    color: "#4d8df7", // Azul editorial legible (base #0442a1 con luminosidad de contraste)
    bgColor: "#0d1424", // Azul noche profundo
    borderColor: "rgba(77, 141, 247, 0.3)",
    rotation: -4,
    endRotation: -4,
    tags: [
      "Creative Frontend",
      "GSAP ScrollTrigger",
      "Editorial UI",
      "Google Gemini API",
      "PostgreSQL (Neon)",
      "Leaflet Maps",
      "Lenis Scroll",
    ],
  },
 {
    id: 4,
    number: "04",
    tagKey: "qualityTracking",
    title: "Quality",
    highlight: "Track",
    liveUrl: "https://s08-26-equipo-36.vercel.app/",
    githubUrl: "https://github.com/No-Country-simulation/S08-26-equipo-36",
    image: "/images/QualityTrack.png",
    color: "#fd9f12", // Ámbar/Naranja institucional de QualityTrack
    bgColor: "#1f160a", // Tinte carbón cálido
    borderColor: "rgba(253, 159, 18, 0.3)",
    rotation: 3,
    endRotation: 0,
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "QA Traceability",
      "Adaptive UI",
      "Scrum Coordination",
      "Agile Team",
      "No Country",
    ],
  },
];

// =======================================================================================

export const labExperiments = [
  {
    id: "lab-1",
    title: "EFUL - C. 2015 - Mundialito",
    tech: "React / Vite / CSS Modules / Supabase / Font Awesome / Vercel",
    year: "2026",
    link: "https://eful-2015.vercel.app/",
    github: "https://github.com/CariBosio/eful-2015",
  },
  {
    id: "lab-2",
    title: "DevCSS - Toolkit",
    tech: "React / Vite / CSS Moderno / Culori / GSAP / Lenis",
    year: "2026",
    link: "https://dev-css-toolkit.vercel.app/",
    github: "https://github.com/CariBosio/dev-css-toolkit",
  },
  {
    id: "lab-3",
    title: "Choco – HR AI Agent",
    tech: "React / Vite / n8n / Cohere / PostgreSQL / GSAP / Vercel",
    year: "2026",
    link: "https://core-ai-chat.vercel.app/",
    github: "https://github.com/CariBosio/core-ai-chat",
  },
{
    id: "lab-4",
    title: "Porsche Archive – Kinetic Mask Showcase",
    tech: "React / Vite / SVG Masking / GSAP / CSS Modules / Vercel",
    year: "2026",
    link: "https://porsche-showcase.vercel.app/",
    github: "https://github.com/CariBosio/porsche-showcase",
  },
{
    id: "lab-5",
    title: "Abyssal Depth — Layered Typography Hero",
    tech: "React / Vite / JavaScript / CSS Moderno / GSAP / Lenis / Vercel",
    year: "2026",
    link: "https://hero-depth.vercel.app/",
    github: "https://github.com/CariBosio/hero-depth",
  },
  {
    id: "lab-6",
    title: "Noronha Horizon — Wave Curtain & Knockout Hero",
    tech: "React / Vite / JavaScript / CSS Moderno / SVG Mask / GSAP / Lenis / Vercel",
    year: "2026",
    link: "https://hero-other.vercel.app/",
    github: "https://github.com/CariBosio/hero-other",
  },
  {
    id: "lab-7",
    title: "Bahia Editorial — Split Mask Knockout Hero",
    tech: "React / Vite / JavaScript / CSS Moderno / Mask Composite / GSAP / Vercel",
    year: "2026",
    link: "https://slide-sapiens.vercel.app/",
    github: "https://github.com/CariBosio/slide-sapiens",
  },
  {
    id: "lab-8",
    title: "Screen Capture",
    tech: "Next.js / MediaStream API / SCSS Modules / MUI",
    year: "2025",
    link: "https://screen-capture-next.vercel.app/",
    github: "https://github.com/CariBosio/screen-capture-next",
  },
  {
    id: "lab-9",
    title: "Circular Image Slider",
    tech: "JavaScript / GSAP / Vite / CSS3 / HTML5 / Vercel",
    year: "2025",
    link: "https://circular-image-slider.vercel.app/",
    github: "https://github.com/CariBosio/Circular_Image_Slider",
  },
  {
    id: "lab-10",
    title: "Christmas Scroll Powered Stroke",
    tech: "JavaScript / GSAP / Lenis / Vite / SVG / CSS3 / HTML5 / Vercel",
    year: "2025",
    link: "https://christmas-scroll-powered-stroke.vercel.app/",
    github: "https://github.com/CariBosio/Christmas-Scroll-powered-stroke",
  },
  {
    id: "lab-11",
    title: "Fractal Glass Parallax Effect",
    tech: "JavaScript / Three.js / GLSL Shaders / Vite / CSS3 / HTML5 / Vercel",
    year: "2025",
    link: "https://fractal-glass-parallax-effect.vercel.app/",
    github: "https://github.com/CariBosio/Fractal_Glass_Parallax_Effect",
  },
  {
    id: "lab-12",
    title: "Carousel Background Expand",
    tech: "HTML / CSS",
    year: "2025",
    link: "",
    github: "https://github.com/CariBosio/Carousel-background-expand",
  },
];
