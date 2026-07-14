"use client"

import React from "react"
import Link from "next/link"
import { FaGithub, FaFacebook } from "react-icons/fa"
import { Mail, Phone } from "lucide-react"
import { portfolioData } from "@/data/portfolio"
import { useLanguage } from "@/context/LanguageContext"

export function Footer() {
  const { lang, t } = useLanguage()

  const navItems = [
    { name: t("nav.home"), href: "#hero" },
    { name: t("nav.about"), href: "#about" },
    { name: t("nav.skills"), href: "#skills" },
    { name: t("nav.projects"), href: "#projects" },
    { name: t("nav.contact"), href: "#contact" },
  ]

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          <div className="space-y-4">
            <Link 
              href="#hero" 
              className="font-mono text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-500 tracking-tighter"
            >
              {`<${portfolioData.name.split(' ').pop()} />`}
            </Link>
            <p className="text-muted-foreground max-w-xs">
              {portfolioData.bio[lang].substring(0, 100)}...
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 font-mono uppercase tracking-wider">{t("nav.about")}</h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-muted-foreground hover:text-cyan-500 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 font-mono uppercase tracking-wider">{t("nav.contact")}</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail size={18} className="text-cyan-500" />
                <span>{portfolioData.contact.email}</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone size={18} className="text-purple-500" />
                <span>{portfolioData.contact.phone}</span>
              </li>
              <li className="flex items-center gap-4 pt-2">
                <a 
                  href={portfolioData.contact.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-2 bg-muted rounded-full hover:bg-cyan-500 hover:text-white transition-colors"
                >
                  <FaGithub size={20} />
                </a>
                <a 
                  href={portfolioData.contact.facebook} 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-2 bg-muted rounded-full hover:bg-cyan-500 hover:text-white transition-colors"
                >
                  <FaFacebook size={20} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} {portfolioData.name}. {t("footer.rights")}</p>
          <div className="flex gap-6">
            <span>{portfolioData.title[lang]}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
