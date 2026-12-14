// src/components/LanguageToggle/LanguageToggle.jsx
import React from "react";
import { useLanguage } from "../../context/useLanguage";
import "./LanguageToggle.scss";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="lang-toggle"
      role="group"
      aria-label={
        language === "es" ? "Selector de idioma" : "Language selector"
      }
    >
      <button
        type="button"
        className={`lang-btn ${language === "es" ? "active" : ""}`}
        aria-pressed={language === "es"}
        aria-label="Español"
        onClick={() => setLanguage("es")}
      >
        ES
      </button>
      <span className="lang-divider" aria-hidden="true">
        /
      </span>
      <button
        type="button"
        className={`lang-btn ${language === "en" ? "active" : ""}`}
        aria-pressed={language === "en"}
        aria-label="English"
        onClick={() => setLanguage("en")}
      >
        EN
      </button>
    </div>
  );
}