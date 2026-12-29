import { ImageResponse } from "next/og";
import { siteName } from "@/lib/seo/site-copy";
import { getPublishedCaseStudyBySlug } from "@/server/public-projects";

// Node runtime required — published catalogue uses MongoDB.
export const runtime = "nodejs";
export const alt = "Zatroz project";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type OgImageProps = {
  params: Promise<{ slug: string }>;
};

/**
 * Project share image — published title only. Unknown/unpublished slugs get
 * a generic brand card (no private titles or draft media).
 */
export default async function WorkOpenGraphImage({ params }: OgImageProps) {
  const { slug } = await params;
  const study = await getPublishedCaseStudyBySlug(slug);
  const brand = siteName();
  const title = study?.title?.trim() || brand;
  const subtitle = study
    ? "Published project — Zatroz"
    : "Websites, applications, business systems, and reviewed automation";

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
          width: "120px",
          height: "8px",
          borderRadius: "999px",
          backgroundColor: "#FF3B10",
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "28px",
          maxWidth: "960px",
        }}
      >
        <div
          style={{
            fontSize: title.length > 48 ? 56 : 72,
            fontWeight: 800,
            color: "#F7F5F2",
            letterSpacing: "-0.035em",
            lineHeight: 1.08,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 32,
            fontWeight: 500,
            color: "#D6D6D6",
            lineHeight: 1.35,
          }}
        >
          {subtitle}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 24,
          fontWeight: 700,
          color: "#FF7350",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        {brand}
      </div>
    </div>,
    { ...size },
  );
}
