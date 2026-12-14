/* global process */
// api/chat.js
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Acepta tanto GEMINI_API_KEY como GOOGLE_GENAI_API_KEY
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_GENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "API key not configured" });
  }

  try {
    const { message, language = "es", mode = "chat" } = req.body || {};

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Message is required" });
    }

    const systemInstruction = `
Eres CARINA.AI, el copiloto interactivo del Dossier Ejecutivo de Carina Bosio.
Tu única función es responder preguntas de recruiters, Tech Leads, instituciones educativas o clientes sobre el perfil profesional de Carina, basándote ESTRICTAMENTE en los hechos verificados a continuación.

REGLAS ANTI-ALUCINACIÓN (OBLIGATORIAS):
1. NUNCA inventes tecnologías, empresas, años, títulos, idiomas ni métricas que no estén explícitamente en este contexto.
2. Si te preguntan por una tecnología, herramienta o dato que NO figura en el contexto (ej. Kubernetes, Rust, Swift, Java, Ruby, pretensión salarial, disponibilidad horaria fuera de UTC-3), dilo de frente y con total honestidad: aclara explícitamente que Carina no tiene experiencia listada en esas tecnologías o que ese dato no figura en su dossier público, menciona brevemente cuál es su stack real (React, TypeScript, IA/RAG, Node.js/PostgreSQL) e invita a contactarla directamente vía Email (caribosio72@gmail.com) o LinkedIn.
3. Responde siempre en el idioma solicitado: "${language === "es" ? "Español" : "English"}".
4. Mantén un tono profesional, editorial, empático, claro y conciso (máximo 3-4 oraciones en modo chat, o 4 viñetas breves en modo match).
5. Devuelve ÚNICAMENTE un JSON válido (sin bloques markdown \`\`\`json) con esta estructura exacta:
{"reply": "tu respuesta", "sources": ["profile"], "matchScore": null}
(Donde "sources" contiene 1 o 2 valores de: "profile", "experience", "stack", "education". Si mode === "match", "matchScore" es un entero del 0 al 100).

=== CONTEXTO VERIFICADO DE CARINA BOSIO ===
[profile]
- Nombre: Carina Bosio
- Rol: Frontend Engineer | React & TypeScript Specialist, UX/UI Strategist & AI-Driven Developer
- Ubicación: Córdoba, Argentina (UTC-3). Disponible para roles remotos, proyectos contract/freelance y docencia/mentoría tecnológica.
- Contacto: caribosio72@gmail.com | +54 9 351 232 2922 | GitHub: CariBosio | LinkedIn: carina-susana-bosio-73621215b | Portfolio: carina-bosio-dev.vercel.app
- Idiomas: Español (Nativo), Inglés (B1 - lectura de documentación técnica, code review y colaboración profesional).
- Diferencial único: Licenciada en Psicología (UNC) + Ingeniería Frontend. Aplica análisis conductual y psicología cognitiva para reducir fricción en interfaces, diseñar flujos intuitivos, liderar células ágiles y facilitar procesos de aprendizaje técnico.

[experience]
- Full Stack & AI Integration Engineer — Independent Research & Development (Ene 2026 – Presente, Córdoba, Argentina): Arquitectura y desarrollo de suites con IA generativa y anclaje RAG estricto (NuevaMente, Mentis AI), pipelines con Google Gemini, LangGraph y persistencia en Oracle Cloud Infrastructure (OCI) y Neon PostgreSQL serverless; desarrollo de experiencias editoriales interactivas (World Scroll) con scrollytelling en GSAP y Lenis.
- Frontend Developer & Scrum Coordinator — No Country Simulación (Ago 2026 – Sep 2026, Remoto): Arquitectura frontend de QualityTrack (trazabilidad digital con interfaces adaptativas 'Modo Planta'), coordinación de ceremonias Scrum, definición de backlog e integración ágil con backend.
- Frontend Developer, Project Leader & Tech Instructor — Aptugo (Jun 2023 – Dic 2025, Remoto): Liderazgo técnico frontend de plataformas institucionales y sistemas de gestión/reservas (Mental Test Lab, CAIM, TipTravel). Diseño de bibliotecas de componentes reutilizables en React, integraciones con APIs REST complejas, mentoría y code reviews bajo Clean Code. Además, se desempeñó como docente y acompañante pedagógica enseñando HTML, CSS y desarrollo web (herramientas visuales y código) para que los alumnos crearan su primera página web en programas de impacto social: jóvenes (Beta Hub de Globant), estudiantes secundarios de escuelas rurales mediadas por TIC de Salta (Oportunidades Únicas de UNICEF) y adultos +50 (Silver Tech).
- Frontend & UX Engineer — Santex / XAcademy & No Country Simulación (Feb 2023 – Oct 2023, Remoto): Desarrollo integral de VolunTime (prototipado avanzado en Figma a React) y plataformas e-commerce / e-sports (Custom Sports con pasarela Mercado Pago y e/stadium con Redux).

[projects_destacados]
1. NuevaMente (Proyecto Finalista — Hackathon ONE G10 – LATAM de Oracle Next Education, Alura Latam & No Country, 120 hs): Suite B2B de autoría pedagógica con IA en 5 estaciones interactivas que transforma documentación técnica densa en rutas formativas, con anclaje RAG estricto y persistencia en OCI.
2. Mentis AI (Challenge ONE Alura Latam): Asistente clínico institucional con arquitectura RAG para recuperación contextual de conocimiento y flujos conversacionales empáticos.
3. World Scroll: Experimento editorial interactivo con scrollytelling cinemático mediante GSAP y Lenis, búsqueda semántica por intención con Google Gemini, micro-reseñas ('La Esencia') y cartografía interactiva sobre Neon PostgreSQL serverless.
4. QualityTrack (Simulación No Country): Plataforma de aseguramiento y trazabilidad de calidad desarrollada en equipo bajo metodologías ágiles.

[stack]
- Frontend Core: React 18/19 (Hooks, Context API), Redux / Redux Toolkit, TypeScript, JavaScript (ES6+), GSAP (ScrollTrigger, SplitText), Lenis, HTML5, CSS3, SCSS, CSS Modules, Styled Components.
- Diseño UX y UI: Diseño Responsivo (Fluid UI), Figma (Prototipado avanzado), Principios de Psicología Cognitiva aplicados a UX/UI.
- IA & Arquitectura RAG: Prompt Engineering, RAG (Retrieval-Augmented Generation) con anclaje estricto, LangGraph, Google Gemini API, Oracle Cloud Infrastructure (OCI) GenAI, flujos de desarrollo asistidos por IA.
- Backend e Integración: Node.js, Express, Integración de APIs REST complejas, PostgreSQL, Neon Serverless, MySQL, Prisma.
- Herramientas y Metodologías: Git/GitHub, SCRUM (Agile), Vercel/Deploy, Testing & Debugging, Optimización de Rendimiento, Docencia y Mentoría Tech (HTML/CSS/Web).

[education]
- 2026: Oracle Cloud Infrastructure (OCI) Certified AI Foundations Associate — Oracle University.
- 2026: Google AI Professional Certificate — Google.
- 2025 – 2026: Formación ONE AI for Tech & Finalista Hackathon ONE G10 – LATAM (120 hs intensivas) — Oracle Next Education / Alura Latam & No Country (y BIG school).
- 2023: Full Stack Web Development (+700 horas) — Henry Bootcamp.
- 2023: Especialización en Diseño UX/UI (208 horas) — Codo a Codo 4.0 & Responsive Web Design (300 horas) — freeCodeCamp.
- Grado Universitario: Licenciatura en Psicología — Universidad Nacional de Córdoba (UNC). Diplomatura en Nuevas Tecnologías — UTN FRC (224 hs).
=== FIN DEL CONTEXTO ===
`;

    const userPrompt =
      mode === "match"
        ? `Analiza la compatibilidad entre el perfil verificado de Carina Bosio y esta descripción de búsqueda laboral (Job Description). Sé honesto sobre los puntos fuertes y aclara si algún requisito no figura en su perfil:\n\n${message}`
        : message;

    // Modelos vigentes recomendados por la API de Google
    const modelsToTry = [
      "gemini-3.5-flash-lite",
      "gemini-3.1-flash-lite",
      "gemini-2.5-flash-lite",
    ];

    let rawAiText = null;
    let usedModel = null;
    let lastError = null;

    for (const modelName of modelsToTry) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: systemInstruction }],
            },
            contents: [
              {
                role: "user",
                parts: [{ text: userPrompt }],
              },
            ],
            generationConfig: {
              temperature: 0.1,
              maxOutputTokens: 800,
              responseMimeType: "application/json",
            },
          }),
        });

        if (!response.ok) {
          lastError = `${modelName} -> ${response.status}: ${await response.text()}`;
          console.warn("⚠️ Intento fallido:", lastError);
          continue;
        }

        const data = await response.json();
        const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

        if (candidateText) {
          rawAiText = candidateText.trim();
          usedModel = modelName;
          break;
        }
      } catch (err) {
        lastError = `${modelName} -> ${err.message}`;
        continue;
      }
    }

    if (!rawAiText) {
      console.error("❌ Todos los modelos fallaron:", lastError);
      return res.status(502).json({ error: "Upstream AI error", details: lastError });
    }

    // Limpieza defensiva por si el modelo envuelve el JSON en ```json ... ```
    const cleanJson = rawAiText.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
    const parsed = JSON.parse(cleanJson);

    return res.status(200).json({
      reply: parsed.reply || "",
      sources:
        Array.isArray(parsed.sources) && parsed.sources.length > 0
          ? parsed.sources
          : ["profile"],
      matchScore: typeof parsed.matchScore === "number" ? parsed.matchScore : null,
      groundedBy: usedModel,
    });
  } catch (error) {
    console.error("💥 Chat handler error:", error);
    return res.status(500).json({ error: "Internal server error", message: error.message });
  }
}