import { ImageResponse } from "next/og"
import { profile } from "@/content/profile"

export const alt = `${profile.name} — ${profile.headline}`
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B0E14",
          color: "#F3F5F8",
          padding: "72px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "10px",
                border: "1px solid #2A3446",
                backgroundColor: "#131822",
                color: "#5591F7",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              {profile.monogram}
            </div>
            <div style={{ fontSize: "22px", color: "#9BA7BC", fontWeight: 500 }}>
              www.matthewtech.site
            </div>
          </div>

          <div
            style={{
              fontSize: "18px",
              color: "#5591F7",
              border: "1px solid #1E3A6E",
              backgroundColor: "#101E38",
              padding: "8px 18px",
              borderRadius: "9999px",
            }}
          >
            {profile.currentRoleBadge}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#5591F7",
            }}
          >
            {profile.headline}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#B4BFCE",
              maxWidth: "900px",
              lineHeight: 1.45,
            }}
          >
            {profile.heroSummary}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: "18px",
            color: "#9BA7BC",
          }}
        >
          <span>React · Next.js · TypeScript</span>
          <span>·</span>
          <span>React Native &amp; Expo</span>
          <span>·</span>
          <span>Node.js · Laravel · WooCommerce</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
