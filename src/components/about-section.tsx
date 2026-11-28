"use client"

import Link from "next/link"
import { m } from "framer-motion"
import { Check, ArrowUpRight, Code2, Database, Workflow, Globe, Layers, ShieldCheck, Cpu } from "lucide-react"
import { fadeInLeft, fadeInRight, viewportOnce } from "@/lib/animations"

const webArchitectureStack = [
  { name: "Next.js 16 + React 19", icon: Layers, desc: "Server Components & Edge" },
  { name: "TypeScript 5", icon: Code2, desc: "Strict Type Safety" },
  { name: "PostgreSQL & Redis", icon: Database, desc: "High-Performance Data" },
  { name: "Global Edge Hosting", icon: ShieldCheck, desc: "Sub-Second Latency" },
]

const aiStack = [
  { name: "OpenAI GPT-4o", icon: Cpu, desc: "Reasoning & Chat Logic" },
  { name: "Claude Sonnet", icon: Code2, desc: "Deep Analysis & Code" },
  { name: "LangChain / RAG", icon: Workflow, desc: "Knowledge Vector DBs" },
  { name: "Custom API Connectors", icon: Globe, desc: "Seamless Webhooks" },
]

const coreCompetencies = [
  "Bespoke Business Websites",
  "Full-Stack Web Apps & SaaS",
  "Mobile Application Portals",
  "AI Chatbots & Semantic Copilots",
  "Workflow & API Automations",
  "Core Web Vitals & SEO Perfection",
]

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-deferred py-24 lg:py-28 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <m.div
            initial="hidden"
            whileInView="visible"
            variants={fadeInLeft}
            viewport={viewportOnce}
            className="space-y-6"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              About Xyphora AI
            </p>
            <h2 id="about-heading" className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.12] tracking-[-0.025em] text-foreground">
              Your web engineering &amp; digital product partner.
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-[56ch]">
              Xyphora AI designs and engineers bespoke websites, full-stack web applications, SaaS dashboards, and AI integrations built for long-term scale.
            </p>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-[58ch]">
              We focus on clean Next.js architecture, strict TypeScript reliability, accessible responsive UX, and practical AI workflows that solve real operational problems.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {coreCompetencies.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-foreground">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <Link
                href="/#contact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <span>Discuss your project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </m.div>

          <m.div
            initial="hidden"
            whileInView="visible"
            variants={fadeInRight}
            viewport={viewportOnce}
            className="space-y-7"
          >
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3.5">
                Modern Web Architecture
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {webArchitectureStack.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.name}
                      className="studio-card rounded-xl border border-border bg-card p-4"
                    >
                      <Icon className="w-5 h-5 text-primary mb-2.5" />
                      <h4 className="font-semibold text-sm text-foreground">{item.name}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3.5">
                AI &amp; Automation Frameworks
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {aiStack.map((tech) => {
                  const Icon = tech.icon
                  return (
                    <div
                      key={tech.name}
                      className="studio-card rounded-xl border border-border bg-card p-4"
                    >
                      <Icon className="w-5 h-5 text-primary mb-2.5" />
                      <h4 className="font-semibold text-sm text-foreground">{tech.name}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{tech.desc}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  )
}
