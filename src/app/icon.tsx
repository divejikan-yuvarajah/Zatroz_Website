import { ImageResponse } from "next/og";
import { siteName } from "@/lib/seo/site-copy";

export const runtime = "nodejs";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Modern Zatroz brand mark icon — charcoal square with vermilion accent dot. */
export default function Icon() {
  const name = siteName().slice(0, 1).toUpperCase();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#111111",
        borderRadius: 8,
        color: "#F7F5F2",
        fontSize: 19,
        fontWeight: 800,
      }}
    >
      {name}
      <div
        style={{
          position: "absolute",
          bottom: 5,
          right: 5,
          width: 6,
          height: 6,
          borderRadius: 999,
          backgroundColor: "#FF3B10",
        }}
      />
    </div>,
    { ...size },
  );
}
