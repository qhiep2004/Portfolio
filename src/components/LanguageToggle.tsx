"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "./ui/button";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-1 bg-muted/50 p-1 rounded-full border border-border">
      <Button
        variant={lang === "en" ? "default" : "ghost"}
        size="sm"
        className={`rounded-full px-3 h-8 text-xs transition-all duration-200 ${
          lang === "en" ? "bg-cyan-600 hover:bg-cyan-700 shadow-sm" : ""
        }`}
        onClick={() => setLang("en")}
      >
        EN
      </Button>
      <Button
        variant={lang === "vi" ? "default" : "ghost"}
        size="sm"
        className={`rounded-full px-3 h-8 text-xs transition-all duration-200 ${
          lang === "vi" ? "bg-cyan-600 hover:bg-cyan-700 shadow-sm" : ""
        }`}
        onClick={() => setLang("vi")}
      >
        VI
      </Button>
    </div>
  );
}
