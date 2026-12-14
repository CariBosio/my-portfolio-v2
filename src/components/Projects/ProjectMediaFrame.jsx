// src/components/Projects/ProjectMediaFrame.jsx
import React, { useRef } from "react";
import gsap from "gsap";
import "./ProjectMediaFrame.scss";

export default function ProjectMediaFrame({ image, title, color }) {
  const frameRef = useRef(null);
  const imgRef = useRef(null);
  const glowRef = useRef(null);

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleMouseMove = (e) => {
    if (prefersReducedMotion()) return;
    const frame = frameRef.current;
    if (!frame) return;

    const rect = frame.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);

    // Resplandor del cursor que acompaña el puntero con el color de la tarjeta
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        x,
        y,
        opacity: 0.45,
        duration: 0.15,
        ease: "power1.out",
        force3D: false,
      });
    }

    // Parallax muy sutil en la imagen sin desbordar los laterales
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const deltaX = (x - centerX) / centerX;
    const deltaY = (y - centerY) / centerY;

    gsap.to(imgRef.current, {
      x: Math.round(deltaX * 6),
      y: Math.round(deltaY * 6),
      duration: 0.35,
      ease: "power2.out",
      force3D: false,
    });
  };

  const handleMouseEnter = () => {
    if (prefersReducedMotion()) return;
    if (glowRef.current) {
      gsap.to(glowRef.current, { opacity: 0.45, duration: 0.3 });
    }
    gsap.to(imgRef.current, {
      scale: 1.04,
      duration: 0.5,
      ease: "power2.out",
      force3D: false,
    });
  };

  const handleMouseLeave = () => {
    if (glowRef.current) {
      gsap.to(glowRef.current, { opacity: 0, duration: 0.4 });
    }
    gsap.to(imgRef.current, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.6,
      ease: "power3.out",
      force3D: false,
    });
  };

  return (
    <div
      className="project-media-frame"
      ref={frameRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="browser-header">
        <div className="dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <span className="window-tag">{title}</span>
        <span
          className="live-indicator"
          style={{ backgroundColor: color }}
        ></span>
      </div>

      <div className="image-wrapper">
        {/* Luz de color que persigue al cursor */}
        <div
          className="cursor-glow"
          ref={glowRef}
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle 90px at 50% 50%, ${color}, transparent 70%)`,
          }}
        ></div>

        <img
          ref={imgRef}
          src={image}
          alt={title}
          width="1280"
          height="800"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}