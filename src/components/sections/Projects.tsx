"use client"

import React from "react"
import { motion } from "framer-motion"
import { ExternalLink, Users, Briefcase, ListChecks } from "lucide-react"
import { FaGithub } from "react-icons/fa"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { portfolioData } from "@/data/portfolio"
import { useLanguage } from "@/context/LanguageContext"

export function Projects() {
  const { lang, t } = useLanguage()

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4 font-mono">
            <span className="text-cyan-500">03.</span> {t("projects.title")}
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full flex flex-col overflow-hidden border-border bg-card/50 backdrop-blur-sm group hover:border-cyan-500/50 transition-all duration-300">
                <CardHeader className="relative p-0 overflow-hidden aspect-video bg-muted flex items-center justify-center">
                  {project.image ? (
                    <img 
                      src={project.image} 
                      alt={project.title[lang]} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <Briefcase size={48} className="opacity-20" />
                      <span className="text-xs font-mono uppercase tracking-widest opacity-50">{project.techStack[0]}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-cyan-900/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </CardHeader>
                <CardContent className="flex-1 p-6 flex flex-col">
                  <div className="mb-4">
                    <CardTitle className="text-2xl font-bold group-hover:text-cyan-500 transition-colors">
                      {project.title[lang]}
                    </CardTitle>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 mb-6 text-sm text-muted-foreground font-mono">
                    <div className="flex items-center gap-1.5">
                      <Briefcase size={14} className="text-cyan-500" />
                      <span>{project.role[lang]}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users size={14} className="text-purple-500" />
                      <span>{project.teamSize} {t("projects.teamSize")}</span>
                    </div>
                  </div>

                  <CardDescription className="text-foreground/80 text-base leading-relaxed mb-6">
                    {project.description[lang]}
                  </CardDescription>

                  <div className="space-y-4 mb-6">
                    <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-cyan-500/80">
                      <ListChecks size={16} /> {t("projects.responsibilities")}
                    </h4>
                    <ul className="text-sm space-y-2 text-muted-foreground list-disc list-inside marker:text-cyan-500">
                      {project.responsibilities[lang].map((resp, i) => (
                        <li key={i}>{resp}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="secondary" className="bg-muted font-mono hover:bg-cyan-500/10 hover:text-cyan-500">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-auto flex gap-2">
                    {project.githubUrl && (
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white font-bold h-11 rounded-xl transition-all active:scale-95 shadow-lg border border-zinc-600 ring-1 ring-zinc-600/50"
                      >
                        <FaGithub size={18} />
                        {t("projects.viewCode")}
                      </a>
                    )}
                    {project.liveUrl && (
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white font-bold h-11 rounded-xl transition-all active:scale-95 shadow-lg shadow-cyan-500/20"
                      >
                        <ExternalLink size={18} />
                        {t("projects.liveDemo")}
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
