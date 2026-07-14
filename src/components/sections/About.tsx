"use client"

import React from "react"
import { motion } from "framer-motion"
import { GraduationCap, MapPin, User, Calendar, BookOpen, Trophy, Mail, Phone } from "lucide-react"
import { portfolioData } from "@/data/portfolio"
import { useLanguage } from "@/context/LanguageContext"

export function About() {
  const { lang, t } = useLanguage()

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4 font-mono">
            <span className="text-cyan-500">01.</span> {t("about.title")}
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-purple-500 rounded-2xl transform translate-x-4 translate-y-4 -z-10 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-300" />
              <img
                src={portfolioData.avatar}
                alt={portfolioData.name}
                className="rounded-2xl w-[300px] h-[300px] lg:w-[400px] lg:h-[400px] object-cover border border-border bg-card shadow-xl transition-transform duration-300 group-hover:-translate-x-2 group-hover:-translate-y-2"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4 font-mono">
              {t("about.hi")} <span className="text-cyan-500">{portfolioData.name}</span>
            </h3>
            <p className="text-muted-foreground mb-10 text-lg leading-relaxed">
              {portfolioData.bio[lang]}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-10 pb-8 border-b border-border/50">
              <div className="flex items-center gap-3">
                <Calendar className="text-cyan-500 shrink-0" size={18} />
                <span className="font-mono text-sm text-muted-foreground w-32 shrink-0">{t("about.personal.dob")}:</span>
                <span className="font-medium text-sm">{portfolioData.personal.dob}</span>
              </div>
              <div className="flex items-center gap-3">
                <User className="text-purple-500 shrink-0" size={18} />
                <span className="font-mono text-sm text-muted-foreground w-32 shrink-0">{t("about.personal.gender")}:</span>
                <span className="font-medium text-sm">{portfolioData.personal.gender[lang]}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="text-pink-500 shrink-0" size={18} />
                <span className="font-mono text-sm text-muted-foreground w-32 shrink-0">{t("about.personal.hometown")}:</span>
                <span className="font-medium text-sm">{portfolioData.personal.hometown[lang]}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="text-blue-500 shrink-0" size={18} />
                <span className="font-mono text-sm text-muted-foreground w-32 shrink-0">{t("about.personal.location")}:</span>
                <span className="font-medium text-sm">{portfolioData.personal.currentLocation[lang]}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-orange-500 shrink-0" size={18} />
                <span className="font-mono text-sm text-muted-foreground w-32 shrink-0">{t("about.personal.email")}:</span>
                <a href={`mailto:${portfolioData.personal.email}`} className="font-medium text-sm hover:text-cyan-500 transition-colors">
                  {portfolioData.personal.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-green-500 shrink-0" size={18} />
                <span className="font-mono text-sm text-muted-foreground w-32 shrink-0">{t("about.personal.phone")}:</span>
                <a href={`tel:${portfolioData.personal.phone}`} className="font-medium text-sm hover:text-cyan-500 transition-colors">
                  {portfolioData.personal.phone}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="flex items-center gap-4 bg-muted/30 p-4 rounded-xl border border-border">
                  <div className="p-3 bg-card border border-border rounded-full text-cyan-500">
                    <User size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{portfolioData.title[lang]}</h4>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">{t("about.role")}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-muted/30 p-4 rounded-xl border border-border">
                  <div className="p-3 bg-card border border-border rounded-full text-purple-500">
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{portfolioData.education.university[lang]}</h4>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">{t("about.education")}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 bg-muted/30 p-4 rounded-xl border border-border">
                  <div className="p-3 bg-card border border-border rounded-full text-pink-500">
                    <BookOpen size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{portfolioData.education.major[lang]}</h4>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">{t("about.major")}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-muted/30 p-4 rounded-xl border border-border">
                  <div className="p-3 bg-card border border-border rounded-full text-yellow-500">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{portfolioData.education.year}</h4>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">{t("about.year")}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {portfolioData.education.gpa && (
              <div className="mt-4 flex items-center gap-4 bg-muted/30 p-4 rounded-xl border border-border">
                <div className="p-3 bg-card border border-border rounded-full text-green-500">
                  <Trophy size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">{portfolioData.education.gpa}</h4>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">{t("about.gpa")}</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
