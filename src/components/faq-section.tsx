"use client"

import { useState } from "react"
import Link from "next/link"
import { m, AnimatePresence } from "framer-motion"
import { ChevronDown, ArrowUpRight, Clock, ShieldCheck, Code2, Globe } from "lucide-react"
import { fadeUp, sectionHeader, viewportOnce } from "@/lib/animations"

const faqCategories = [
  {
    icon: Globe,
    title: "Web Engineering & Architecture",
    faqs: [
      {
        q: "Why do you build custom Next.js websites instead of WordPress or templates?",
        a: "Custom Next.js & React builds deliver sub-second page loads, stronger security with zero vulnerable plugins, full design control, and 99+ Lighthouse performance scores.",
      },
      {
        q: "Will my website look great and load fast on all mobile devices?",
        a: "Yes. Every website and web application we engineer is built mobile-first with fluid responsive grids, optimized asset streaming, and accessible interactions.",
      },
      {
        q: "Do you include search engine optimization in website builds?",
        a: "Yes. All web builds include semantic HTML5 structure, OpenGraph metadata, Schema.org JSON-LD structured data, XML sitemaps, and Core Web Vitals optimization.",
      },
    ],
  },
  {
    icon: Code2,
    title: "AI Integration & Full-Stack Apps",
    faqs: [
      {
        q: "How do custom AI chatbots and assistants work on my website?",
        a: "We connect OpenAI or Claude models with your company documentation through Retrieval-Augmented Generation to answer questions, qualify leads, and route inquiries 24/7.",
      },
      {
        q: "Can you build custom SaaS platforms, portals, and dashboards?",
        a: "Yes. We engineer full-stack web applications with authentication, role-based permissions, PostgreSQL databases, real-time sync, and payment integrations.",
      },
      {
        q: "Can you integrate our existing APIs, CRM, or payment systems?",
        a: "Yes. We integrate Stripe, HubSpot, Supabase, Salesforce, custom REST or GraphQL endpoints, and automated webhook pipelines into your web product.",
      },
    ],
  },
  {
    icon: Clock,
    title: "Timelines & Agile Sprints",
    faqs: [
      {
        q: "How long does a website or web app project take?",
        a: "A business website takes 2 to 4 weeks. Full-stack web applications and custom SaaS portals take 4 to 8 weeks depending on scope.",
      },
      {
        q: "Will I be able to see progress while you build?",
        a: "Yes. We work in weekly sprints and share private staging preview links so you can test features live and give feedback at every milestone.",
      },
      {
        q: "Can you accommodate expedited launch deadlines?",
        a: "Yes. For urgent product launches or time-sensitive releases, we offer dedicated acceleration sprints to deliver on tight schedules.",
      },
    ],
  },
  {
    icon: ShieldCheck,
    title: "Pricing, Hosting & Support",
    faqs: [
      {
        q: "How does your pricing and payment structure work?",
        a: "We offer transparent, fixed-scope milestone pricing divided into clear deliverables, such as 50% upfront and 50% upon final staging signoff.",
      },
      {
        q: "Where will my website or app be hosted?",
        a: "We deploy to high-availability global edge networks such as Vercel, AWS, or your organization's cloud infrastructure with automated SSL and CI/CD.",
      },
      {
        q: "Do you provide warranty and ongoing maintenance after launch?",
        a: "Yes. Every build includes a post-launch warranty period for technical adjustments and performance monitoring, with optional ongoing maintenance plans.",
      },
    ],
  },
]

export function FAQSection() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    "0-0": true,
  })

  const toggleItem = (categoryIndex: number, faqIndex: number) => {
    const key = `${categoryIndex}-${faqIndex}`
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <section id="faq" aria-labelledby="faq-heading" className="section-deferred py-24 lg:py-28 border-t border-border bg-card/35">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={sectionHeader}
          className="mb-14"
        >
          <m.p variants={fadeUp} className="font-mono text-xs font-semibold uppercase tracking-wider text-primary mb-3">
            FAQ
          </m.p>
          <m.h2 id="faq-heading" variants={fadeUp} className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-foreground">
            Frequently asked questions.
          </m.h2>
          <m.p variants={fadeUp} className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed">
            Everything you need to know about our engineering process, tech stack, timelines, and support.
          </m.p>
        </m.div>

        <div className="space-y-10">
          {faqCategories.map((category, categoryIndex) => {
            const Icon = category.icon
            return (
              <div key={category.title}>
                <div className="flex items-center gap-2.5 mb-4">
                  <Icon className="w-4 h-4 text-primary shrink-0" />
                  <h3 className="font-display font-bold text-base text-foreground">{category.title}</h3>
                </div>

                <div className="space-y-2.5">
                  {category.faqs.map((faq, faqIndex) => {
                    const key = `${categoryIndex}-${faqIndex}`
                    const isOpen = !!openItems[key]
                    const contentId = `faq-content-${categoryIndex}-${faqIndex}`
                    const buttonId = `faq-btn-${categoryIndex}-${faqIndex}`

                    return (
                      <div
                        key={faq.q}
                        className="rounded-xl bg-card border border-border overflow-hidden"
                      >
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={contentId}
                          onClick={() => toggleItem(categoryIndex, faqIndex)}
                          className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-muted/40 transition-colors"
                        >
                          <span className="font-semibold text-sm sm:text-base pr-4 text-foreground">{faq.q}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <m.div
                              id={contentId}
                              role="region"
                              aria-labelledby={buttonId}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2, ease: "easeOut" }}
                            >
                              <div className="px-4 sm:px-5 pb-5 text-muted-foreground text-sm leading-relaxed border-t border-border/60 pt-3">
                                {faq.a}
                              </div>
                            </m.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 sm:p-7">
          <div>
            <h3 className="font-display font-bold text-lg text-foreground">Have a specific technical question?</h3>
            <p className="text-muted-foreground text-sm mt-1">
              Reach out directly to our engineering team for a clear answer.
            </p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Get in touch
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
