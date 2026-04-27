import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Merlin De L'Or Akenmoe – Full-Stack Developer Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0b0d17 0%, #1a1d2e 50%, #0b0d17 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            top: "60px",
            left: "80px",
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            background: "rgba(139, 92, 246, 0.15)",
            filter: "blur(60px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "60px",
            right: "80px",
            width: "250px",
            height: "250px",
            borderRadius: "50%",
            background: "rgba(34, 211, 238, 0.15)",
            filter: "blur(60px)",
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              fontSize: "24px",
              fontWeight: 600,
              color: "#8b5cf6",
              letterSpacing: "4px",
              textTransform: "uppercase" as const,
            }}
          >
            Portfolio
          </div>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              background: "linear-gradient(135deg, #8b5cf6, #22d3ee)",
              backgroundClip: "text",
              color: "transparent",
              lineHeight: 1.1,
            }}
          >
            Merlin De L&apos;Or
          </div>
          <div
            style={{
              fontSize: "48px",
              fontWeight: 800,
              color: "#e4e4f0",
              lineHeight: 1.1,
            }}
          >
            Akenmoe
          </div>
          <div
            style={{
              fontSize: "20px",
              color: "#9ca3af",
              marginTop: "8px",
            }}
          >
            Full-Stack MERN &amp; ASP.NET Developer
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
