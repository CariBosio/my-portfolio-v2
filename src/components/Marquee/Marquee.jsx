// src/components/Marquee/Marquee.jsx
import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../../context/useLanguage";
import "./Marquee.scss";

gsap.registerPlugin(ScrollTrigger);

const Marquee = () => {
  const { t } = useLanguage();
  const containerRef = useRef(null);
  const track1Ref = useRef(null);
  const track2Ref = useRef(null);
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);

  const repeatText = (text, count = 4) => Array(count).fill(text).join("");

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isMobile: "(max-width: 900px)",
          isDesktop: "(min-width: 901px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isMobile, reduceMotion } = context.conditions;

          if (reduceMotion) {
            gsap.set(containerRef.current, {
              width: "88%",
              borderRadius: "28px",
            });
            return;
          }

          const duration = 150;

          // 1. LOOP INFINITO FILA 1 (Izquierda)
          const tl1 = gsap.to(row1Ref.current, {
            xPercent: -50,
            ease: "none",
            duration: duration,
            repeat: -1,
            force3D: false,
          });

          // 2. LOOP INFINITO FILA 2 (Derecha)
          gsap.set(row2Ref.current, { xPercent: -50 });
          const tl2 = gsap.to(row2Ref.current, {
            xPercent: 0,
            ease: "none",
            duration: duration,
            repeat: -1,
            force3D: false,
          });

          // 3. ENTRECRUZAMIENTO EN "X" PROPORCIONAL AL VIEWPORT
          const crossTl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: isMobile ? "top 80%" : "top 60%",
              end: isMobile ? "center 42%" : "center 35%",
              scrub: 1,
            },
          });

          const origin = isMobile ? "50% 50%" : "68% 50%";
          const yOffset = isMobile ? 22 : 58;
          const angle = isMobile ? 6 : 5.5;

          crossTl
            .fromTo(
              track1Ref.current,
              { rotation: 0, y: 0, transformOrigin: origin },
              {
                rotation: angle,
                y: yOffset,
                transformOrigin: origin,
                ease: "none",
                force3D: false,
              },
              0,
            )
            .fromTo(
              track2Ref.current,
              { rotation: 0, y: 0, transformOrigin: origin },
              {
                rotation: -angle,
                y: -yOffset,
                transformOrigin: origin,
                ease: "none",
                force3D: false,
              },
              0,
            );

          // 4. EFECTO SHRINK DEL CONTENEDOR
          gsap.fromTo(
            containerRef.current,
            {
              width: "100vw",
              borderRadius: "0px",
            },
            {
              width: "88%",
              borderRadius: "28px",
              ease: "none",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 55%",
                end: "bottom top",
                scrub: 1,
              },
            },
          );

          // 5. ACELERACIÓN POR VELOCIDAD DE SCROLL
          ScrollTrigger.create({
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => {
              const scrollVel = self.getVelocity();

              if (Math.abs(scrollVel) < 5) {
                gsap.to([tl1, tl2], { timeScale: 1, duration: 0.5 });
                return;
              }

              const timeScaleFactor = 1 + Math.abs(scrollVel * 0.005);
              const targetScale = Math.min(timeScaleFactor, 5);

              gsap.to([tl1, tl2], {
                timeScale: targetScale,
                duration: 0.2,
                overwrite: true,
              });

              gsap.delayedCall(0.5, () => {
                gsap.to([tl1, tl2], { timeScale: 1, duration: 1 });
              });
            },
          });
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="marquee-section"
      ref={containerRef}
      aria-label={`${t.marquee.row1} ${t.marquee.row2}`}
    >
      <div className="marquee-track track-solid" ref={track1Ref} aria-hidden="true">
        <div className="marquee-content" ref={row1Ref}>
          <span>{repeatText(t.marquee.row1)}</span>
          <span>{repeatText(t.marquee.row1)}</span>
        </div>
      </div>

      <div className="marquee-track track-outline" ref={track2Ref} aria-hidden="true">
        <div className="marquee-content outline-text" ref={row2Ref}>
          <span>{repeatText(t.marquee.row2)}</span>
          <span>{repeatText(t.marquee.row2)}</span>
        </div>
      </div>
    </section>
  );
};

export default Marquee;