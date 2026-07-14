"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { ModeToggle } from "@/components/mode-toggle"
import { LanguageToggle } from "@/components/LanguageToggle"
import { useLanguage } from "@/context/LanguageContext"
import { portfolioData } from "@/data/portfolio"

export function Navbar() {
  const { lang, t } = useLanguage()
  const [activeSection, setActiveSection] = useState("hero")
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { name: t("nav.home"), href: "#hero", id: "hero" },
    { name: t("nav.about"), href: "#about", id: "about" },
    { name: t("nav.skills"), href: "#skills", id: "skills" },
    { name: t("nav.projects"), href: "#projects", id: "projects" },
    { name: t("nav.experience"), href: "#experience", id: "experience" },
    { name: t("nav.contact"), href: "#contact", id: "contact" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      const sections = ["hero", "about", "skills", "projects", "experience", "contact"]
      let currentSection = sections[0]
      
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100) {
            currentSection = section
          }
        }
      }
      setActiveSection(currentSection)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link 
          href="#hero" 
          className="font-mono text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-500 tracking-tighter"
        >
          {`<${portfolioData.name.split(' ').pop()} />`}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          <ul className="flex gap-6">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={`text-sm font-medium transition-colors hover:text-cyan-500 ${
                    activeSection === item.id
                      ? "text-cyan-500"
                      : "text-muted-foreground"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3 ml-4">
            <LanguageToggle />
            <ModeToggle />
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex lg:hidden items-center gap-4">
          <LanguageToggle />
          <ModeToggle />
          <button
            className="text-foreground focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-md border-b border-border shadow-lg">
          <ul className="flex flex-col py-4">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={`block px-6 py-3 text-sm font-medium ${
                    activeSection === item.id
                      ? "text-cyan-500 bg-muted/50"
                      : "text-muted-foreground hover:bg-muted"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
