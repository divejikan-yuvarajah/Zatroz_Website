import { ImageResponse } from "next/og";
import { siteName } from "@/lib/seo/site-copy";

export const runtime = "nodejs";
export const alt = "Zatroz";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Default 1200×630 Open Graph image — code-rendered modern enterprise card.
 * Colours: #111111 / #F7F5F2 / #FF3B10 / #FFFFFF. No invented client evidence.
 */
export default function OpenGraphImage() {
  const name = siteName();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#111111",
        padding: "72px 80px",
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
            width: "18px",
            height: "18px",
            borderRadius: "999px",
            backgroundColor: "#FF3B10",
          }}
        />
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "#FF7350",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          SOFTWARE STUDIO
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          maxWidth: "960px",
        }}
      >
        <div
          style={{
            fontSize: 96,
            fontWeight: 800,
            color: "#F7F5F2",
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontSize: 36,
            fontWeight: 500,
            color: "#D6D6D6",
            lineHeight: 1.38,
            maxWidth: "860px",
          }}
        >
          Websites, applications, business systems, and reviewed automation
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #3A3A3A",
          paddingTop: "28px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 24,
            fontWeight: 700,
            color: "#FFFFFF",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          ZATROZ
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 20,
            fontWeight: 600,
            color: "#A8A8A8",
          }}
        >
          Digital solutions built around your business
        </div>
      </div>
    </div>,
    { ...size },
  );
}
