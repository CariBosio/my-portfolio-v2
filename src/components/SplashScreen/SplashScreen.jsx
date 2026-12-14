// src/components/SplashScreen/SplashScreen.jsx
import React, { useLayoutEffect, useRef, useEffect } from "react";
import gsap from "gsap";
import Logo from "../Logo/Logo";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useLanguage } from "../../context/useLanguage";
import "./SplashScreen.scss";

gsap.registerPlugin(ScrollToPlugin);

const SplashScreen = ({ onComplete }) => {
  const { language } = useLanguage();
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);
  const curtainRef = useRef(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleLogoClick = () => {
    if (prefersReducedMotion()) {
      window.scrollTo(0, 0);
      return;
    }

    gsap.to(window, {
      duration: 2,
      scrollTo: { y: "#home" },
      ease: "power4.inOut",
    });
  };

  const handleLogoKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleLogoClick();
    }
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const initialWidth = wrapperRef.current?.offsetWidth || 300;
      const targetWidth = 72;
      const targetScale = targetWidth / initialWidth;
      // En 360px deja ~12px (simétrico con el 3vw del botón hamburguesa) y en 1920px ~36px
      const marginLeft = Math.min(Math.max(12, window.innerWidth * 0.02), 38);

      const sigPaths = document.querySelectorAll(
        ".signature-part path[stroke]",
      );
      const bBodyPath = sigPaths[1];
      const bLength = bBodyPath ? bBodyPath.getTotalLength() : 0;

      // Si el usuario prefiere movimiento reducido, colocamos el monograma en su posición final al instante
      if (prefersReducedMotion()) {
        gsap.set(".geo-part", { autoAlpha: 1 });
        gsap.set(".c-letter", { opacity: 1 });
        gsap.set(".geo-part path[stroke]", {
          strokeDashoffset: 0,
          autoAlpha: 1,
        });
        gsap.set(".signature-part", { autoAlpha: 1 });
        gsap.set([sigPaths[0], sigPaths[1]], {
          strokeDashoffset: 0,
          autoAlpha: 1,
        });
        gsap.set([sigPaths[2], sigPaths[3], sigPaths[4], ".i-dot"], {
          opacity: 0,
          autoAlpha: 0,
        });
        if (bBodyPath) {
          gsap.set(bBodyPath, {
            strokeDasharray: `${bLength - 55} ${bLength + 30}`,
          });
        }
        gsap.set(wrapperRef.current, {
          y: -window.innerHeight / 2 + 40,
          x: -window.innerWidth / 2 + marginLeft + targetWidth / 2,
          scale: targetScale,
        });
        gsap.set(curtainRef.current, {
          opacity: 0,
          pointerEvents: "none",
        });

        if (onCompleteRef.current) onCompleteRef.current();
        return;
      }

      const tl = gsap.timeline();

      // SETUP
      const paths = document.querySelectorAll(".logo-svg path[stroke]");
      paths.forEach((path) => {
        const length = path.getTotalLength() + 30;
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
          autoAlpha: 0,
        });
      });

      gsap.set(".i-dot", {
        autoAlpha: 0,
        y: -200,
        scale: 3,
        transformOrigin: "center center",
      });
      gsap.set(".signature-part", { autoAlpha: 1 });

      // ANIMACIÓN ÁGIL (~4.3s total)
      tl.to(".geo-part", { autoAlpha: 1, duration: 0 })
        .to(".c-letter", { opacity: 1, duration: 0.65 })
        .to(
          ".geo-part path[stroke]",
          {
            strokeDashoffset: 0,
            autoAlpha: 1,
            duration: 0.75,
            ease: "power2.inOut",
            stagger: 0.12,
          },
          "<",
        )
        .to(
          sigPaths[0],
          {
            strokeDashoffset: 0,
            autoAlpha: 1,
            duration: 0.28,
            ease: "power1.out",
          },
          "-=0.25",
        )
        .to(sigPaths[1], {
          strokeDashoffset: 0,
          autoAlpha: 1,
          duration: 0.85,
          ease: "power1.out",
        })
        .to(
          sigPaths[2],
          {
            strokeDashoffset: 0,
            autoAlpha: 1,
            duration: 0.35,
            ease: "power1.out",
          },
          "-=0.12",
        )
        .to(
          sigPaths[3],
          { strokeDashoffset: 0, autoAlpha: 1, duration: 0.5, ease: "none" },
          "-=0.1",
        )
        .to(
          sigPaths[4],
          {
            strokeDashoffset: 0,
            autoAlpha: 1,
            duration: 0.75,
            ease: "none",
          },
          "-=0.08",
        )
        .to(
          ".i-dot",
          {
            duration: 0.85,
            autoAlpha: 1,
            y: 0,
            scale: 1.5,
            ease: "elastic.out(1, 0.4)",
          },
          "-=0.25",
        )
        .to({}, { duration: 0.3 })

        // MOVER EL LOGO HACIA EL NAVBAR
        .to(
          [sigPaths[2], sigPaths[3], sigPaths[4], ".i-dot"],
          {
            opacity: 0,
            duration: 0.35,
            ease: "power2.in",
          },
          "start-move",
        )
        .to(
          bBodyPath,
          {
            strokeDasharray: `${bLength - 55} ${bLength + 30}`,
            duration: 0.55,
            ease: "power2.inOut",
          },
          "start-move",
        )
        .to(
          wrapperRef.current,
          {
            y: -window.innerHeight / 2 + 40,
            x: -window.innerWidth / 2 + marginLeft + targetWidth / 2,
            scale: targetScale,
            duration: 0.75,
            ease: "power3.inOut",
          },
          "start-move",
        )

        // DESVANECER EL TELÓN NEGRO
        .to(
          curtainRef.current,
          {
            opacity: 0,
            duration: 0.75,
            ease: "power2.inOut",
            onStart: () => {
              gsap.set(curtainRef.current, { pointerEvents: "none" });
            },
          },
          "-=0.65",
        )
        .call(
          () => {
            if (onCompleteRef.current) onCompleteRef.current();
          },
          null,
          "-=0.7",
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const logoAriaLabel =
    language === "es"
      ? "Carina Bosio — Volver al inicio"
      : "Carina Bosio — Back to top";

  return (
    <div className="splash-screen" ref={containerRef}>
      <div className="bg-curtain" ref={curtainRef} aria-hidden="true"></div>
      <div
        className="logo-wrapper"
        ref={wrapperRef}
        role="button"
        tabIndex={0}
        aria-label={logoAriaLabel}
        onClick={handleLogoClick}
        onKeyDown={handleLogoKeyDown}
      >
        <Logo />
      </div>
    </div>
  );
};

export default SplashScreen;