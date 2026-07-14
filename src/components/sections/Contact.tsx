"use client"

import React from "react"
import { motion } from "framer-motion"
import { Mail, Send, Phone } from "lucide-react"
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { portfolioData } from "@/data/portfolio"
import { useLanguage } from "@/context/LanguageContext"

export function Contact() {
  const { lang, t } = useLanguage()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(lang === "en" ? "Message feature is a demo function!" : "Tính năng gửi tin nhắn đang được thử nghiệm!")
  }

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4 font-mono">
            <span className="text-pink-500">05.</span> {t("contact.title")}
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4">{t("contact.subtitle")}</h3>
            <p className="text-muted-foreground mb-8 text-lg">
              {lang === "en" 
                ? "I'm always open to new opportunities, collaborations, or just a chat. Feel free to reach out to me through this form or my social links!"
                : "Tôi luôn sẵn sàng cho những cơ hội mới, sự hợp tác hoặc chỉ đơn giản là trò chuyện. Đừng ngần ngại liên hệ với tôi qua biểu mẫu này hoặc các liên kết mạng xã hội!"}
            </p>
            
            <div className="flex flex-col gap-4">
              {portfolioData.contact.email && (
                <a 
                  href={`mailto:${portfolioData.contact.email}`} 
                  className="flex items-center gap-4 text-muted-foreground hover:text-cyan-500 transition-colors group"
                >
                  <div className="p-3 bg-muted rounded-full text-foreground group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                    <Mail size={24} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-widest font-mono opacity-50">Email</span>
                    <span className="font-medium">{portfolioData.contact.email}</span>
                  </div>
                </a>
              )}
              {portfolioData.contact.phone && (
                <a 
                  href={`tel:${portfolioData.contact.phone}`} 
                  className="flex items-center gap-4 text-muted-foreground hover:text-green-500 transition-colors group"
                >
                  <div className="p-3 bg-muted rounded-full text-foreground group-hover:bg-green-500 group-hover:text-white transition-colors">
                    <Phone size={24} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-widest font-mono opacity-50">{t("contact.phone")}</span>
                    <span className="font-medium">{portfolioData.contact.phone}</span>
                  </div>
                </a>
              )}
              {portfolioData.contact.github && (
                <a 
                  href={portfolioData.contact.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-4 text-muted-foreground hover:text-purple-500 transition-colors group"
                >
                  <div className="p-3 bg-muted rounded-full text-foreground group-hover:bg-purple-500 group-hover:text-white transition-colors">
                    <FaGithub size={24} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-widest font-mono opacity-50">GitHub</span>
                    <span className="font-medium">Nguyen-Thiet-Do</span>
                  </div>
                </a>
              )}
              {portfolioData.contact.facebook && (
                <a 
                  href={portfolioData.contact.facebook} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-4 text-muted-foreground hover:text-blue-500 transition-colors group"
                >
                  <div className="p-3 bg-muted rounded-full text-foreground group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <FaFacebook size={24} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-widest font-mono opacity-50">Facebook</span>
                    <span className="font-medium">TiDii.Tw1</span>
                  </div>
                </a>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-6 bg-card border border-border p-8 rounded-2xl shadow-sm">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">{t("contact.name")}</label>
                <Input id="name" placeholder={lang === "en" ? "Your Name" : "Tên của bạn"} required className="bg-background/50 border-border" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">{t("contact.email")}</label>
                <Input id="email" type="email" placeholder="email@example.com" required className="bg-background/50 border-border" />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">{t("contact.message")}</label>
                <Textarea id="message" placeholder={lang === "en" ? "How can I help you?" : "Tôi có thể giúp gì cho bạn?"} rows={5} required className="bg-background/50 border-border resize-none" />
              </div>
              <Button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white border-0 hover:opacity-90 font-bold h-12 rounded-xl transition-all hover:scale-[1.02]">
                <Send className="w-4 h-4 mr-2" /> {t("contact.send")}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
