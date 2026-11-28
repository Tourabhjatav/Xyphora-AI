"use client"

import { m } from "framer-motion"
import { Zap, Code2, Cpu, ShieldCheck, Check } from "lucide-react"
import { cardReveal, fadeUp, sectionHeader, staggerContainer, viewportOnce } from "@/lib/animations"

const features = [
  {
    icon: Zap,
    title: "Sub-Second Performance",
    description:
      "Next.js edge rendering, code-split bundles, and asset optimization engineered for 99+ Lighthouse scores.",
  },
  {
    icon: Code2,
    title: "Clean Modular Code",
    description:
      "Strict TypeScript, reusable React components, and maintainable architecture without technical debt.",
  },
  {
    icon: Cpu,
    title: "Practical AI Features",
    description:
      "Custom conversational copilots, semantic RAG search, and automated workflows integrated into your product.",
  },
  {
    icon: ShieldCheck,
    title: "Direct Engineering Access",
    description:
      "Collaborate directly with the engineers building your software through weekly staging previews.",
  },
]

const standards = [
  "Mobile-first responsive design across all viewports",
  "Semantic HTML & Schema.org structured data for SEO",
  "Rate-limited APIs, CSP headers & bot protection",
  "Automated CI/CD deployment pipelines on Vercel or AWS",
]

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" aria-labelledby="why-choose-us-heading" className="section-deferred py-24 lg:py-28 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={sectionHeader}
          className="max-w-2xl mb-14"
        >
          <m.p variants={fadeUp} className="font-mono text-xs font-semibold uppercase tracking-wider text-primary mb-3">
            Engineering Standards
          </m.p>
          <m.h2 id="why-choose-us-heading" variants={fadeUp} className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-foreground">
            Why build with Xyphora AI.
          </m.h2>
          <m.p variants={fadeUp} className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed">
            Disciplined visual design paired with full-stack engineering and measurable performance guarantees.
          </m.p>
        </m.div>

        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <m.article
                key={feature.title}
                variants={cardReveal}
                className="studio-card rounded-2xl border border-border bg-card p-6"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </m.article>
            )
          })}
        </m.div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3.5 rounded-2xl border border-border bg-card/70 p-6">
          {standards.map((standard) => (
            <div key={standard} className="flex items-center gap-2.5 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-primary shrink-0" />
              <span>{standard}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
