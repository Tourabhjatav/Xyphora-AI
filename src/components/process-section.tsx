"use client"

import { m } from "framer-motion"
import { Compass, Palette, Code2, ShieldCheck, Rocket, Check } from "lucide-react"
import { cardReveal, fadeUp, sectionHeader, staggerContainer, viewportOnce } from "@/lib/animations"

const steps = [
  {
    icon: Compass,
    step: "01",
    title: "Discovery & Architecture",
    description:
      "We define project goals, user journeys, data schemas, and system boundaries before writing a single line of code.",
    duration: "Week 1",
    deliverables: ["Technical Blueprint", "Data Schema", "Milestone Plan"],
  },
  {
    icon: Palette,
    step: "02",
    title: "UI/UX & Design System",
    description:
      "We design a cohesive visual system with typography tokens, light/dark themes, and interactive component states.",
    duration: "Week 1 to 2",
    deliverables: ["Design Tokens", "Interactive Prototype", "Signoff"],
  },
  {
    icon: Code2,
    step: "03",
    title: "Full-Stack Sprint Build",
    description:
      "We build in weekly milestones using Next.js, React 19, and TypeScript with live staging links for continuous review.",
    duration: "Week 2 to 5",
    deliverables: ["Staging Previews", "Modular Code", "API Integrations"],
  },
  {
    icon: ShieldCheck,
    step: "04",
    title: "QA & Performance Audit",
    description:
      "Cross-browser testing, WCAG accessibility checks, rate-limiting verification, and Core Web Vitals optimization.",
    duration: "Week 5 to 6",
    deliverables: ["Lighthouse 99+ Audit", "Security Review", "Responsive QA"],
  },
  {
    icon: Rocket,
    step: "05",
    title: "Deployment & Scaling",
    description:
      "Global edge deployment with custom DNS, SSL, CI/CD automation, and ongoing post-launch engineering support.",
    duration: "Ongoing",
    deliverables: ["Edge Deployment", "CI/CD Pipeline", "Warranty Support"],
  },
]

export function ProcessSection() {
  return (
    <section id="process" aria-labelledby="process-heading" className="section-deferred py-24 lg:py-28 border-t border-border bg-card/35">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={sectionHeader}
          className="max-w-2xl mb-14"
        >
          <m.p variants={fadeUp} className="font-mono text-xs font-semibold uppercase tracking-wider text-primary mb-3">
            Engineering Lifecycle
          </m.p>
          <m.h2 id="process-heading" variants={fadeUp} className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-foreground">
            From technical blueprint to global edge launch.
          </m.h2>
          <m.p variants={fadeUp} className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed">
            A transparent, milestone-driven build process with live staging previews at every stage.
          </m.p>
        </m.div>

        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5"
        >
          {steps.map((item) => {
            const Icon = item.icon
            return (
              <m.article
                key={item.step}
                variants={cardReveal}
                className="studio-card flex flex-col justify-between rounded-2xl border border-border bg-card p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="font-mono text-sm font-bold text-primary">{item.step}</span>
                    <span className="font-mono text-[11px] text-muted-foreground rounded-md bg-muted px-2 py-0.5">
                      {item.duration}
                    </span>
                  </div>
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-base font-bold text-foreground tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <ul className="mt-5 space-y-1.5 pt-4 border-t border-border">
                  {item.deliverables.map((deliverable) => (
                    <li key={deliverable} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Check className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </m.article>
            )
          })}
        </m.div>
      </div>
    </section>
  )
}
