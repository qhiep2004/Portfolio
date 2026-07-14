"use client";

import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { useLanguage } from "@/context/LanguageContext";

interface CVModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CVModal({ isOpen, onOpenChange }: CVModalProps) {
  const { t } = useLanguage();

  return (
    <Dialog 
      open={isOpen} 
      onOpenChange={onOpenChange}
      className="max-w-[95vw] w-[95vw] md:max-w-[90vw] md:w-[90vw] h-[90vh] flex flex-col p-0"
    >
      <div className="flex flex-col h-full w-full">
        <DialogHeader className="p-4 md:p-6 border-b border-border mb-0">
          <DialogTitle className="text-xl md:text-2xl font-mono">{t("hero.viewCv")}</DialogTitle>
        </DialogHeader>
        <div className="flex-1 w-full bg-muted/30">
          <iframe
            src="/resume.pdf#toolbar=0"
            className="w-full h-full border-0"
            title="Curriculum Vitae"
          />
        </div>
      </div>
    </Dialog>
  );
}
