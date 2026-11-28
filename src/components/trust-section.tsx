"use client"

import { Gauge, LayoutDashboard, SearchCheck, ShieldCheck } from "lucide-react"

const trustItems = [
  {
    icon: LayoutDashboard,
    title: "Custom UI Systems",
    description: "Tailored layouts, clear typography, and accessible interactions built without bloated templates.",
  },
  {
    icon: SearchCheck,
    title: "Technical SEO Ready",
    description: "Semantic HTML, structured Schema.org JSON-LD, and clean metadata for reliable indexing.",
  },
  {
    icon: Gauge,
    title: "Sub-Second Speed",
    description: "Code-split Next.js bundles, deferred below-the-fold rendering, and optimized Core Web Vitals.",
  },
  {
    icon: ShieldCheck,
    title: "Hardened Security",
    description: "Strict TypeScript, CSP headers, rate-limited endpoints, and bot-protected forms.",
  },
]

export function TrustSection() {
  return (
    <section aria-label="Engineering standards" className="border-y border-border bg-card/50">
      <div className="mx-auto grid max-w-7xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
        {trustItems.map((item) => {
          const Icon = item.icon
          return (
            <div key={item.title} className="px-6 py-7 lg:py-8">
              <div className="flex items-center gap-2.5 text-foreground font-semibold text-sm">
                <Icon className="h-4 w-4 text-primary shrink-0" />
                <h3>{item.title}</h3>
              </div>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
