"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import Typewriter from "typewriter-effect"
import { Download, Eye, ChevronDown } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { portfolioData } from "@/data/portfolio"
import { useLanguage } from "@/context/LanguageContext"
import { CVModal } from "@/components/CVModal"

export function Hero() {
  const { lang, t } = useLanguage()
  const [isCVModalOpen, setIsCVModalOpen] = useState(false)

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Dynamic Animated Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" />
        <div className="absolute top-0 -right-40 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-40 left-20 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000" />
      </div>

      <div className="container px-4 md:px-6 relative z-10 flex flex-col items-center justify-center text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span className="px-4 py-2 rounded-full bg-muted border border-border text-base font-medium mb-6 inline-block">
            {t("hero.welcome")}
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4">
            {t("hero.hi")} <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">{portfolioData.name}</span>
          </h1>
          <div className="text-xl md:text-3xl font-mono text-muted-foreground h-10 flex items-center justify-center">
            <Typewriter
              options={{
                strings: [
                  "Software Engineer",
                  "Full-Stack Developer",
                  lang === "en" ? "React & Next.js Enthusiast" : "Đam mê React & Next.js",
                  lang === "en" ? "Problem Solver" : "Người giải quyết vấn đề",
                ],
                autoStart: true,
                loop: true,
                delay: 50,
                deleteSpeed: 30,
              }}
            />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-[800px] text-muted-foreground md:text-lg mb-8 leading-relaxed"
        >
          {portfolioData.bio[lang]}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#projects" className={buttonVariants({ size: "lg", className: "rounded-full bg-zinc-800 hover:bg-zinc-700 text-white ring-1 ring-zinc-600 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100 font-medium" })}>
            {t("hero.viewWork")}
          </a>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsCVModalOpen(true)}
              className={buttonVariants({ variant: "outline", size: "lg", className: "rounded-full border-border bg-background/50 backdrop-blur-sm" })}
            >
              <Eye className="mr-2 h-4 w-4" /> {t("hero.viewCv")}
            </button>
            <a 
              href={portfolioData.resumeUrl} 
              download="NguyenThietDo-CV.pdf"
              className={buttonVariants({ variant: "outline", size: "lg", className: "rounded-full border-border bg-background/50 backdrop-blur-sm" })}
            >
              <Download className="mr-2 h-4 w-4" /> {t("hero.downloadCv")}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-10 animate-bounce cursor-pointer flex justify-center text-muted-foreground hover:text-cyan-500 w-full"
          onClick={() => {
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          <ChevronDown size={32} />
        </motion.div>
      </div>

      <CVModal isOpen={isCVModalOpen} onOpenChange={setIsCVModalOpen} />

      <style jsx global>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  )
}
