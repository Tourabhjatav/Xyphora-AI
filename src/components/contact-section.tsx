"use client"

import { useState } from "react"
import { m } from "framer-motion"
import { Mail, Clock, Send, Loader2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { fadeInLeft, fadeInRight, viewportOnce } from "@/lib/animations"
import { contactEmail } from "@/lib/site"

const projectTypes = [
  "High-performance business website",
  "Custom web app / customer portal",
  "AI chatbot or knowledge assistant",
  "Workflow & API automation pipeline",
]

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" })
  const [hasConsented, setHasConsented] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState("")
  const [isSuccess, setIsSuccess] = useState<boolean | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!hasConsented) {
      setIsSuccess(false)
      setStatusMessage("Please confirm consent to process your information under the DPDP Act before submitting.")
      return
    }

    setIsSubmitting(true)
    setStatusMessage("")
    setIsSuccess(null)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          message: formData.message,
          source: "Website Contact Form",
          consent: true,
          botcheck: "",
        }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setIsSuccess(true)
        setStatusMessage(
          data.message || "Thank you! Your message has been sent. We will reply within 24 hours."
        )
        setFormData({ name: "", email: "", company: "", message: "" })
        setHasConsented(false)
      } else {
        setIsSuccess(false)
        setStatusMessage(data.error || "Failed to send message. Please check your information and try again.")
      }
    } catch (error) {
      console.error("Failed to send message:", error)
      setIsSuccess(false)
      setStatusMessage(`Something went wrong. Please try again or email us directly at ${contactEmail}.`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-deferred py-24 lg:py-28 border-t border-border bg-card/35">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <m.div
            initial="hidden"
            whileInView="visible"
            variants={fadeInLeft}
            viewport={viewportOnce}
            className="space-y-8"
          >
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                Start a Project
              </p>
              <h2 id="contact-heading" className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-foreground">
                Start with a clear blueprint.
              </h2>
              <p className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed max-w-[54ch]">
                Share your project goals, timeline, and technical requirements. We will reply with an actionable architectural roadmap within 24 business hours.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-border bg-card p-5">
                <Mail className="w-5 h-5 text-primary mb-3" />
                <h3 className="font-semibold text-sm text-foreground">Direct Email</h3>
                <a
                  href={`mailto:${contactEmail}`}
                  className="mt-1 block text-sm text-muted-foreground hover:text-primary transition-colors break-all"
                >
                  {contactEmail}
                </a>
              </div>

              <div className="rounded-xl border border-border bg-card p-5">
                <Clock className="w-5 h-5 text-primary mb-3" />
                <h3 className="font-semibold text-sm text-foreground">Response SLA</h3>
                <p className="mt-1 text-sm text-muted-foreground">Within 24 business hours</p>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-display font-bold text-sm text-foreground mb-3.5">
                Common Project Scopes
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {projectTypes.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </m.div>

          <m.div initial="hidden" whileInView="visible" variants={fadeInRight} viewport={viewportOnce}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-5 shadow-sm"
            >
              <div className="border-b border-border pb-4">
                <h3 className="font-display font-bold text-lg text-foreground">
                  Request a project consultation
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Tell us what you are building and how we can help.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-foreground mb-1.5">
                    Full name <span className="text-primary">*</span>
                  </label>
                  <Input
                    id="contact-name"
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-foreground mb-1.5">
                    Work email <span className="text-primary">*</span>
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="jane@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-company" className="block text-xs font-semibold text-foreground mb-1.5">
                  Company or project name
                </label>
                <Input
                  id="contact-company"
                  placeholder="Acme Corp, optional"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-foreground mb-1.5">
                  Project scope &amp; timeline <span className="text-primary">*</span>
                </label>
                <Textarea
                  id="contact-message"
                  placeholder="Tell us about the website or web app you want to build, key features, and target launch date..."
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-muted/50 border border-border">
                <input
                  type="checkbox"
                  id="dpdp-contact-consent"
                  checked={hasConsented}
                  onChange={(e) => setHasConsented(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-border text-primary focus:ring-primary cursor-pointer accent-primary"
                  required
                />
                <label
                  htmlFor="dpdp-contact-consent"
                  className="text-xs text-muted-foreground leading-relaxed cursor-pointer select-none"
                >
                  I consent to Xyphora AI collecting and processing my contact details for project evaluation under the{" "}
                  <a
                    href="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-medium underline hover:text-primary/80"
                  >
                    DPDP Act 2023 &amp; Privacy Policy
                  </a>
                  .
                </label>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full h-11 rounded-lg font-semibold"
                disabled={isSubmitting || !hasConsented}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                    Sending message...
                  </>
                ) : (
                  <>
                    Send message
                    <Send className="ml-2 w-4 h-4" />
                  </>
                )}
              </Button>

              {statusMessage && (
                <div
                  role="status"
                  className={`rounded-xl px-4 py-3 text-sm font-medium border ${
                    isSuccess
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400"
                      : "bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400"
                  }`}
                >
                  {statusMessage}
                </div>
              )}
            </form>
          </m.div>
        </div>
      </div>
    </section>
  )
}
