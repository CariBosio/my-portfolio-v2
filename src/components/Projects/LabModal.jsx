// src/components/Projects/LabModal.jsx
import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { useLanguage } from "../../context/useLanguage";
import { labExperiments } from "../../data/projectsData";
import "./LabModal.scss";

const GithubIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="1.8"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="15"
    height="15"
    stroke="currentColor"
    strokeWidth="1.8"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

export default function LabModal({ isOpen, onClose, lenis }) {
  const { t } = useLanguage();
  const modalRef = useRef(null);
  const contentRef = useRef(null);
  const listRef = useRef(null);
  const hasOpenedOnce = useRef(false);

  useEffect(() => {
    const modal = modalRef.current;
    const content = contentRef.current;
    if (!modal || !content) return;

    if (isOpen) {
      hasOpenedOnce.current = true;
      if (lenis) lenis.stop();
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";

      if (listRef.current) {
        listRef.current.scrollTop = 0;
      }

      gsap.to(modal, {
        autoAlpha: 1,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.fromTo(
        content.querySelectorAll(".lab-row"),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: "power3.out",
          delay: 0.06,
          overwrite: "auto",
        },
      );
    } else {
      gsap.to(modal, {
        autoAlpha: 0,
        duration: 0.25,
        ease: "power2.in",
        overwrite: "auto",
      });

      if (hasOpenedOnce.current) {
        document.documentElement.classList.remove("lenis-stopped");
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
        document.documentElement.style.overflowY = "scroll";
        document.body.style.overflowY = "visible";
        document.documentElement.style.overflowX = "hidden";
        document.body.style.overflowX = "hidden";

        if (lenis) {
          lenis.start();
        }
      }
    }
  }, [isOpen, lenis]);

  // Cierre con tecla Escape (además del botón X y clic fuera)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return createPortal(
    <aside
      className="lab-modal-overlay"
      ref={modalRef}
      aria-hidden={!isOpen}
      onClick={onClose}
    >
      <div
        className="lab-modal-content"
        ref={contentRef}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        <header className="lab-modal-header">
          <div>
            <span className="badge">{t.projects.labTag}</span>
            <h2>{t.projects.labTitle}</h2>
            <p>{t.projects.labSubtitle}</p>
          </div>
          <button
            type="button"
            className="close-lab-btn"
            onClick={onClose}
            aria-label="Cerrar modal de experimentos"
          >
            ✕
          </button>
        </header>

        <ul className="lab-rows-list" ref={listRef}>
          {labExperiments.map((item) => (
            <li key={item.id} className="lab-row">
              <a
                href={item.link || item.github}
                target="_blank"
                rel="noopener noreferrer"
                className="row-main-link"
              >
                <div className="row-left">
                  <span className="row-title">{item.title}</span>
                  <span className="row-tech">{item.tech}</span>
                </div>
              </a>

              <div className="row-right">
                <span className="row-year">{item.year}</span>

                <div className="row-actions">
                  {item.github && (
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-icon-btn"
                      data-tooltip="Ver repositorio en GitHub"
                      aria-label={`Repositorio de ${item.title}`}
                    >
                      <GithubIcon />
                    </a>
                  )}

                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-icon-btn live-btn"
                      data-tooltip="Ver demo en vivo"
                      aria-label={`Demo de ${item.title}`}
                    >
                      <LinkIcon />
                    </a>
                  ) : (
                    <span
                      className="action-icon-btn disabled"
                      data-tooltip="Demo en producción no disponible"
                      aria-label={`Demo no disponible para ${item.title}`}
                      aria-disabled="true"
                    >
                      <LinkIcon />
                    </span>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>,
    document.body,
  );
}