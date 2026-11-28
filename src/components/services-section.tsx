"use client"

import Link from "next/link"
import { m } from "framer-motion"
import { Globe, Smartphone, Brain, Code2, ArrowUpRight, Check, ShoppingBag, Workflow } from "lucide-react"
import { cardReveal, fadeUp, sectionHeader, staggerContainer, viewportOnce } from "@/lib/animations"

const flagshipServices = [
  {
    icon: Globe,
    title: "High-Performance Business Websites",
    description:
      "Tailored Next.js corporate websites and product landing pages built with custom UI systems, clear copywriting, technical SEO, and sub-second load times.",
    features: ["Custom UI/UX Design", "Conversion-Focused Hierarchy", "Schema.org & Technical SEO", "Global Edge Delivery"],
    tag: "Next.js 16 + Tailwind v4",
  },
  {
    icon: Code2,
    title: "Full-Stack Web Apps & SaaS",
    description:
      "Interactive customer portals, scalable SaaS platforms, and internal dashboards with real-time sync, role-based auth, and maintainable TypeScript architecture.",
    features: ["Dashboards & Client Portals", "Role-Based Authentication", "PostgreSQL / MongoDB / Redis", "Low-Latency API Contracts"],
    tag: "React 19 + TypeScript",
  },
]

const specializedServices = [
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Responsive mobile applications and customer portals engineered for fluid gestures, offline support, and retention.",
    features: ["iOS & Android", "Offline Sync", "Native-Feel UX"],
    tag: "Mobile-First",
  },
  {
    icon: Brain,
    title: "AI Chatbots & Copilots",
    description: "Context-aware AI assistants and RAG knowledge bases that answer questions, qualify leads, and automate support 24/7.",
    features: ["RAG Retrieval", "Lead Qualification", "OpenAI & Claude"],
    tag: "AI & Vector Search",
  },
  {
    icon: Workflow,
    title: "Workflow & API Automation",
    description: "Connect CRM systems, payment gateways, notification webhooks, and automated document pipelines to eliminate manual work.",
    features: ["CRM Pipelines", "Webhook Orchestration", "Doc Sync"],
    tag: "Automation",
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce Storefronts",
    description: "Fast headless storefronts and checkout workflows designed for instant product filtering and frictionless purchasing.",
    features: ["Stripe Checkout", "Instant Search", "Account Portals"],
    tag: "Headless Commerce",
  },
]

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-deferred py-24 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={sectionHeader}
          className="max-w-2xl mb-14"
        >
          <m.p variants={fadeUp} className="font-mono text-xs font-semibold uppercase tracking-wider text-primary mb-3">
            Capabilities
          </m.p>
          <m.h2 id="services-heading" variants={fadeUp} className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-foreground">
            Websites, web apps, and applied AI.
          </m.h2>
          <m.p variants={fadeUp} className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed">
            Every engagement combines disciplined visual design with full-stack engineering and practical AI automation.
          </m.p>
        </m.div>

        {/* Flagship 2-column row */}
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6"
        >
          {flagshipServices.map((service) => {
            const Icon = service.icon
            return (
              <m.article
                key={service.title}
                variants={cardReveal}
                className="studio-card flex flex-col justify-between rounded-2xl border border-border bg-card p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground rounded-md border border-border bg-muted/40 px-2.5 py-1">
                      {service.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-5 border-t border-border">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </m.article>
            )
          })}
        </m.div>

        {/* Specialized 4-column row */}
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6"
        >
          {specializedServices.map((service) => {
            const Icon = service.icon
            return (
              <m.article
                key={service.title}
                variants={cardReveal}
                className="studio-card flex flex-col justify-between rounded-2xl border border-border bg-card p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] text-muted-foreground">{service.tag}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-border">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-md bg-muted/70 px-2 py-1 text-[11px] font-medium text-muted-foreground"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </m.article>
            )
          })}
        </m.div>

        {/* Clean Consultation Strip */}
        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="max-w-xl">
            <h3 className="font-display text-lg sm:text-xl font-bold text-foreground">
              Have a specific architecture or product scope in mind?
            </h3>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Book a free technical discovery call. We will review your requirements and map out a clear build plan.
            </p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Discuss your specs
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
