// src/components/Navbar/Navbar.jsx
import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import LanguageToggle from "../LanguageToggle/LanguageToggle";
import { useLanguage } from "../../context/useLanguage";
import "./Navbar.scss";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const Navbar = ({ startAnimation, lenis, onOpenResume, onOpenContact }) => {
  const { t, language } = useLanguage();
  const navRef = useRef(null);
  const linksRef = useRef(null);
  const langDesktopRef = useRef(null);
  const burgerRef = useRef(null);
  const menuRef = useRef(null);
  const contactPillRef = useRef(null);

  const menuTl = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const dossierCardKicker =
    language === "es"
      ? "// EXPEDIENTE INTERACTIVO • COPILOTO RAG"
      : "// INTERACTIVE FILE • RAG COPILOT";
  const dossierCardTitle =
    language === "es" ? "Currículum & CARINA.AI" : "Resume & CARINA.AI";
  const dossierCardSub =
    language === "es"
      ? "Explorá mi trayectoria o consultá mi perfil en vivo"
      : "Explore my background or query my profile live";

  useEffect(() => {
    if (!startAnimation || !navRef.current) return;

    if (prefersReducedMotion()) {
      gsap.set(navRef.current, { y: 0, autoAlpha: 1, clearProps: "transform" });
      return;
    }

    gsap.fromTo(
      navRef.current,
      { y: -30, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "transform",
      },
    );
  }, [startAnimation]);

  // --- MICRO-INTERACCIÓN MAGNÉTICA EN LA PILL DE CONTACTO ---
  useLayoutEffect(() => {
    const pill = contactPillRef.current;
    if (!pill || prefersReducedMotion()) return;

    const xTo = gsap.quickTo(pill, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(pill, "y", { duration: 0.45, ease: "power3.out" });

    const handleMouseMove = (e) => {
      if (window.innerWidth <= 900) return;
      const rect = pill.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xTo(relX * 0.25);
      yTo(relY * 0.32);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    pill.addEventListener("mousemove", handleMouseMove);
    pill.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      pill.removeEventListener("mousemove", handleMouseMove);
      pill.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // --- ACTIVA EL DEGRADADO TEMPRANO EN EL SCROLL DEL HERO ---
  useLayoutEffect(() => {
    if (!startAnimation) return;

    const heroSection = document.getElementById("home");
    if (!heroSection) return;

    const st = ScrollTrigger.create({
      trigger: heroSection,
      start: () => (window.innerWidth <= 900 ? "top+=180 top" : "top+=420 top"),
      end: "max",
      invalidateOnRefresh: true,
      onEnter: () => setIsPastHero(true),
      onLeaveBack: () => setIsPastHero(false),
    });

    return () => st.kill();
  }, [startAnimation]);

  const scrollToSection = (id) => {
    setIsMenuOpen(false);

    const targetElement = document.getElementById(id);
    if (!targetElement) return;

    if (!lenis || prefersReducedMotion()) {
      targetElement.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
      return;
    }

    const isAlreadyAtTop =
      id === "home"
        ? lenis.scroll < 40
        : Math.abs(targetElement.getBoundingClientRect().top) < 40;

    if (isAlreadyAtTop) {
      lenis.scrollTo(targetElement, { immediate: true });
      return;
    }

    const mainContent = document.querySelector(".main-content");

    gsap.killTweensOf(mainContent);
    gsap.to(mainContent, {
      opacity: 0,
      duration: 0.28,
      ease: "power2.inOut",
      onComplete: () => {
        lenis.scrollTo(targetElement, { immediate: true, force: true });
        ScrollTrigger.refresh();

        gsap.to(mainContent, {
          opacity: 1,
          duration: 0.38,
          ease: "power2.out",
          delay: 0.04,
        });
      },
    });
  };

  const handleNavKeyDown = (e, action) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      action();
    }
  };

  const handleOpenContact = (fromOverlay = false) => {
    if (fromOverlay) {
      setIsMenuOpen(false);
      setTimeout(() => {
        if (onOpenContact) onOpenContact();
      }, 180);
    } else if (onOpenContact) {
      onOpenContact();
    }
  };

  const handleOpenDossier = (fromOverlay = false) => {
    if (fromOverlay) {
      setIsMenuOpen(false);
      setTimeout(() => {
        if (onOpenResume) onOpenResume();
      }, 180);
    } else if (onOpenResume) {
      onOpenResume();
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  // --- CONFIGURACIÓN DEL MENÚ OVERLAY ---
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      menuTl.current = gsap
        .timeline({ paused: true })
        .to(menuRef.current, {
          autoAlpha: 1,
          duration: 0.55,
          ease: "power3.inOut",
        })
        .to(
          line1Ref.current,
          { rotation: 45, y: 6, duration: 0.4, ease: "back.out(1.7)" },
          0,
        )
        .to(
          line2Ref.current,
          {
            rotation: -45,
            y: -6,
            width: "30px",
            duration: 0.4,
            ease: "back.out(1.7)",
          },
          0,
        )
        .fromTo(
          ".menu-link-item",
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.48,
            ease: "power3.out",
          },
          "-=0.28",
        )
        .fromTo(
          ".menu-dossier-card",
          { y: 28, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.52,
            ease: "power3.out",
          },
          "-=0.35",
        );
    }, navRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!menuTl.current) return;

    if (prefersReducedMotion()) {
      menuTl.current.progress(isMenuOpen ? 1 : 0);
      return;
    }

    if (isMenuOpen) {
      menuTl.current.play();
    } else {
      menuTl.current.reverse();
    }
  }, [isMenuOpen]);

  // --- CIERRE DEL MENÚ OVERLAY CON ESCAPE ---
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        const isDossierVisible = Boolean(
          document.querySelector(".editorial-dossier-sheet"),
        );
        if (!isDossierVisible) {
          setIsMenuOpen(false);
          burgerRef.current?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  // --- BLOQUEA EL SCROLL DE FONDO MIENTRAS EL MENÚ OVERLAY ESTÁ ABIERTO ---
  useEffect(() => {
    if (!startAnimation) return;

    if (isMenuOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      if (lenis) lenis.stop();
    } else {
      document.documentElement.style.overflowY = "scroll";
      document.body.style.overflowY = "visible";
      document.documentElement.style.overflowX = "hidden";
      document.body.style.overflowX = "hidden";
      if (lenis) lenis.start();
    }
  }, [isMenuOpen, lenis, startAnimation]);

  // --- RESPONSIVE GSAP MATCHMEDIA (SINCRONIZADO CON startAnimation) ---
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: "(max-width: 900px)",
        isDesktop: "(min-width: 901px)",
      },
      (context) => {
        let { isMobile } = context.conditions;

        if (isMobile) {
          gsap.set([linksRef.current, langDesktopRef.current], {
            autoAlpha: 0,
            display: "none",
          });
          gsap.set(contactPillRef.current, { marginRight: 0 });
          gsap.set(burgerRef.current, {
            autoAlpha: 1,
            x: 0,
            rotation: 0,
            pointerEvents: "auto",
          });
        } else {
          gsap.set(linksRef.current, { autoAlpha: 1, display: "flex", x: 0 });
          gsap.set(langDesktopRef.current, {
            autoAlpha: 1,
            display: "flex",
            x: 0,
          });
          gsap.set(contactPillRef.current, { marginRight: 0 });
          gsap.set(burgerRef.current, {
            autoAlpha: 0,
            x: 20,
            rotation: -90,
            pointerEvents: "none",
          });

          if (!startAnimation) return;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: "body",
              start: "50px top",
              end: "300px top",
              scrub: 1,
              invalidateOnRefresh: true,
              onLeaveBack: () => setIsMenuOpen(false),
            },
          });

         tl.to(linksRef.current, {
            autoAlpha: 0,
            x: 35,
            pointerEvents: "none",
            duration: 0.5,
            ease: "power1.in",
          })
            .to(
              langDesktopRef.current,
              {
                autoAlpha: 0,
                width: 0,
                marginLeft: -24,
                overflow: "hidden",
                pointerEvents: "none",
                duration: 0.5,
                ease: "power2.inOut",
              },
              "<",
            )
            .to(
              contactPillRef.current,
              {
                marginRight: 46,
                duration: 0.5,
                ease: "power2.inOut",
              },
              "<",
            )
            .to(
              burgerRef.current,
              {
                autoAlpha: 1,
                x: 0,
                rotation: 0,
                pointerEvents: "auto",
                duration: 0.5,
                ease: "power1.out",
              },
              "<0.15",
            );

          tl.progress(0);
        }
      },
    );

    return () => mm.revert();
  }, [startAnimation]);

  const menuToggleLabel = isMenuOpen
    ? language === "es"
      ? "Cerrar menú de navegación"
      : "Close navigation menu"
    : language === "es"
      ? "Abrir menú de navegación"
      : "Open navigation menu";

  const contactPillAria =
    language === "es"
      ? "Abrir canales de contacto directo y currículum"
      : "Open direct contact channels and resume";

  return (
    <>
      <nav
        className={`navbar ${isPastHero && !isMenuOpen ? "is-past-hero" : ""} ${isMenuOpen ? "is-menu-open" : ""}`}
        ref={navRef}
        aria-label={
          language === "es" ? "Navegación principal" : "Primary navigation"
        }
      >
        <div className="navbar-logo-placeholder"></div>

        <div className="nav-controls">
          <ul className="navbar-links" ref={linksRef}>
            <li
              role="button"
              tabIndex={0}
              onClick={() => scrollToSection("home")}
              onKeyDown={(e) =>
                handleNavKeyDown(e, () => scrollToSection("home"))
              }
            >
              {t.nav.home}
            </li>
            <li
              role="button"
              tabIndex={0}
              onClick={() => scrollToSection("about")}
              onKeyDown={(e) =>
                handleNavKeyDown(e, () => scrollToSection("about"))
              }
            >
              {t.nav.bio}
            </li>
            <li
              role="button"
              tabIndex={0}
              onClick={() => scrollToSection("projects")}
              onKeyDown={(e) =>
                handleNavKeyDown(e, () => scrollToSection("projects"))
              }
            >
              {t.nav.projects}
            </li>
          </ul>

          {/* CÁPSULA PERSISTENTE DE CONTACTO (SIEMPRE VISIBLE EN DESKTOP Y MÓVIL) */}
          <button
            type="button"
            ref={contactPillRef}
            className="nav-dossier-pill"
            onClick={() => handleOpenContact(isMenuOpen)}
            aria-label={contactPillAria}
          >
            <span className="pill-dot" aria-hidden="true" />
            <span>{t.nav.contact}</span>
            <span className="pill-arrow" aria-hidden="true">
              ↗
            </span>
          </button>

          {/* SELECTOR DE IDIOMA EN DESKTOP */}
          <div className="desktop-lang-slot" ref={langDesktopRef}>
            <LanguageToggle />
          </div>

          <button
            type="button"
            className="hamburger-btn"
            ref={burgerRef}
            onClick={toggleMenu}
            aria-label={menuToggleLabel}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-overlay"
          >
            <div className="line line-1" ref={line1Ref}></div>
            <div className="line line-2" ref={line2Ref}></div>
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav-overlay"
        className="menu-overlay"
        ref={menuRef}
        aria-hidden={!isMenuOpen}
      >
        <div className="menu-ambient-glow" aria-hidden="true" />

        <div className="menu-grid-layout">
          <div className="menu-content">
            <ul>
              <li
                className="menu-link-item"
                role="button"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => scrollToSection("home")}
                onKeyDown={(e) =>
                  handleNavKeyDown(e, () => scrollToSection("home"))
                }
              >
                <span className="number">01</span>
                <span className="link-text">{t.nav.home}</span>
              </li>
              <li
                className="menu-link-item"
                role="button"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => scrollToSection("about")}
                onKeyDown={(e) =>
                  handleNavKeyDown(e, () => scrollToSection("about"))
                }
              >
                <span className="number">02</span>
                <span className="link-text">{t.nav.bio}</span>
              </li>
              <li
                className="menu-link-item"
                role="button"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => scrollToSection("projects")}
                onKeyDown={(e) =>
                  handleNavKeyDown(e, () => scrollToSection("projects"))
                }
              >
                <span className="number">03</span>
                <span className="link-text">{t.nav.projects}</span>
              </li>
              <li
                className="menu-link-item"
                role="button"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => handleOpenContact(true)}
                onKeyDown={(e) =>
                  handleNavKeyDown(e, () => handleOpenContact(true))
                }
              >
                <span className="number">04</span>
                <span className="link-text">{t.nav.contact}</span>
              </li>
            </ul>

            <div className="menu-link-item menu-lang-wrapper">
              <LanguageToggle />
            </div>
          </div>

          {/* TARJETA EDITORIAL DEL DOSSIER + CARINA.AI */}
          <aside className="menu-dossier-aside">
            <button
              type="button"
              className="menu-dossier-card"
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => handleOpenDossier(true)}
            >
              <div className="card-top-row">
                <span className="card-kicker">{dossierCardKicker}</span>
                <span className="card-live-badge">
                  <i /> LIVE
                </span>
              </div>

              <h3 className="card-title">{dossierCardTitle}</h3>
              <p className="card-desc">{dossierCardSub}</p>

              <div className="card-footer-row">
                <span className="card-cta">
                  {language === "es" ? "Abrir Dossier" : "Open Dossier"}
                </span>
                <span className="card-arrow">↗</span>
              </div>
            </button>
          </aside>
        </div>
      </div>
    </>
  );
};

export default Navbar;