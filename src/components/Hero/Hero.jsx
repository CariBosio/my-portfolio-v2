// src/components/Hero/Hero.jsx
import React, { useLayoutEffect, useRef, useCallback, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";
import { useLanguage } from "../../context/useLanguage";
import "./Hero.scss";

gsap.registerPlugin(ScrollTrigger, SplitText);

const TOTAL_FRAMES = 140;

const Hero = ({ startAnimation }) => {
  const { t, language } = useLanguage();

  const comp = useRef(null);
  const canvasRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  const introTimeline = useRef(null);
  const hasAnimatedOnce = useRef(false);

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const particlesConfig = {
    fullScreen: { enable: false },
    background: { color: { value: "transparent" } },
    fpsLimit: 120,
    interactivity: {
      events: { onHover: { enable: true, mode: "grab" }, resize: true },
      modes: { grab: { distance: 200, links: { opacity: 0.5 } } },
    },
    particles: {
      color: { value: ["#fff1f1", "#fff1f1", "#fff1f1", "#f83b3b"] },
      links: {
        color: "#fff1f1",
        distance: 150,
        enable: true,
        opacity: 0.15,
        width: 1,
      },
      move: {
        enable: true,
        speed: 0.8,
        direction: "none",
        random: false,
        straight: false,
        outModes: { default: "bounce" },
      },
      number: { density: { enable: true, area: 800 }, value: 80 },
      opacity: {
        value: 0.5,
        anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false },
      },
      shape: { type: "circle" },
      size: { value: { min: 1, max: 3 } },
    },
    detectRetina: true,
  };

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");

    const images = [];
    const frameObj = { frame: 0 };

    // 1. Renderizado nítido en el Canvas considerando DPR
    const render = () => {
      const img = images[Math.round(frameObj.frame)];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const cWidth = canvas.width;
      const cHeight = canvas.height;
      if (cWidth === 0 || cHeight === 0) return;

      const imgRatio = img.width / img.height;
      const canvasRatio = cWidth / cHeight;

      let drawWidth, drawHeight, offsetX, offsetY;

      if (canvasRatio > imgRatio) {
        drawWidth = cWidth;
        drawHeight = cWidth / imgRatio;
        offsetX = 0;
        offsetY = 0;
      } else {
        drawWidth = cHeight * imgRatio;
        drawHeight = cHeight;
        offsetX = (cWidth - drawWidth) / 2;
        offsetY = 0;
      }

      context.clearRect(0, 0, cWidth, cHeight);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // 2. Ajuste de dimensiones con Retina Display (DPR)
    const updateCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      
      const w = rect.width || window.innerWidth * 0.5;
      const h = rect.height || window.innerHeight;

      if (w > 0 && h > 0) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        render();
      }
    };

    // 3. Precarga de las imágenes
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const num = String(i).padStart(3, "0");
      img.src = `/frames2/frame_${num}.webp`;
      if (i === 1) {
        img.onload = () => {
          updateCanvasSize();
          render();
        };
      }
      images.push(img);
    }

    window.addEventListener("resize", updateCanvasSize);

    // 4. GSAP Context & Timelines
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const splitTitle = new SplitText(titleRef.current, { type: "chars" });
      const splitSubtitle = new SplitText(subtitleRef.current, { type: "words" });

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
        onComplete: () => {
          hasAnimatedOnce.current = true;
          splitTitle.revert();
          splitSubtitle.revert();
        },
      });

      introTimeline.current = tl;

      mm.add(
        {
          isMobile: "(max-width: 768px)",
          isDesktop: "(min-width: 769px)",
        },
        (context) => {
          const { isMobile } = context.conditions;

          tl.fromTo(
            ".particles-bg",
            { opacity: 0 },
            { opacity: 1, duration: 3, ease: "power1.inOut" },
            "start"
          )
            .fromTo(
              ".hero-image-container",
              { width: "0%" },
              {
                width: isMobile ? "100%" : "50%",
                duration: 1.8,
                ease: "power4.out",
                onUpdate: updateCanvasSize,
              },
              "start+=0.3"
            )
            .from(
              splitTitle.chars,
              {
                duration: 1,
                y: 10,
                stagger: 0.05,
                autoAlpha: 0,
                filter: "blur(10px)",
              },
              "-=0.5"
            )
            .from(
              splitSubtitle.words,
              {
                duration: 1,
                y: 10,
                stagger: 0.05,
                autoAlpha: 0,
                filter: "blur(5px)",
              },
              "-=0.5"
            )
            .fromTo(
              ".scroll-indicator",
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 1 },
              "-=0.5"
            );
        }
      );

      // --- TIMELINE CON ESPERA / PAUSA FINAL ---
      const heroScrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: comp.current,
          start: "top top",
          end: "+=2200", // Aumentamos el recorrido total de scroll para que dé respiro
          pin: true,     // Hero clavado
          scrub: 0.6,    // Sensación suave y orgánica
          anticipatePin: 1,
        },
      });

      // 1. Animamos los frames del 0 al 97 en el primer 70% del scroll
      heroScrollTl.to(frameObj, {
        frame: TOTAL_FRAMES - 1,
        snap: "frame",
        ease: "none",
        duration: 7, // 7 unidades de tiempo
        onUpdate: render,
      });

      // 2. Tiempo de descanso con mirada al frente (el último 30% del scroll)
      // No hace nada visualmente: te quedas clavada mirando al usuario mientras sigue bajando
      heroScrollTl.to({}, { duration: 3 });

    }, comp);

    return () => {
      ctx.revert();
      window.removeEventListener("resize", updateCanvasSize);
    };
  }, []);

  useEffect(() => {
    if (startAnimation && introTimeline.current && !hasAnimatedOnce.current) {
      introTimeline.current.play();
    }
  }, [startAnimation]);

  useEffect(() => {
    if (!hasAnimatedOnce.current) return;
    gsap.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 6, filter: "blur(4px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.45, ease: "power2.out" }
    );
  }, [language]);

  return (
    <section id="home" className="hero-section" ref={comp}>
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={particlesConfig}
        className="particles-bg"
      />

      <div className="hero-image-container">
        <canvas ref={canvasRef} className="hero-canvas" />
      </div>

      <div className="hero-content">
        <div className="title-wrapper">
          <h1 className="hero-title" ref={titleRef}>
            {t.hero.title}
          </h1>
        </div>
        <div className="subtitle-wrapper">
          <p className="hero-subtitle" ref={subtitleRef}>
            {t.hero.subtitle}
          </p>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>{t.hero.scroll}</span>
        <div className="mouse">
          <div className="chevron"></div>
          <div className="chevron"></div>
          <div className="chevron"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;