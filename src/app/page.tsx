import type { Metadata } from "next"
import { HomePageClient } from "@/components/home-page-client"
import { contactEmail, siteUrl } from "@/lib/site"

export const metadata: Metadata = {
  title: "Xyphora AI | Custom Web Development & AI Engineering",
  description: "Xyphora AI builds fast business websites, full-stack SaaS web applications, and custom AI assistants in Next.js and TypeScript.",
  keywords: [
    "custom website development",
    "web application development",
    "Next.js web development agency",
    "full stack web development",
    "custom web engineering",
    "AI chatbot engineering",
    "SaaS dashboard development",
    "responsive UI UX design",
    "business workflow automation",
    "customer portal development",
    "TypeScript React developers",
    "high performance websites",
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Xyphora AI | Custom Web Development & AI Engineering",
    description: "Fast business websites, custom web applications, SaaS dashboards, and AI chatbots built in Next.js and TypeScript.",
    url: siteUrl,
    siteName: "Xyphora AI",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Xyphora AI | Custom Web Development & AI Engineering",
    description: "Fast business websites, custom web applications, SaaS dashboards, and AI chatbots built in Next.js and TypeScript.",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      "name": "Xyphora AI",
      "alternateName": ["Xyphora", "XyphoraAI"],
      "url": siteUrl,
      "description": "Custom business websites, full-stack web applications, SaaS portals, and AI assistant engineering in Next.js and TypeScript.",
      "inLanguage": "en-US",
      "publisher": {
        "@id": `${siteUrl}/#organization`
      }
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      "url": siteUrl,
      "name": "Xyphora AI | Custom Web Development & AI Engineering",
      "description": "Xyphora AI builds fast business websites, full-stack SaaS web applications, and custom AI assistants in Next.js and TypeScript.",
      "isPartOf": {
        "@id": `${siteUrl}/#website`
      },
      "about": {
        "@id": `${siteUrl}/#organization`
      },
      "breadcrumb": {
        "@id": `${siteUrl}/#breadcrumb`
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": `${siteUrl}/opengraph-image`,
        "width": 1200,
        "height": 630
      },
      "inLanguage": "en-US",
      "dateModified": "2026-11-28"
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      "name": "Xyphora AI",
      "url": siteUrl,
      "logo": {
        "@type": "ImageObject",
        "url": `${siteUrl}/logo.png`,
        "width": 512,
        "height": 512
      },
      "image": `${siteUrl}/opengraph-image`,
      "email": contactEmail,
      "description": "Xyphora AI designs and builds custom business websites, full-stack web applications, SaaS portals, and AI workflows.",
      "areaServed": {
        "@type": "AdministrativeArea",
        "name": "Worldwide"
      },
      "knowsAbout": [
        "Next.js",
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "Full-Stack Web Development",
        "SaaS Architecture",
        "AI Chatbots & Copilots",
        "Retrieval-Augmented Generation",
        "PostgreSQL",
        "REST APIs & GraphQL",
        "Core Web Vitals Optimization"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer support",
        "email": contactEmail,
        "availableLanguage": ["English"]
      }
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      "name": "Xyphora AI Web Engineering Services",
      "url": siteUrl,
      "image": `${siteUrl}/opengraph-image`,
      "email": contactEmail,
      "priceRange": "$$$",
      "areaServed": "Worldwide",
      "provider": {
        "@id": `${siteUrl}/#organization`
      },
      "serviceType": [
        "Custom Website Development",
        "Full-Stack Web Applications & SaaS",
        "Mobile Application Development",
        "AI Chatbot & Copilot Engineering",
        "Workflow & API Automation",
        "E-Commerce Storefronts"
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Xyphora AI Software Engineering Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "High-Performance Business Websites",
              "description": "Responsive, SEO-ready Next.js corporate websites and landing pages with sub-second page loads."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Full-Stack Web Apps & SaaS",
              "description": "Interactive customer portals, role-based dashboards, and scalable SaaS platforms in TypeScript."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Mobile App Development",
              "description": "Responsive mobile applications and customer portals engineered for offline support and retention."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "AI Chatbots & Copilots",
              "description": "Custom RAG knowledge-base chatbots and AI assistants that qualify leads and automate support 24/7."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Workflow & API Automation",
              "description": "Automated webhook pipelines, CRM sync, document processing, and third-party API integrations."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "E-Commerce Storefronts",
              "description": "Fast headless storefronts, instant product filtering, and Stripe checkout workflows."
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": `${siteUrl}/#services` },
        { "@type": "ListItem", "position": 3, "name": "Process", "item": `${siteUrl}/#process` },
        { "@type": "ListItem", "position": 4, "name": "Industries", "item": `${siteUrl}/#industries` },
        { "@type": "ListItem", "position": 5, "name": "Tech Stack", "item": `${siteUrl}/#tech` },
        { "@type": "ListItem", "position": 6, "name": "Why Us", "item": `${siteUrl}/#why-choose-us` },
        { "@type": "ListItem", "position": 7, "name": "FAQ", "item": `${siteUrl}/#faq` },
        { "@type": "ListItem", "position": 8, "name": "About", "item": `${siteUrl}/#about` },
        { "@type": "ListItem", "position": 9, "name": "Contact", "item": `${siteUrl}/#contact` }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why do you build custom Next.js websites instead of WordPress or templates?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Custom Next.js & React builds deliver sub-second page loads, stronger security with zero vulnerable plugins, full design control, and 99+ Lighthouse performance scores."
          }
        },
        {
          "@type": "Question",
          "name": "Will my website look great and load fast on all mobile devices?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Every website and web application we engineer is built mobile-first with fluid responsive grids, optimized asset streaming, and accessible interactions."
          }
        },
        {
          "@type": "Question",
          "name": "Do you include search engine optimization in website builds?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. All web builds include semantic HTML5 structure, OpenGraph metadata, Schema.org JSON-LD structured data, XML sitemaps, and Core Web Vitals optimization."
          }
        },
        {
          "@type": "Question",
          "name": "How do custom AI chatbots and assistants work on my website?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We connect OpenAI or Claude models with your company documentation through Retrieval-Augmented Generation to answer questions, qualify leads, and route inquiries 24/7."
          }
        },
        {
          "@type": "Question",
          "name": "Can you build custom SaaS platforms, portals, and dashboards?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We engineer full-stack web applications with authentication, role-based permissions, PostgreSQL databases, real-time sync, and payment integrations."
          }
        },
        {
          "@type": "Question",
          "name": "Can you integrate our existing APIs, CRM, or payment systems?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We integrate Stripe, HubSpot, Supabase, Salesforce, custom REST or GraphQL endpoints, and automated webhook pipelines into your web product."
          }
        },
        {
          "@type": "Question",
          "name": "How long does a website or web app project take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A business website takes 2 to 4 weeks. Full-stack web applications and custom SaaS portals take 4 to 8 weeks depending on scope."
          }
        },
        {
          "@type": "Question",
          "name": "Will I be able to see progress while you build?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We work in weekly sprints and share private staging preview links so you can test features live and give feedback at every milestone."
          }
        },
        {
          "@type": "Question",
          "name": "Can you accommodate expedited launch deadlines?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. For urgent product launches or time-sensitive releases, we offer dedicated acceleration sprints to deliver on tight schedules."
          }
        },
        {
          "@type": "Question",
          "name": "How does your pricing and payment structure work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We offer transparent, fixed-scope milestone pricing divided into clear deliverables, such as 50% upfront and 50% upon final staging signoff."
          }
        },
        {
          "@type": "Question",
          "name": "Where will my website or app be hosted?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We deploy to high-availability global edge networks such as Vercel, AWS, or your organization's cloud infrastructure with automated SSL and CI/CD."
          }
        },
        {
          "@type": "Question",
          "name": "Do you provide warranty and ongoing maintenance after launch?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Every build includes a post-launch warranty period for technical adjustments and performance monitoring, with optional ongoing maintenance plans."
          }
        }
      ]
    }
  ]
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePageClient />
    </>
  )
}
