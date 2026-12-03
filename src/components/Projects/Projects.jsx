// src/components/Projects/Projects.jsx
import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "../../context/useLanguage";
import { projectsData } from "../../data/projectsData";
import LabModal from "./LabModal";
import ProjectMediaFrame from "./ProjectMediaFrame";
import "./Projects.scss";

gsap.registerPlugin(ScrollTrigger);

const GithubIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="12"
    height="12"
    stroke="currentColor"
    strokeWidth="1.8"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    shapeRendering="geometricPrecision"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="12"
    height="12"
    stroke="currentColor"
    strokeWidth="1.8"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    shapeRendering="geometricPrecision"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

const Projects = ({ lenis }) => {
  const { t } = useLanguage();
  const [isLabOpen, setIsLabOpen] = useState(false);

  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const progressBarContainerRef = useRef(null);
  const progressBarRef = useRef(null);
  const indicesContainerRef = useRef(null);
  const labTriggerRef = useRef(null);
  const labBtnRef = useRef(null);

  // Refs para la flecha guía caligráfica
  const labArrowContainerRef = useRef(null);
  const labArrowPathRef = useRef(null);
  const labArrowHeadRef = useRef(null);

  const cardsRef = useRef([]);
  const indicesRef = useRef([]);
  const tlRef = useRef(null);

  useGSAP(
    () => {
      const cards = cardsRef.current;
      const indices = indicesRef.current;
      const mm = gsap.matchMedia();

      gsap.set(
        [
          progressBarContainerRef.current,
          indicesContainerRef.current,
          labTriggerRef.current,
          labArrowContainerRef.current,
        ],
        {
          autoAlpha: 0,
        },
      );

      // Preparación inicial del trazo SVG para animarlo por strokeDashoffset
      if (labArrowPathRef.current && labArrowHeadRef.current) {
        const pathLength = labArrowPathRef.current.getTotalLength();
        const headLength = labArrowHeadRef.current.getTotalLength();

        gsap.set(labArrowPathRef.current, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });
        gsap.set(labArrowHeadRef.current, {
          strokeDasharray: headLength,
          strokeDashoffset: headLength,
          autoAlpha: 0, // Evita que el stroke-linecap="round" asome como un punto rojo antes de tiempo
        });
      }

      gsap.set(headerRef.current, {
        xPercent: -50,
        yPercent: -50,
        top: "50%",
        left: "50%",
        y: "50vh",
        scale: 1,
        opacity: 0,
      });

      projectsData.forEach((data, i) => {
        if (cards[i]) {
          gsap.set(cards[i], {
            xPercent: -50,
            yPercent: -50,
            x: 0,
            y: 0,
            top: "150%",
            rotation: data.rotation,
            force3D: false,
          });
        }
      });

      mm.add(
        {
          isMobile: "(max-width: 900px)",
          isDesktop: "(min-width: 901px)",
        },
        (context) => {
          const { isMobile } = context.conditions;

          gsap.to(headerRef.current, {
            y: isMobile ? -280 : 0,
            scale: 0.5,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 85%",
              end: "center 50%",
              scrub: 1,
            },
          });
        },
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=4500",
          pin: true,
          scrub: 1,
        },
      });

      tlRef.current = tl;

      projectsData.forEach((data, index) => {
        const positionTime = index === 0 ? 0 : "+=0.5";
        const card = cards[index];
        const indexItem = indices[index];

        tl.to(
          card,
          {
            top: "50%",
            rotation: data.endRotation,
            duration: 3,
            ease: "power2.out",
            force3D: false,
          },
          positionTime,
        );

        tl.addLabel("card-" + index);

        if (index === 0) {
          tl.to(
            [
              progressBarContainerRef.current,
              indicesContainerRef.current,
              labTriggerRef.current,
            ],
            {
              autoAlpha: 1,
              duration: 1,
            },
            "<",
          );
        }

        const progressPercentage = ((index + 1) / projectsData.length) * 100;
        tl.to(
          progressBarRef.current,
          {
            height: `${progressPercentage}%`,
            backgroundColor: data.color,
            duration: 3,
          },
          "<",
        );

        tl.to(indices, { opacity: 0.25, duration: 0.5 }, "<");
        tl.to(
          ".index-text-p",
          { textDecoration: "line-through", duration: 0.1 },
          "<",
        );

        if (indexItem) {
          const currentTexts = indexItem.querySelectorAll("p");
          tl.to(currentTexts, { textDecoration: "none", duration: 0.1 }, "<");
          tl.to(
            indexItem,
            {
              opacity: 1,
              color: data.color,
              duration: 0.5,
            },
            "<",
          );
        }

        // Al finalizar la última card (EXP. 04), dibujamos la flecha hacia LAB & EXP
        if (index === projectsData.length - 1) {
          tl.set(labArrowContainerRef.current, { autoAlpha: 1 }, "+=0.25")
            .to(labArrowPathRef.current, {
              strokeDashoffset: 0,
              duration: 2.6,
              ease: "power1.inOut",
            })
            .set(labArrowHeadRef.current, { autoAlpha: 1 }, "-=0.25")
            .to(
              labArrowHeadRef.current,
              {
                strokeDashoffset: 0,
                duration: 0.75,
                ease: "power2.out",
              },
              "<",
            )
            .to(
              labBtnRef.current,
              {
                borderColor: "rgba(248, 59, 59, 0.7)",
                boxShadow: "0 0 22px rgba(248, 59, 59, 0.28)",
                scale: 1.04,
                duration: 0.5,
                yoyo: true,
                repeat: 1,
                ease: "power2.out",
              },
              "-=0.25",
            );
        }
      });

      tl.to({}, { duration: 1.2 });

      tl.to(
        [
          progressBarContainerRef.current,
          indicesContainerRef.current,
          labTriggerRef.current,
          labArrowContainerRef.current,
        ],
        {
          autoAlpha: 0,
          duration: 1,
          ease: "power1.in",
        },
      );
    },
    { scope: containerRef },
  );

  const handleIndexClick = (index) => {
    if (!tlRef.current || !lenis) return;
    const labelName = "card-" + index;
    const targetScroll = tlRef.current.scrollTrigger.labelToScroll(labelName);
    if (targetScroll !== undefined) {
      lenis.scrollTo(targetScroll, { duration: 2, lock: true, force: true });
    }
  };

  const getProjectDesc = (id) => {
    switch (id) {
      case 1:
        return t.projects.descriptions.nuevamente;
      case 2:
        return t.projects.descriptions.mentis;
      case 3:
        return t.projects.descriptions.wordScroll;
      case 4:
        return t.projects.descriptions.qualityTrack;
      default:
        return "";
    }
  };

  return (
    <section
      className="projects-section pinned"
      ref={containerRef}
      id="projects"
    >
      <div className="sticky-header" ref={headerRef}>
        <h1>{t.projects.sectionTitle}</h1>
      </div>

      <div className="progress-bar" ref={progressBarContainerRef}>
        <div className="progress" ref={progressBarRef}></div>
      </div>

      <div className="indices" ref={indicesContainerRef}>
        {projectsData.map((item, i) => (
          <div
            className="index"
            key={item.id}
            ref={(el) => (indicesRef.current[i] = el)}
            onClick={() => handleIndexClick(i)}
          >
            <p className="index-text-p index-num">{item.number}</p>
            <p className="index-text-p index-title">
              {item.title} {item.highlight}
            </p>
          </div>
        ))}
      </div>

      {/* FLECHA CALIGRÁFICA DE GUÍA HACIA LAB & EXP */}
      <div
        className="lab-guide-arrow"
        ref={labArrowContainerRef}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          shapeRendering="geometricPrecision"
        >
          {/* Trazo con rulo circular amplio y salida diagonal limpia hacia el botón */}
          <path
            ref={labArrowPathRef}
            d="M 8 176 C 34 118, 114 114, 108 156 C 103 188, 62 182, 66 144 C 71 96, 132 54, 188 26"
            stroke="var(--accent-color)"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Punta de flecha larga, aguda y estilizada */}
          <path
            ref={labArrowHeadRef}
            d="M 164 23 L 190 25 L 176 47"
            stroke="var(--accent-color)"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="lab-trigger-wrapper" ref={labTriggerRef}>
        <button
          type="button"
          className="lab-trigger-btn"
          ref={labBtnRef}
          onClick={() => setIsLabOpen(true)}
          aria-label={
            t.projects.labTriggerAria ||
            "Abrir galería de experimentos y laboratorio"
          }
        >
          <span className="dot"></span>
          <span className="text">{t.projects.labTrigger || "LAB & EXP"}</span>
          <span className="arrow">↗</span>
        </button>
      </div>

      {projectsData.map((item, i) => (
        <div
          className="card"
          key={item.id}
          ref={(el) => (cardsRef.current[i] = el)}
          style={{
            backgroundColor: item.bgColor,
            "--card-border": item.borderColor,
          }}
        >
          <div className="card-top-bar">
            <span className="card-badge" style={{ color: item.color }}>
              EXP. {item.number}
            </span>
            <div className="card-links">
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="action-link"
              >
                {t.projects.viewCode} <GithubIcon />
              </a>
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="action-link highlight"
                style={{
                  "--link-stroke": item.color,
                  color: item.color,
                }}
              >
                {t.projects.viewLive} <LinkIcon />
              </a>
            </div>
          </div>

          <div className="card-body">
            <div className="card-info">
              <h2 className="project-title" style={{ color: item.color }}>
                {item.title} <span>{item.highlight}</span>
              </h2>
              <p className="project-description">{getProjectDesc(item.id)}</p>
            </div>

            <div className="card-media">
              <ProjectMediaFrame
                image={item.image}
                title={`${item.title} ${item.highlight}`}
                color={item.color}
              />
            </div>
          </div>

          <div className="card-footer">
            <div className="tags-list">
              {item.tags.map((tag, tagIdx) => (
                <span
                  key={tagIdx}
                  className="project-tag"
                  style={{ "--tag-border": item.borderColor }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}

      <div className="section-glow-bridge"></div>

      <LabModal
        isOpen={isLabOpen}
        onClose={() => setIsLabOpen(false)}
        lenis={lenis}
      />
    </section>
  );
};

export default Projects;