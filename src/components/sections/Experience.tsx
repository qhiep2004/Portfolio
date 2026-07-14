"use client"

import React from "react"
import { motion } from "framer-motion"
import { Briefcase } from "lucide-react"
import { portfolioData } from "@/data/portfolio"
import { useLanguage } from "@/context/LanguageContext"

export function Experience() {
  const { lang, t } = useLanguage()

  if (!portfolioData.experience || portfolioData.experience.length === 0) {
    return null
  }

  return (
    <section id="experience" className="py-20 bg-muted/20">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4 font-mono">
            <span className="text-cyan-500">04.</span> {t("experience.title")}
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative border-l border-muted-foreground/30 pl-8 ml-4 space-y-12">
            {portfolioData.experience.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true, margin: "-100px" }}
                className="relative"
              >
                <div className="absolute -left-[45px] top-1 bg-background border-2 border-cyan-500 rounded-full p-1 z-10">
                  <Briefcase size={16} className="text-cyan-500" />
                </div>
                
                <div className="bg-card/50 hover:bg-card border border-border rounded-xl p-6 shadow-sm transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-bold font-mono text-foreground">{exp.role[lang]}</h3>
                      <h4 className="text-lg text-purple-500 font-medium">{exp.company}</h4>
                    </div>
                    <span className="text-sm text-cyan-500 bg-cyan-500/10 px-3 py-1 rounded-full w-fit whitespace-nowrap">
                      {exp.date}
                    </span>
                  </div>
                  
                  <ul className="space-y-2 mt-4 text-muted-foreground">
                    {exp.description[lang].map((desc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-cyan-500 mt-1.5 leading-none">▹</span>
                        <span className="leading-relaxed">{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
