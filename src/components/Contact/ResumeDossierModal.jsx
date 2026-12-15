// src/components/Contact/ResumeDossierModal.jsx
import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
} from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { useLanguage } from "../../context/useLanguage";
import "./ResumeDossierModal.scss";

const ResumeDossierModal = ({
  isOpen,
  onClose,
  // pdfUrl = "/CARINA BOSIO - CV - 2026.pdf",
}) => {
  const { t, language } = useLanguage();
  const dossier = t.resumeDossier;

  const sheetRef = useRef(null);
  const scrollBodyRef = useRef(null);
  const navListRef = useRef(null);
  const navBtnRefs = useRef({});
  const chatEndRef = useRef(null);
  const msgIdCounterRef = useRef(0);
  const tlModalRef = useRef(null);

  const [isRendered, setIsRendered] = useState(isOpen);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [aiMode, setAiMode] = useState("chat"); // "chat" | "match"
  const [activeSection, setActiveSection] = useState("profile");
  const [highlightedSection, setHighlightedSection] = useState(null);
  const [messages, setMessages] = useState(() => [
    {
      id: "welcome",
      sender: "ai",
      text: dossier.ai.welcomeMessage,
      sources: ["profile"],
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // 1. Montaje sincronizado + reset al inicio del Dossier al abrir
  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      setActiveSection("profile");
      setHighlightedSection(null);

      requestAnimationFrame(() => {
        if (scrollBodyRef.current) {
          scrollBodyRef.current.scrollTop = 0;
        }
        if (navListRef.current) {
          navListRef.current.scrollLeft = 0;
        }
      });
    }
  }, [isOpen]);

  // 2. Coreografía cinematográfica de apertura y cierre
  useLayoutEffect(() => {
    if (!isRendered || !sheetRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true,
        onReverseComplete: () => {
          setIsRendered(false);
          setIsAiDrawerOpen(false);
        },
      });

      tl.fromTo(
        sheetRef.current,
        {
          clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
          autoAlpha: 1,
        },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          duration: 1.25,
          ease: "power3.inOut",
        },
      )
        .fromTo(
          ".ed-content-container",
          { y: 60, scale: 0.985 },
          {
            y: 0,
            scale: 1,
            duration: 1.25,
            ease: "power3.out",
          },
          "<",
        )
        .fromTo(
          ".ed-topbar, .ed-side-index li",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.05,
            ease: "power3.out",
          },
          "-=0.65",
        )
        .fromTo(
          ".ed-reveal",
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.6",
        );

      tlModalRef.current = tl;
      tl.timeScale(1).play();
    }, sheetRef);

    return () => ctx.revert();
  }, [isRendered]);

  // 3. Reversa orgánica cuando isOpen pasa a false
  useEffect(() => {
    if (!isOpen && tlModalRef.current && isRendered) {
      tlModalRef.current.timeScale(1.0).reverse();
    }
  }, [isOpen, isRendered]);

  const handleClose = useCallback(() => {
    if (tlModalRef.current) {
      tlModalRef.current.timeScale(1.0).reverse();
    }
    onClose();
  }, [onClose]);

  // 4. Tecla Escape respetando la animación de salida
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (isAiDrawerOpen) {
          setIsAiDrawerOpen(false);
        } else {
          handleClose();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isAiDrawerOpen, handleClose]);

  // 5. Scroll al final del chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // 6. Auto-centra con una curva sedosa (GSAP) la píldora activa en el carrusel horizontal
  useEffect(() => {
    const list = navListRef.current;
    const activeBtn = navBtnRefs.current[activeSection];
    if (!list || !activeBtn) return;

    const maxScroll = list.scrollWidth - list.clientWidth;
    if (maxScroll <= 0) return;

    const listRect = list.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();

    const deltaToCenter =
      btnRect.left - listRect.left - (listRect.width / 2 - btnRect.width / 2);

    const targetScrollLeft = Math.min(
      maxScroll,
      Math.max(0, list.scrollLeft + deltaToCenter),
    );

    gsap.to(list, {
      scrollLeft: targetScrollLeft,
      duration: 0.75,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, [activeSection]);

  if (!isRendered) return null;

  // Scroll-Spy sincronizado con coordenadas reales respecto al contenedor scrolleable
  const handleBodyScroll = () => {
    const container = scrollBodyRef.current;
    if (!container) return;

    const { scrollTop, clientHeight, scrollHeight } = container;

    if (scrollTop + clientHeight >= scrollHeight - 24) {
      setActiveSection("education");
      return;
    }

    const sections = ["profile", "experience", "stack", "education"];
    const containerTop = container.getBoundingClientRect().top;
    const triggerOffset = 150;

    for (let i = sections.length - 1; i >= 0; i--) {
      const el = container.querySelector(`#ed-sec-${sections[i]}`);
      if (el) {
        const relativeTop = el.getBoundingClientRect().top - containerTop;
        if (relativeTop <= triggerOffset) {
          setActiveSection(sections[i]);
          break;
        }
      }
    }
  };

  // Spotlight hover en cards
  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  // Navegación suave y destello visual al hacer clic en índice o cita verificada
  const scrollToEditorialSection = (sectionId, withFlash = false) => {
    setActiveSection(sectionId);
    const container = scrollBodyRef.current;
    const target = container?.querySelector(`#ed-sec-${sectionId}`);
    if (target && container) {
      const containerTop = container.getBoundingClientRect().top;
      const targetTop = target.getBoundingClientRect().top;
      const destination = container.scrollTop + (targetTop - containerTop) - 24;

      container.scrollTo({
        top: Math.max(0, destination),
        behavior: "smooth",
      });

      if (withFlash) {
        setHighlightedSection(sectionId);
        setTimeout(() => setHighlightedSection(null), 1400);
      }
    }
  };

  // Motor local determinístico (0ms para pills y fallback resiliente)
  const generateLocalReply = (queryText, isMatchMode = false) => {
    const q = queryText.toLowerCase();
    const kb = dossier.ai.knowledgeBase;

    if (isMatchMode) {
      const matchedSkills = [];
      if (q.includes("react")) matchedSkills.push("React 18/19");
      if (q.includes("typescript") || q.includes("ts")) {
        matchedSkills.push("TypeScript");
      }
      if (
        q.includes("ia") ||
        q.includes("ai") ||
        q.includes("llm") ||
        q.includes("rag") ||
        q.includes("langgraph") ||
        q.includes("gemini") ||
        q.includes("oci")
      ) {
        matchedSkills.push(
          "RAG, LangGraph & Gemini AI (Certificada Oracle & Google 2026)",
        );
      }
      if (q.includes("ux") || q.includes("ui") || q.includes("figma")) {
        matchedSkills.push("Cognitive UX & Figma");
      }
      if (
        q.includes("gsap") ||
        q.includes("lenis") ||
        q.includes("anim") ||
        q.includes("creative")
      ) {
        matchedSkills.push("Creative Motion (GSAP / Lenis)");
      }
      if (
        q.includes("node") ||
        q.includes("api") ||
        q.includes("full") ||
        q.includes("postgres") ||
        q.includes("neon")
      ) {
        matchedSkills.push("Node.js / REST APIs / PostgreSQL & Neon");
      }
      if (
        q.includes("docen") ||
        q.includes("enseñ") ||
        q.includes("mentor") ||
        q.includes("teach") ||
        q.includes("instructor") ||
        q.includes("educa")
      ) {
        matchedSkills.push(
          "Docencia & Mentoría Tech (Globant Beta Hub, UNICEF, Silver Tech +50)",
        );
      }

      const score = Math.min(96, Math.max(74, 72 + matchedSkills.length * 6));
      const skillsText =
        matchedSkills.length > 0
          ? matchedSkills.join(", ")
          : "React, TypeScript, integración de IA (RAG / LangGraph) y liderazgo frontend";

      return {
        reply:
          language === "es"
            ? `Afinidad detectada con el perfil de Carina: se alinea directamente en ${skillsText}. Su experiencia liderando arquitectura frontend y docencia en Aptugo (+2.5 años), su reconocimiento como finalista en el Hackathon ONE G10 – LATAM y su formación en Psicología aportan autonomía técnica y foco en experiencia de usuario.`
            : `Detected alignment with Carina's profile: strong match in ${skillsText}. Her 2.5+ years leading frontend architecture and teaching at Aptugo, Hackathon ONE G10 – LATAM finalist recognition, and Psychology degree bring technical ownership and user-centric execution.`,
        sources: ["experience", "stack"],
        matchScore: score,
      };
    }

    if (
      q.includes("psicolog") ||
      q.includes("psycholog") ||
      q.includes("ux") ||
      q.includes("diferencial") ||
      q.includes("combine")
    ) {
      return { reply: kb.psychologyAndCode, sources: ["profile", "education"] };
    }
    if (
      q.includes("ia") ||
      q.includes("ai") ||
      q.includes("rag") ||
      q.includes("langgraph") ||
      q.includes("mentis") ||
      q.includes("nuevamente") ||
      q.includes("world") ||
      q.includes("hackathon") ||
      q.includes("finalist") ||
      q.includes("certific") ||
      q.includes("oracle") ||
      q.includes("oci") ||
      q.includes("google")
    ) {
      return { reply: kb.aiAndRag, sources: ["experience", "education"] };
    }
    if (
      q.includes("stack") ||
      q.includes("react") ||
      q.includes("tecnolog") ||
      q.includes("tech") ||
      q.includes("frontend") ||
      q.includes("gsap") ||
      q.includes("lenis") ||
      q.includes("neon")
    ) {
      return { reply: kb.techStack, sources: ["stack"] };
    }
    if (
      q.includes("experien") ||
      q.includes("aptugo") ||
      q.includes("nocountry") ||
      q.includes("no country") ||
      q.includes("quality") ||
      q.includes("lider") ||
      q.includes("lead") ||
      q.includes("trabajo") ||
      q.includes("clase") ||
      q.includes("docen") ||
      q.includes("enseñ") ||
      q.includes("teach") ||
      q.includes("instructor") ||
      q.includes("unicef") ||
      q.includes("globant") ||
      q.includes("silver")
    ) {
      return { reply: kb.experience, sources: ["experience"] };
    }
    if (
      q.includes("disponib") ||
      q.includes("remoto") ||
      q.includes("remote") ||
      q.includes("contact") ||
      q.includes("ingles") ||
      q.includes("english") ||
      q.includes("ubicacion") ||
      q.includes("location")
    ) {
      return { reply: kb.availability, sources: ["profile"] };
    }

    return { reply: kb.fallback, sources: ["profile", "stack"] };
  };

  const handleSendMessage = async (textToSend, isPresetPill = false) => {
    const cleanText = (textToSend || inputValue).trim();
    if (!cleanText || isTyping) return;

    const currentMode = isPresetPill ? "chat" : aiMode;

    msgIdCounterRef.current += 1;
    const userMsg = {
      id: `user-${msgIdCounterRef.current}`,
      sender: "user",
      text:
        currentMode === "match"
          ? `${language === "es" ? "[Evaluación de Puesto]" : "[Job Fit Check]"} ${cleanText.slice(0, 140)}${cleanText.length > 140 ? "..." : ""}`
          : cleanText,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    if (isPresetPill) {
      setTimeout(() => {
        const localRes = generateLocalReply(cleanText, false);
        msgIdCounterRef.current += 1;
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${msgIdCounterRef.current}`,
            sender: "ai",
            text: localRes.reply,
            sources: localRes.sources,
          },
        ]);
        setIsTyping(false);
      }, 360);
      return;
    }

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: cleanText,
          language,
          mode: currentMode,
        }),
      });

      if (!response.ok) throw new Error("API unavailable");

      const data = await response.json();
      if (!data.reply) throw new Error("Empty reply");

      msgIdCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${msgIdCounterRef.current}`,
          sender: "ai",
          text: data.reply,
          sources: data.sources || ["profile"],
          matchScore: data.matchScore,
          isGemini: true,
        },
      ]);
    } catch {
      const fallbackRes = generateLocalReply(
        cleanText,
        currentMode === "match",
      );
      msgIdCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${msgIdCounterRef.current}`,
          sender: "ai",
          text: fallbackRes.reply,
          sources: fallbackRes.sources,
          matchScore: fallbackRes.matchScore,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(inputValue, false);
  };

  const navItems = [
    { id: "profile", num: "01", label: dossier.sections.summaryTitle },
    { id: "experience", num: "02", label: dossier.sections.experienceTitle },
    { id: "stack", num: "03", label: dossier.sections.stackTitle },
    { id: "education", num: "04", label: dossier.sections.educationTitle },
  ];

  const sourceLabels = {
    profile: `01 // ${dossier.sections.summaryTitle}`,
    experience: `02 // ${dossier.sections.experienceTitle}`,
    stack: `03 // ${dossier.sections.stackTitle}`,
    education: `04 // ${dossier.sections.educationTitle}`,
  };

  const aiTriggerLabel = isAiDrawerOpen
    ? language === "es"
      ? "CARINA.AI • ACTIVO"
      : "CARINA.AI • ACTIVE"
    : language === "es"
      ? "PREGUNTAR A CARINA.AI"
      : "ASK CARINA.AI";

  const statusLabel =
    language === "es"
      ? "Disponible Remoto / Contract"
      : "Open to Remote / Contract";

  return createPortal(
    <aside
      className={`editorial-dossier-sheet ${isAiDrawerOpen ? "drawer-open" : ""}`}
      ref={sheetRef}
      role="dialog"
      aria-modal="true"
      aria-label="Carina Bosio Dossier"
      data-lenis-prevent
    >
      <div className="dossier-ambient-glow" aria-hidden="true" />

      {/* BARRA SUPERIOR MINIMALISTA */}
      <header className="ed-topbar">
        <div className="ed-topbar-left">
          <span className="ed-eyebrow">{dossier.header.eyebrow}</span>
        </div>

        <div className="ed-topbar-actions">
          <button
            type="button"
            className={`ed-ai-trigger ${isAiDrawerOpen ? "active" : ""}`}
            onClick={() => setIsAiDrawerOpen((prev) => !prev)}
          >
            <span className="ai-pulse-dot" />
            <span>{aiTriggerLabel}</span>
          </button>

          <a
            href={
              language === "en"
                ? "/CARINA BOSIO - CV - 2026 - EN.pdf"
                : "/CARINA BOSIO - CV - 2026 - ES.pdf"
            }
            download={
              language === "en"
                ? "CARINA BOSIO - CV - 2026 - EN.pdf"
                : "CARINA BOSIO - CV - 2026 - ES.pdf"
            }
            className="ed-download-btn"
            aria-label={dossier.header.downloadPdf}
          >
            <span className="download-label">{dossier.header.downloadPdf}</span>
            <span className="arrow">↓</span>
          </a>

          <button
            type="button"
            className="ed-close-btn"
            onClick={handleClose}
            aria-label={dossier.header.close}
          >
            <span className="close-label">ESC</span>
            <span className="close-icon">✕</span>
          </button>
        </div>
      </header>

      {/* CONTENEDOR PRINCIPAL */}
      <div className="ed-workspace">
        {/* ÍNDICE DE NAVEGACIÓN (Lateral en desktop / Carrusel centrado en móvil) */}
        <nav className="ed-side-index" aria-label="Dossier index">
          <ul ref={navListRef}>
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  ref={(el) => {
                    navBtnRefs.current[item.id] = el;
                  }}
                  className={activeSection === item.id ? "active" : ""}
                  onClick={() => scrollToEditorialSection(item.id)}
                >
                  <span className="idx-num">{item.num}</span>
                  <span className="idx-label">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* ÁREA DE LECTURA EDITORIAL */}
        <div
          className="ed-scroll-area"
          ref={scrollBodyRef}
          onScroll={handleBodyScroll}
        >
          <div className="ed-content-container">
            {/* CABECERA MONUMENTAL */}
            <section
              id="ed-sec-profile"
              className={`ed-hero-header ed-reveal ${highlightedSection === "profile" ? "section-flash" : ""}`}
            >
              <h1 className="ed-monumental-name">
                Carina <span>Bosio</span>
              </h1>
              <p className="ed-monumental-role">{dossier.header.role}</p>

              <div className="ed-manifesto-grid">
                <p className="ed-summary-lead">{dossier.summary}</p>
                <div className="ed-meta-column">
                  <div className="meta-row">
                    <span className="meta-key">BASE</span>
                    <span className="meta-val">Córdoba, Argentina (UTC-3)</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-key">
                      {language === "es" ? "IDIOMAS" : "LANGUAGES"}
                    </span>
                    <span className="meta-val">{dossier.languages}</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-key">STATUS</span>
                    <span className="meta-val status-live">
                      <i /> {statusLabel}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* 02 // EXPERIENCIA CON SPOTLIGHT CARDS */}
            <section
              id="ed-sec-experience"
              className={`ed-section ed-reveal ${highlightedSection === "experience" ? "section-flash" : ""}`}
            >
              <div className="ed-section-heading">
                <span className="sec-num">02 //</span>
                <h2>{dossier.sections.experienceTitle}</h2>
              </div>

              <div className="spotlight-cards-grid">
                {dossier.experience.map((exp, idx) => (
                  <article
                    key={idx}
                    className="spotlight-card"
                    onMouseMove={handleCardMouseMove}
                  >
                    <div className="spotlight-border" aria-hidden="true" />
                    <div className="card-inner">
                      <div className="card-head">
                        <div>
                          <span className="card-company">{exp.company}</span>
                          <h3 className="card-role">{exp.role}</h3>
                        </div>
                        <span className="card-period">{exp.period}</span>
                      </div>
                      <ul className="card-bullets">
                        {exp.highlights.map((item, hIdx) => (
                          <li key={hIdx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* 03 // STACK & ARQUITECTURA */}
            <section
              id="ed-sec-stack"
              className={`ed-section ed-reveal ${highlightedSection === "stack" ? "section-flash" : ""}`}
            >
              <div className="ed-section-heading">
                <span className="sec-num">03 //</span>
                <h2>{dossier.sections.stackTitle}</h2>
              </div>

              <div className="ed-stack-columns">
                {dossier.stack.map((group, idx) => (
                  <div className="stack-pillar" key={idx}>
                    <h3>{group.category}</h3>
                    <div className="pillar-chips">
                      {group.items.map((skill, sIdx) => (
                        <span key={sIdx} className="ed-chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 04 // FORMACIÓN & CERTIFICACIONES */}
            <section
              id="ed-sec-education"
              className={`ed-section ed-reveal ${highlightedSection === "education" ? "section-flash" : ""}`}
            >
              <div className="ed-section-heading">
                <span className="sec-num">04 //</span>
                <h2>{dossier.sections.educationTitle}</h2>
              </div>

              <div className="ed-credentials-list">
                {dossier.education.map((edu, idx) => (
                  <div className="credential-row" key={idx}>
                    <span className="cred-year">{edu.year}</span>
                    <span className="cred-title">{edu.title}</span>
                    <span className="cred-inst">{edu.institution}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* DRAWER DESLIZABLE DE IA (SPLIT-SCREEN) */}
        <div
          className={`ed-ai-drawer ${isAiDrawerOpen ? "open" : ""}`}
          aria-hidden={!isAiDrawerOpen}
        >
          <div className="drawer-header">
            <div>
              <span className="drawer-tag">{dossier.ai.kicker}</span>
              <h3>CARINA.AI</h3>
            </div>
            <button
              type="button"
              className="drawer-close"
              onClick={() => setIsAiDrawerOpen(false)}
              aria-label="Cerrar asistente IA"
            >
              ✕
            </button>
          </div>

          {/* Selector de modo: Consulta libre vs Evaluar Fit */}
          <div className="drawer-mode-bar">
            <button
              type="button"
              className={aiMode === "chat" ? "active" : ""}
              onClick={() => setAiMode("chat")}
            >
              {language === "es" ? "Consulta RAG" : "Ask Profile"}
            </button>
            <button
              type="button"
              className={aiMode === "match" ? "active" : ""}
              onClick={() => setAiMode("match")}
            >
              {language === "es" ? "Evaluar Fit (JD)" : "Job Fit Analyzer"}
            </button>
          </div>

          <div className="drawer-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`drawer-msg ${msg.sender}`}>
                <span className="msg-author">
                  {msg.sender === "ai"
                    ? msg.isGemini
                      ? "CARINA.AI • GEMINI"
                      : "CARINA.AI • VERIFIED"
                    : dossier.ai.youLabel}
                </span>

                {typeof msg.matchScore === "number" && (
                  <div className="match-score-bar">
                    <div className="score-header">
                      <span>
                        {language === "es"
                          ? "AFINIDAD ESTIMADA"
                          : "ESTIMATED FIT"}
                      </span>
                      <strong>{msg.matchScore}%</strong>
                    </div>
                    <div className="score-track">
                      <div
                        className="score-fill"
                        style={{ width: `${msg.matchScore}%` }}
                      />
                    </div>
                  </div>
                )}

                <p>{msg.text}</p>

                {/* Citas interactivas que navegan al Dossier */}
                {msg.sender === "ai" && Array.isArray(msg.sources) && (
                  <div className="verified-sources">
                    {msg.sources.map((srcKey) =>
                      sourceLabels[srcKey] ? (
                        <button
                          key={srcKey}
                          type="button"
                          className="source-jump-chip"
                          onClick={() => scrollToEditorialSection(srcKey, true)}
                          title={
                            language === "es"
                              ? "Ver sección en el Dossier"
                              : "Jump to section in Dossier"
                          }
                        >
                          <span>↗ {sourceLabels[srcKey]}</span>
                        </button>
                      ) : null,
                    )}
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="drawer-msg ai">
                <span className="msg-author">CARINA.AI</span>
                <div className="typing-wave">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {aiMode === "chat" && (
            <div className="drawer-prompts">
              {dossier.ai.prompts.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="drawer-pill"
                  onClick={() => handleSendMessage(prompt, true)}
                >
                  {prompt} ↗
                </button>
              ))}
            </div>
          )}

          <form className="drawer-input-bar" onSubmit={handleFormSubmit}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={
                aiMode === "match"
                  ? language === "es"
                    ? "Pegá los requisitos de la vacante..."
                    : "Paste job description requirements..."
                  : dossier.ai.placeholder
              }
            />
            <button type="submit" disabled={!inputValue.trim() || isTyping}>
              ↗
            </button>
          </form>
        </div>
      </div>
    </aside>,
    document.body,
  );
};

export default ResumeDossierModal;
