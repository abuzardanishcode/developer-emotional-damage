import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "DEVIL — Developer Emotional Damage Dashboard";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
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
          background:
            "radial-gradient(circle at 50% 0%, #0f1f16 0%, #050505 60%)",
          fontFamily: "monospace",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, #ffffff10 1px, transparent 1px), linear-gradient(to bottom, #ffffff10 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            display: "flex",
          }}
        />
        <div
          style={{
            fontSize: 22,
            letterSpacing: 8,
            color: "#39ff88",
            marginBottom: 18,
            display: "flex",
          }}
        >
          DEVELOPER EMOTIONAL DAMAGE DASHBOARD™
        </div>
        <div
          style={{
            fontSize: 160,
            fontWeight: 800,
            color: "#f2f2f2",
            letterSpacing: -6,
            display: "flex",
          }}
        >
          DEVIL
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#8a8a8a",
            marginTop: 20,
            display: "flex",
          }}
        >
          Let&apos;s see how badly you&apos;ve been doing.
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 40,
            fontSize: 22,
            color: "#5a5a5a",
            display: "flex",
          }}
        >
          devil.dev
        </div>
      </div>
    ),
    { ...size }
  );
}
