"use client"

import { m } from "framer-motion"
import { Brain, Code2, Cloud, Layers } from "lucide-react"
import { cardReveal, fadeUp, sectionHeader, viewportOnce } from "@/lib/animations"

const stackCategories = [
  {
    icon: Layers,
    title: "Frontend & UI Architecture",
    subtitle: "Responsive layouts, design tokens & smooth motion",
    items: [
      { name: "React 19", desc: "Concurrent UI rendering" },
      { name: "Tailwind CSS v4", desc: "Design token system" },
      { name: "Framer Motion", desc: "Tree-shaken LazyMotion" },
      { name: "Radix / Shadcn", desc: "Accessible primitives" },
      { name: "Lucide & SVG", desc: "Crisp vector icons" },
      { name: "Canvas & WebGL", desc: "Interactive visuals" },
    ],
  },
  {
    icon: Code2,
    title: "Full-Stack & Backend Systems",
    subtitle: "Type-safe APIs, relational databases & caching",
    items: [
      { name: "Next.js 16", desc: "App Router & RSC" },
      { name: "TypeScript 5.x", desc: "Strict end-to-end types" },
      { name: "Node.js / Bun", desc: "Fast server runtimes" },
      { name: "PostgreSQL & Prisma", desc: "Relational data layer" },
      { name: "Redis / Upstash", desc: "Rate-limiting & cache" },
      { name: "REST & GraphQL", desc: "Clean API contracts" },
    ],
  },
  {
    icon: Brain,
    title: "AI Models & Vector Search",
    subtitle: "LLM orchestration, semantic search & RAG",
    items: [
      { name: "OpenAI GPT-4o", desc: "Reasoning & chat" },
      { name: "Claude Sonnet", desc: "Analysis & workflows" },
      { name: "LangChain / LlamaIndex", desc: "RAG pipelines" },
      { name: "Pinecone / Qdrant", desc: "Vector retrieval" },
      { name: "Ollama / Local LLMs", desc: "Private inference" },
      { name: "Embeddings API", desc: "Semantic indexing" },
    ],
  },
  {
    icon: Cloud,
    title: "Cloud & Edge Delivery",
    subtitle: "Zero-downtime deployments & automated CI/CD",
    items: [
      { name: "Vercel Edge", desc: "Global CDN & serverless" },
      { name: "AWS Cloud", desc: "S3, Lambda & CloudFront" },
      { name: "Docker", desc: "Reproducible containers" },
      { name: "GitHub Actions", desc: "Automated QA & CI/CD" },
    ],
  },
]

const benchmarks = [
  { metric: "100%", label: "Strict TypeScript Coverage" },
  { metric: "<0.4s", label: "Edge TTFB Latency" },
  { metric: "99+", label: "Lighthouse Performance" },
  { metric: "24/7", label: "Production Monitoring" },
]

export function TechStackSection() {
  return (
    <section id="tech" aria-labelledby="tech-heading" className="section-deferred py-24 lg:py-28 border-t border-border bg-card/35">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={sectionHeader}
          className="max-w-2xl mb-14"
        >
          <m.p variants={fadeUp} className="font-mono text-xs font-semibold uppercase tracking-wider text-primary mb-3">
            Technology Stack
          </m.p>
          <m.h2 id="tech-heading" variants={fadeUp} className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-foreground">
            Built on modern, proven web standards.
          </m.h2>
          <m.p variants={fadeUp} className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed">
            A curated stack chosen for runtime speed, strict type-safety, and long-term maintainability.
          </m.p>
        </m.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {stackCategories.map((category) => {
            const Icon = category.icon
            return (
              <m.div
                key={category.title}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                variants={cardReveal}
                className="rounded-2xl border border-border bg-card p-6 sm:p-7"
              >
                <div className="flex items-center gap-3.5 mb-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground">{category.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">{category.subtitle}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {category.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="rounded-xl border border-border/70 bg-background/60 p-3 hover:border-primary/40 transition-colors"
                    >
                      <p className="text-sm font-semibold text-foreground">{tech.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{tech.desc}</p>
                    </div>
                  ))}
                </div>
              </m.div>
            )
          })}
        </div>

        {/* Bottom Benchmark Strip */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border rounded-2xl border border-border bg-card">
          {benchmarks.map((item) => (
            <div key={item.label} className="p-5 sm:p-6 text-center">
              <p className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-primary">
                {item.metric}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground font-medium">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
