"use client"

import React from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { portfolioData } from "@/data/portfolio"
import { useLanguage } from "@/context/LanguageContext"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
}

export function Skills() {
  const { t } = useLanguage()
  
  const categories = Array.from(new Set(portfolioData.skills.map((s) => s.category)))

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4 font-mono">
            <span className="text-cyan-500">02.</span> {t("skills.title")}
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-card border border-border p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-bold mb-6 font-mono text-cyan-500 border-b border-border pb-2">
                {t(`skills.categories.${category}`)}
              </h3>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {portfolioData.skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <motion.div key={skill.name} variants={itemVariants}>
                      <Badge 
                        variant="secondary" 
                        className="px-3 py-1 text-sm font-medium hover:bg-cyan-500 hover:text-white transition-colors cursor-default"
                      >
                        {skill.name}
                      </Badge>
                    </motion.div>
                  ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
