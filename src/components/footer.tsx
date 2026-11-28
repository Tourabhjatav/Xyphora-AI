"use client"

import Link from "next/link"
import { Mail } from "lucide-react"
import { Logo } from "./logo"
import { contactEmail } from "@/lib/site"

const quickLinks = [
  { name: "Services", href: "/#services" },
  { name: "Process", href: "/#process" },
  { name: "Industries", href: "/#industries" },
  { name: "Tech Stack", href: "/#tech" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
  { name: "Privacy Policy", href: "/privacy" },
]

const servicesList = [
  { name: "Custom Business Websites", href: "/#services" },
  { name: "Full-Stack Web Apps & SaaS", href: "/#services" },
  { name: "Mobile App Development", href: "/#services" },
  { name: "AI Chatbots & Copilots", href: "/#services" },
  { name: "Workflow & API Automation", href: "/#services" },
]

export function Footer() {
  return (
    <footer className="section-deferred py-16 border-t border-border bg-card/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <Logo size="sm" />
              <span className="font-display text-lg font-bold tracking-tight text-foreground">
                Xyphora AI
              </span>
            </div>
            <p className="text-muted-foreground mb-5 max-w-md text-sm leading-relaxed">
              We engineer ultra-fast websites, custom full-stack web applications, and tailored AI systems designed for clarity, performance, and scale.
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="h-4 w-4 text-primary" />
              <span>{contactEmail}</span>
            </a>
          </div>

          <div>
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-foreground mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-foreground mb-4">
              Capabilities
            </h3>
            <ul className="space-y-2.5">
              {servicesList.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-muted-foreground text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} Xyphora AI. All rights reserved.</p>
          <p className="font-mono text-xs text-muted-foreground">Web Engineering &amp; Applied AI</p>
        </div>
      </div>
    </footer>
  )
}
