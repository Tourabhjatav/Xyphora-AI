"use client"

import Link from "next/link"
import { m } from "framer-motion"
import {
  ShoppingBag,
  Stethoscope,
  GraduationCap,
  Building2,
  UtensilsCrossed,
  Plane,
  Car,
  HeartPulse,
  Landmark,
  Gamepad2,
  ArrowUpRight,
} from "lucide-react"
import { cardReveal, fadeUp, sectionHeader, staggerContainer, viewportOnce } from "@/lib/animations"

const industries = [
  {
    icon: ShoppingBag,
    title: "E-Commerce & Retail",
    description: "Custom headless storefronts, instant product filtering, and frictionless checkout.",
    aiFeature: "Smart Search & RAG Chatbots",
    webSolution: "Headless Storefront",
  },
  {
    icon: Stethoscope,
    title: "Healthcare & Clinics",
    description: "Secure patient portals, appointment scheduling, and guided inquiry workflows.",
    aiFeature: "Triage & FAQ Assistants",
    webSolution: "Patient Portal",
  },
  {
    icon: GraduationCap,
    title: "Education & EdTech",
    description: "Interactive learning management systems, student dashboards, and course platforms.",
    aiFeature: "AI Study Assistants",
    webSolution: "Custom LMS",
  },
  {
    icon: Building2,
    title: "Real Estate & Housing",
    description: "Property listing portals, MLS/IDX integrations, interactive maps, and lead routing.",
    aiFeature: "Lead Qualification Bot",
    webSolution: "MLS/IDX Portal",
  },
  {
    icon: UtensilsCrossed,
    title: "Hospitality & Dining",
    description: "Direct online ordering engines, dynamic digital menus, and table reservations.",
    aiFeature: "Order & Booking AI",
    webSolution: "Direct Ordering App",
  },
  {
    icon: Plane,
    title: "Travel & Tourism",
    description: "Itinerary planners, multi-currency booking engines, and customer trip portals.",
    aiFeature: "Itinerary Copilot",
    webSolution: "Booking Engine",
  },
  {
    icon: Car,
    title: "Automotive & Logistics",
    description: "Live vehicle inventory systems, finance calculators, and service scheduling.",
    aiFeature: "Inventory Finder AI",
    webSolution: "Inventory System",
  },
  {
    icon: HeartPulse,
    title: "Fitness & Wellness",
    description: "Subscription member apps, class schedules, and client progress dashboards.",
    aiFeature: "Plan Generator AI",
    webSolution: "Member SaaS Portal",
  },
  {
    icon: Landmark,
    title: "Finance & Legal",
    description: "Encrypted client document vaults, calculators, and compliance onboarding.",
    aiFeature: "Document Search AI",
    webSolution: "Encrypted Vault",
  },
  {
    icon: Gamepad2,
    title: "SaaS & Digital Products",
    description: "High-converting product websites, developer docs, and customer web consoles.",
    aiFeature: "In-App AI Copilot",
    webSolution: "SaaS Web Console",
  },
]

export function IndustriesSection() {
  return (
    <section id="industries" aria-labelledby="industries-heading" className="section-deferred py-24 lg:py-28 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={sectionHeader}
            className="max-w-2xl"
          >
            <m.p variants={fadeUp} className="font-mono text-xs font-semibold uppercase tracking-wider text-primary mb-3">
              Domain Experience
            </m.p>
            <m.h2 id="industries-heading" variants={fadeUp} className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-foreground">
              Engineered for your industry.
            </m.h2>
            <m.p variants={fadeUp} className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed">
              We tailor data models, UI workflows, and AI integrations to the operational realities of your sector.
            </m.p>
          </m.div>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline shrink-0"
          >
            <span>Request a custom proposal</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
        >
          {industries.map((industry) => {
            const Icon = industry.icon
            return (
              <m.article
                key={industry.title}
                variants={cardReveal}
                className="studio-card flex flex-col justify-between rounded-xl border border-border bg-card p-5"
              >
                <div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-foreground mb-4">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-sm font-bold text-foreground">
                    {industry.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                    {industry.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-border space-y-1 text-[11px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-muted-foreground">WEB</span>
                    <span className="font-medium text-foreground truncate">{industry.webSolution}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-primary">AI</span>
                    <span className="font-medium text-muted-foreground truncate">{industry.aiFeature}</span>
                  </div>
                </div>
              </m.article>
            )
          })}
        </m.div>
      </div>
    </section>
  )
}
