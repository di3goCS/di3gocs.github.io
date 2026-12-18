"use client";

import { createContext, useContext, useLayoutEffect, useState } from "react";

export type Language = "pt" | "en";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("pt");

  useLayoutEffect(() => {
    const saved = localStorage.getItem("language");
    const next = saved === "en" ? "en" : "pt";
    setLanguageState(next);
    document.documentElement.lang = next === "pt" ? "pt-BR" : "en";
    document.body.style.visibility = "visible";
  }, []);

  function setLanguage(next: Language) {
    setLanguageState(next);
    localStorage.setItem("language", next);
    document.documentElement.lang = next === "pt" ? "pt-BR" : "en";
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
