// src/App.jsx
import React, { useState, useEffect, useLayoutEffect, lazy, Suspense } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SplashScreen from "./components/SplashScreen/SplashScreen";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Bio from "./components/Bio/Bio";
import Marquee from "./components/Marquee/Marquee";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import { useLanguage } from "./context/useLanguage";
import "./App.css";

const loadResumeDossierModal = () =>
  import("./components/Contact/ResumeDossierModal");

const ResumeDossierModal = lazy(loadResumeDossierModal);

gsap.registerPlugin(ScrollTrigger);

// Evita que el navegador restaure el scroll previo antes de montar React
if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

function App() {
  const { language } = useLanguage();
  const [introFinished, setIntroFinished] = useState(false);
  const [lenis, setLenis] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    const frameId = requestAnimationFrame(() => {
      setLenis(lenisInstance);
    });

    lenisInstance.scrollTo(0, { immediate: true });
    lenisInstance.on("scroll", ScrollTrigger.update);

    const update = (time) => {
      lenisInstance.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      cancelAnimationFrame(frameId);
      gsap.ticker.remove(update);
      lenisInstance.destroy();
    };
  }, []);

  // Precarga en segundo plano el chunk del Dossier cuando termina el Splash
  useEffect(() => {
    if (introFinished) {
      loadResumeDossierModal();
    }
  }, [introFinished]);

  // 1. Resetear a 0px SOLO al iniciar / terminar el SplashScreen
  useEffect(() => {
    if (!introFinished) {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      if (lenis) {
        lenis.scrollTo(0, { immediate: true, force: true });
        lenis.stop();
      }
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;

      document.documentElement.style.overflowY = "scroll";
      document.body.style.overflowY = "visible";
      document.documentElement.style.overflowX = "hidden";
      document.body.style.overflowX = "hidden";

      if (lenis) {
        lenis.scrollTo(0, { immediate: true, force: true });
        lenis.start();
      }

      ScrollTrigger.refresh(true);
    }
  }, [introFinished, lenis]);

  // Bloqueo de scroll y ocultamiento de Navbar al abrir el Dossier desde cualquier punto
  useEffect(() => {
    if (!introFinished) return;
    const navbar = document.querySelector(".navbar");

    if (isResumeOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      if (lenis) lenis.stop();
      if (navbar) {
        gsap.to(navbar, { autoAlpha: 0, duration: 0.3, ease: "power2.out" });
      }
    } else if (!isContactOpen) {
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
  }, [isResumeOpen, isContactOpen, introFinished, lenis]);

  return (
    <div className="app-container">
      <SplashScreen onComplete={() => setIntroFinished(true)} />
      <Navbar
        startAnimation={introFinished}
        lenis={lenis}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      <main className="main-content">
        <Hero startAnimation={introFinished} />
        <Bio />
        <Marquee />
        <Projects lenis={lenis} />
        <Contact
          lenis={lenis}
          isOpen={isContactOpen}
          onOpen={() => setIsContactOpen(true)}
          onClose={() => setIsContactOpen(false)}
          onOpenResume={() => setIsResumeOpen(true)}
        />
      </main>

      {introFinished && (
        <Suspense fallback={null}>
          <ResumeDossierModal
            key={language}
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
            pdfUrl="/CARINA BOSIO - CV - 2026 - ES.pdf"
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;