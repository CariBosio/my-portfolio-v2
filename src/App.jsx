// src/App.jsx
import React, { useState, useEffect, useLayoutEffect } from "react";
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
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [introFinished, setIntroFinished] = useState(false);
  const [lenis, setLenis] = useState(null);


// 1. DESACTIVAR LA RESTAURACIÓN AUTOMÁTICA DEL NAVEGADOR Y FORZAR INICIO EN 0
  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  useEffect(() => {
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

  // --- CONTROL DEL SCROLL ---
  // 2. BLOQUEO DE SCROLL DURANTE SPLASH Y RESET A CERO AL INICIAR
  useEffect(() => {
    if (!lenis) return;

    if (!introFinished) {
      window.scrollTo(0, 0);
      lenis.scrollTo(0, { immediate: true, force: true });
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      lenis.stop();
    } else {
      window.scrollTo(0, 0);
      lenis.scrollTo(0, { immediate: true, force: true });

      document.documentElement.style.overflowY = "scroll";
      document.body.style.overflowY = "visible";
      document.documentElement.style.overflowX = "hidden";
      document.body.style.overflowX = "hidden";

      lenis.start();
      ScrollTrigger.refresh();
    }
  }, [introFinished, lenis]);

  return (
    <div className="app-container">
      <SplashScreen onComplete={() => setIntroFinished(true)} />
      <Navbar startAnimation={introFinished} lenis={lenis} />

      <main className="main-content">
        <Hero startAnimation={introFinished} />
        <Bio />
        <Marquee />
        <Projects lenis={lenis} />
        <Contact lenis={lenis} />
      </main>
    </div>
  );
}

export default App;