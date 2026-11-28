"use client"

import { useState } from "react"
import Link from "next/link"
import { m, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Check, Cpu, Globe2, Layers } from "lucide-react"

const proofPoints = [
  "Sub-second page loads & 99+ Lighthouse",
  "Custom UI systems built without bloat",
  "Strict TypeScript & Next.js architecture",
  "Tailored AI workflows & RAG search",
]

const blueprintTabs = [
  {
    id: "websites",
    label: "Business Websites",
    icon: Globe2,
    tag: "Next.js 16 / Edge SSR",
    title: "Conversion-engineered corporate & product sites",
    summary:
      "Fast, accessible marketing and product websites with clean typographic hierarchy, structured Schema.org SEO, and fluid interactions.",
    metrics: [
      { label: "Lighthouse Performance", value: "99 / 100", width: "99%" },
      { label: "First Contentful Paint", value: "0.38s", width: "95%" },
      { label: "Technical SEO & Schema", value: "100%", width: "100%" },
    ],
    deliverables: ["Custom Design System", "Semantic HTML & JSON-LD", "Global Edge Caching"],
  },
  {
    id: "apps",
    label: "Web Apps & Portals",
    icon: Layers,
    tag: "Full-Stack SaaS",
    title: "Client portals, internal tools & SaaS dashboards",
    summary:
      "Reliable full-stack applications with role-based permissions, real-time data views, and clean API integrations built for daily operations.",
    metrics: [
      { label: "Production Uptime", value: "99.99%", width: "100%" },
      { label: "Median API Latency", value: "42ms", width: "94%" },
      { label: "Type Safety Coverage", value: "100%", width: "100%" },
    ],
    deliverables: ["Auth & Role Permissions", "PostgreSQL / Redis", "Clean Component API"],
  },
  {
    id: "ai",
    label: "AI Copilots",
    icon: Cpu,
    tag: "RAG & Automation",
    title: "Domain-grounded AI assistants & workflow automation",
    summary:
      "Custom AI chatbots and internal copilots connected to your documentation, CRM, and databases to answer questions and qualify leads 24/7.",
    metrics: [
      { label: "First Token Latency", value: "< 0.9s", width: "92%" },
      { label: "Query Resolution", value: "85%+", width: "86%" },
      { label: "Availability", value: "24 / 7", width: "100%" },
    ],
    deliverables: ["Vector Knowledge Base", "Lead Capture Routing", "Guardrailed Responses"],
  },
]

export function HeroSection() {
  const [activeTab, setActiveTab] = useState(blueprintTabs[0].id)
  const current = blueprintTabs.find((t) => t.id === activeTab) ?? blueprintTabs[0]

  return (
    <section id="home" aria-labelledby="hero-heading" className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden">
      {/* Crisp static architectural grid with radial mask */}
      <div
        className="pointer-events-none absolute inset-0 architectural-grid [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_55%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Headline & Direct Actions */}
          <div className="min-w-0 space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-medium text-muted-foreground shadow-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>Web Engineering &amp; Applied AI Studio</span>
            </div>

            <h1 id="hero-heading" className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold leading-[1.08] tracking-[-0.03em] text-foreground max-w-2xl">
              Websites and software engineered for clarity, speed, and growth.
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-[58ch] leading-relaxed">
              Xyphora AI designs and builds custom business websites, full-stack web applications, and practical AI copilots. Every system is engineered from scratch for sub-second load times, clean visual hierarchy, and long-term maintainability.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <Link
                href="/#contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm sm:text-base font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
              >
                Start your project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#services"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-card px-6 text-sm sm:text-base font-medium text-foreground hover:bg-muted transition-colors"
              >
                Explore capabilities
              </Link>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-2 max-w-xl">
              {proofPoints.map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Interactive Architecture Blueprint Panel */}
          <div className="min-w-0">
            <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-sm">
              {/* Interactive Tab Switcher */}
              <div
                role="tablist"
                aria-label="Engineering capabilities"
                className="grid grid-cols-3 gap-1.5 rounded-xl bg-muted p-1 mb-6"
              >
                {blueprintTabs.map((tab) => {
                  const isActive = activeTab === tab.id
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center justify-center gap-1.5 rounded-lg py-2 px-2.5 text-xs font-semibold transition-all ${
                        isActive
                          ? "bg-card text-foreground shadow-xs border border-border/60"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{tab.label}</span>
                    </button>
                  )
                })}
              </div>

              <AnimatePresence mode="wait">
                <m.div
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5"
                >
                  <div>
                    <span className="inline-block font-mono text-[11px] font-medium text-primary mb-2">
                      {current.tag}
                    </span>
                    <p className="font-display text-lg sm:text-xl font-bold text-foreground tracking-tight">
                      {current.title}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {current.summary}
                    </p>
                  </div>

                  {/* Metrics */}
                  <div className="space-y-3 rounded-xl border border-border bg-background/60 p-4">
                    {current.metrics.map((metric) => (
                      <div key={metric.label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground font-medium">{metric.label}</span>
                          <span className="font-mono font-semibold tabular-nums text-foreground">
                            {metric.value}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                          <m.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            style={{ width: metric.width, transformOrigin: "left center" }}
                            className="h-full rounded-full bg-primary"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Deliverables */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {current.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-border bg-muted/50 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
