// src/components/Contact/Contact.jsx
import React, { useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../../context/useLanguage";
import "./Contact.scss";

gsap.registerPlugin(ScrollTrigger);

const WavyLink = ({ href, text, index, addRef, onClick }) => {
  const linkRef = useRef(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (prefersReduced) return;

      const visibleChars = linkRef.current.querySelectorAll(".visible .char");
      const hiddenChars = linkRef.current.querySelectorAll(".hidden .char");

      if (!visibleChars.length) return;

      gsap.set(hiddenChars, { yPercent: 100 });

      const tl = gsap.timeline({ paused: true });
      tl.to(visibleChars, {
        yPercent: -100,
        skewY: 10,
        duration: 0.3,
        stagger: 0.02,
        ease: "power2.inOut",
      }).to(
        hiddenChars,
        {
          yPercent: 0,
          skewY: 0,
          duration: 0.3,
          stagger: 0.02,
          ease: "power2.inOut",
        },
        "<",
      );

      const el = linkRef.current;
      const enter = () => tl.play();
      const leave = () => tl.reverse();

      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
      return () => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      };
    },
    { scope: linkRef, dependencies: [text] },
  );

  const handleLinkClick = (e) => {
    if (onClick) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <a
      href={href}
      target={onClick ? undefined : "_blank"}
      rel={onClick ? undefined : "noopener noreferrer"}
      onClick={handleLinkClick}
      aria-label={text}
      className="big-link wavy-link"
      ref={(el) => {
        linkRef.current = el;
        addRef(el, index);
      }}
    >
      <div
        className="text-wrapper"
        aria-hidden="true"
        style={{ position: "relative", overflow: "hidden", display: "flex" }}
      >
        <span className="visible">
          {text.split("").map((char, i) => (
            <span key={i} className="char" style={{ display: "inline-block" }}>
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </span>
        <span
          className="hidden"
          style={{ position: "absolute", top: 0, left: 0, width: "100%" }}
        >
          {text.split("").map((char, i) => (
            <span key={i} className="char" style={{ display: "inline-block" }}>
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </span>
      </div>
    </a>
  );
};

const Contact = ({ lenis, isOpen, onOpen, onClose, onOpenResume }) => {
  const { t, language } = useLanguage();

  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const btnRef = useRef(null);
  const btnTextRef = useRef(null);

  const overlayBackdropRef = useRef(null);
  const overlayRef = useRef(null);
  const bigLinksRef = useRef([]);

  const closeBtnRef = useRef(null);
  const closeCircleRef = useRef(null);
  const closeX1Ref = useRef(null);
  const closeX2Ref = useRef(null);
  const microFooterRef = useRef(null);
  const easterEggRef = useRef(null);

  const tlExpand = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const addToLinksRef = (el, index) => {
    if (el) bigLinksRef.current[index] = el;
  };

  useEffect(() => {
    const navbar = document.querySelector(".navbar");

    if (isOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      if (lenis) lenis.stop();

      if (navbar) {
        gsap.to(navbar, {
          autoAlpha: 0,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    } else {
      const isDossierOpen = Boolean(
        document.querySelector(".editorial-dossier-sheet"),
      );
      if (!isDossierOpen) {
        document.documentElement.style.overflowY = "scroll";
        document.body.style.overflowY = "visible";
        document.documentElement.style.overflowX = "hidden";
        document.body.style.overflowX = "hidden";

        if (navbar) {
          gsap.to(navbar, {
            autoAlpha: 1,
            duration: 0.4,
            delay: 0.2,
            ease: "power2.out",
          });
        }

        if (lenis) {
          lenis.start();
          ScrollTrigger.refresh();
        }
      }
    }
  }, [isOpen, lenis]);

  useGSAP(
    () => {
      const reduced = prefersReducedMotion();

      if (reduced) {
        gsap.set(microFooterRef.current, { opacity: 0.7 });
      } else {
        const tlEntry = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        });

        tlEntry
          .from(".contact-title-line", {
            y: 150,
            skewY: 7,
            opacity: 0,
            duration: 1.5,
            stagger: 0.1,
            ease: "power4.out",
          })
          .from(
            btnRef.current,
            {
              scale: 0,
              opacity: 0,
              duration: 1,
              ease: "elastic.out(1, 0.5)",
            },
            "-=0.7",
          )
          .fromTo(
            microFooterRef.current,
            { opacity: 0 },
            {
              opacity: 0.4,
              duration: 1.2,
              ease: "power2.inOut",
            },
            ">+=0.2",
          );
      }

      const footer = microFooterRef.current;
      const onFooterEnter = () =>
        gsap.to(footer, { opacity: 1, duration: 0.3 });
      const onFooterLeave = () =>
        gsap.to(footer, { opacity: reduced ? 0.7 : 0.4, duration: 0.3 });

      if (footer) {
        footer.addEventListener("mouseenter", onFooterEnter);
        footer.addEventListener("mouseleave", onFooterLeave);
      }

      tlExpand.current = gsap.timeline({
        paused: true,
        onReverseComplete: () => {
          if (onCloseRef.current) onCloseRef.current();
        },
      });

      tlExpand.current
        .set(overlayRef.current, {
          autoAlpha: 1,
          pointerEvents: "all",
        })
        .set(closeCircleRef.current, {
          strokeDasharray: 176,
          strokeDashoffset: 176,
          fill: "transparent",
        })
        .set([closeX1Ref.current, closeX2Ref.current], {
          strokeDasharray: 30,
          strokeDashoffset: 30,
        })
        .set(closeBtnRef.current, { autoAlpha: 1 })
        .fromTo(
          overlayBackdropRef.current,
          { clipPath: "circle(0% at 92% 40px)" },
          {
            clipPath: "circle(150% at 92% 40px)",
            duration: 0.85,
            ease: "expo.inOut",
          },
          0,
        )
        .fromTo(
          bigLinksRef.current.filter(Boolean),
          { y: 70, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: "power4.out",
          },
          "-=0.45",
        )
        .to(
          closeCircleRef.current,
          { strokeDashoffset: 0, duration: 0.45, ease: "power2.out" },
          "-=0.35",
        )
        .to(
          closeCircleRef.current,
          { fill: "var(--accent-color)", duration: 0.35, ease: "power2.in" },
          "-=0.2",
        )
        .to(
          [closeX1Ref.current, closeX2Ref.current],
          {
            strokeDashoffset: 0,
            duration: 0.35,
            ease: "back.out(1.5)",
            stagger: 0.08,
          },
          "-=0.1",
        );

      // Easter Egg: hover en desktop + toggle por toque/clic en móvil
      const wrapper = easterEggRef.current;
      const parent = wrapper ? wrapper.closest(".footer-center") : null;
      let isSloganShown = false;

      const showSlogan = () => {
        if (!wrapper || isSloganShown) return;
        isSloganShown = true;
        gsap.to(wrapper, {
          y: -20,
          skewY: reduced ? 0 : -2,
          duration: reduced ? 0.2 : 0.6,
          ease: "power4.out",
          overwrite: true,
          onComplete: () => gsap.to(wrapper, { skewY: 0, duration: 0.3 }),
        });
      };

      const showLocation = () => {
        if (!wrapper || !isSloganShown) return;
        isSloganShown = false;
        gsap.to(wrapper, {
          y: 0,
          skewY: reduced ? 0 : 2,
          duration: reduced ? 0.2 : 0.6,
          ease: "power4.out",
          overwrite: true,
          onComplete: () => gsap.to(wrapper, { skewY: 0, duration: 0.3 }),
        });
      };

      const onPointerEnter = (e) => {
        if (e.pointerType === "mouse") showSlogan();
      };

      const onPointerLeave = (e) => {
        if (e.pointerType === "mouse") showLocation();
      };

      const onEggClick = (e) => {
        e.stopPropagation();
        if (isSloganShown) {
          showLocation();
        } else {
          showSlogan();
        }
      };

      if (parent) {
        parent.addEventListener("pointerenter", onPointerEnter);
        parent.addEventListener("pointerleave", onPointerLeave);
        parent.addEventListener("click", onEggClick);
      }

      return () => {
        if (footer) {
          footer.removeEventListener("mouseenter", onFooterEnter);
          footer.removeEventListener("mouseleave", onFooterLeave);
        }
        if (parent) {
          parent.removeEventListener("pointerenter", onPointerEnter);
          parent.removeEventListener("pointerleave", onPointerLeave);
          parent.removeEventListener("click", onEggClick);
        }
      };
    },
    { scope: containerRef },
  );

  // Sincroniza apertura/cierre del telón global con la prop `isOpen`
  useEffect(() => {
    if (!tlExpand.current) return;

    if (prefersReducedMotion()) {
      tlExpand.current.progress(isOpen ? 1 : 0);
      if (!isOpen && overlayRef.current) {
        gsap.set(overlayRef.current, { autoAlpha: 0, pointerEvents: "none" });
      }
      return;
    }

    if (isOpen) {
      tlExpand.current.play();
    } else if (tlExpand.current.progress() > 0) {
      tlExpand.current.reverse();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen || prefersReducedMotion()) return;
    const btn = btnRef.current;
    const text = btnTextRef.current;
    if (!btn || !text) return;

    const moveButton = (e) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = btn.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      gsap.to(btn, {
        x: x * 0.3,
        y: y * 0.3,
        rotation: x * 0.05,
        duration: 0.5,
        ease: "power3.out",
      });
      gsap.to(text, {
        x: x * 0.15,
        y: y * 0.15,
        duration: 0.5,
        ease: "power3.out",
      });
    };

    const resetButton = () => {
      gsap.to([btn, text], {
        x: 0,
        y: 0,
        rotation: 0,
        duration: 1,
        ease: "elastic.out(1, 0.4)",
      });
    };

    btn.addEventListener("mousemove", moveButton);
    btn.addEventListener("mouseleave", resetButton);
    return () => {
      btn.removeEventListener("mousemove", moveButton);
      btn.removeEventListener("mouseleave", resetButton);
    };
  }, [isOpen]);

  const handleCloseRequest = useCallback(() => {
    if (prefersReducedMotion()) {
      if (onCloseRef.current) onCloseRef.current();
      return;
    }
    if (tlExpand.current) {
      tlExpand.current.reverse();
    }
  }, []);

  // Cerrar overlay con tecla Escape (si el Dossier no está abierto encima)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        const isDossierVisible = Boolean(
          document.querySelector(".editorial-dossier-sheet"),
        );
        if (!isDossierVisible) {
          handleCloseRequest();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleCloseRequest]);

  const handleCloseHover = () => {
    if (prefersReducedMotion()) return;
    gsap.to(closeBtnRef.current, {
      rotation: 90,
      duration: 0.4,
      ease: "back.out(1.7)",
    });
  };

  const handleCloseHoverOut = () => {
    if (prefersReducedMotion()) return;
    gsap.to(closeBtnRef.current, {
      rotation: 0,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const linksData = [
    { text: t.contact.links.email, href: "mailto:caribosio72@gmail.com" },
    {
      text: t.contact.links.linkedin,
      href: "https://www.linkedin.com/in/carina-susana-bosio-73621215b/",
    },
    { text: t.contact.links.github, href: "https://github.com/CariBosio" },
    { text: t.contact.links.codepen, href: "https://codepen.io/CariBosio" },
    { text: t.contact.links.whatsapp, href: "https://wa.me/5493512322922" },
    {
      text: t.contact.links.resume,
      href: language === "en" ? "/CARINA BOSIO - CV - 2026 - EN.pdf" : "/CARINA BOSIO - CV - 2026 - ES.pdf",
      isView: true,
    },
  ];

  return (
    <section className="contact-section" id="contact" ref={containerRef}>
      <div className="contact-content">
        <div className="title-container" ref={titleRef}>
          <div className="mask">
            <h2 className="contact-title-line">{t.contact.titleLine1}</h2>
          </div>
          <div className="mask">
            <h2 className="contact-title-line">{t.contact.titleLine2}</h2>
          </div>
          <div className="mask">
            <h2 className="contact-title-line">{t.contact.titleLine3}</h2>
          </div>
        </div>
        <div className="btn-wrapper">
          <button
            type="button"
            className="magnetic-btn"
            ref={btnRef}
            onClick={onOpen}
            aria-label={t.contact.cta}
          >
            <span ref={btnTextRef}>{t.contact.cta}</span>
          </button>
        </div>
      </div>

      <div
        className="contact-links-overlay"
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isOpen}
        aria-label={
          language === "es" ? "Canales de contacto" : "Contact channels"
        }
      >
        <div
          className="contact-overlay-backdrop"
          ref={overlayBackdropRef}
          aria-hidden="true"
        />

        <div className="links-container">
          {linksData.map((link, i) => (
            <WavyLink
              key={i}
              index={i}
              text={link.text}
              href={link.href}
              addRef={addToLinksRef}
              onClick={link.isView ? onOpenResume : undefined}
            />
          ))}

          <button
            type="button"
            className="close-btn"
            ref={closeBtnRef}
            onClick={handleCloseRequest}
            onMouseEnter={handleCloseHover}
            onMouseLeave={handleCloseHoverOut}
            aria-label={
              language === "es"
                ? "Cerrar menú de contacto"
                : "Close contact menu"
            }
          >
            <svg
              width="60"
              height="60"
              viewBox="0 0 60 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                ref={closeCircleRef}
                cx="30"
                cy="30"
                r="28"
                stroke="var(--accent-color)"
                strokeWidth="4"
              />
              <path
                ref={closeX1Ref}
                d="M20 20L40 40"
                stroke="var(--light-color)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                ref={closeX2Ref}
                d="M40 20L20 40"
                stroke="var(--light-color)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <footer className="micro-footer" ref={microFooterRef}>
        <div className="footer-left">
          <p>© 2026 Carina Bosio</p>
          <img src="/favicon-dark.svg" alt="" className="logo-img" />
        </div>
        <div className="footer-center">
          <div className="easter-egg-wrapper" ref={easterEggRef}>
            <p className="location-text">
              <span className="dot">•</span>
              {t.contact.based}
              <span className="dot">•</span>
            </p>
            <p className="slogan-text">{t.contact.tagline}</p>
          </div>
        </div>
        <div className="footer-right">
          <a
            href="https://www.linkedin.com/in/carina-susana-bosio-73621215b/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <span className="separator">|</span>
          <a
            href="https://github.com/CariBosio"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <span className="separator">|</span>
          <a
            href={language === "en" ? "/CARINA BOSIO - CV - 2026 - EN.pdf" : "/CARINA BOSIO - CV - 2026 - ES.pdf"}
            onClick={(e) => {
              e.preventDefault();
              if (onOpenResume) onOpenResume();
            }}
            className="cv-link"
          >
            {t.contact.resume}
          </a>
        </div>
      </footer>
    </section>
  );
};

export default Contact;