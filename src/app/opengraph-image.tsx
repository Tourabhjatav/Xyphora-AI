import { ImageResponse } from "next/og"

export const alt = "Xyphora AI - Custom Web Development & AI Engineering"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090B",
          color: "#FAFAFA",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "10px",
              backgroundColor: "#10B981",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#052E16",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            X
          </div>
          <span style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Xyphora AI
          </span>
          <span
            style={{
              marginLeft: "auto",
              fontSize: "18px",
              color: "#10B981",
              border: "1px solid rgba(16,185,129,0.35)",
              borderRadius: "999px",
              padding: "8px 18px",
            }}
          >
            Web Engineering & Applied AI
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "60px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Websites and software engineered for clarity, speed, and growth.
          </div>
          <div style={{ fontSize: "26px", color: "#A1A1AA", lineHeight: 1.4 }}>
            Custom Next.js business websites, full-stack SaaS portals, and RAG AI assistants built with strict TypeScript.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#A1A1AA",
          }}
        >
          <span>Next.js 16 • React 19 • TypeScript • OpenAI & Claude RAG</span>
          <span style={{ color: "#10B981", fontWeight: 600 }}>xyphora-ai.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
