import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.tagline;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#10243A",
        color: "#fff",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 56 }}
      >
        <svg width="88" height="88" viewBox="0 0 48 48">
          <rect width="48" height="48" rx="13" fill="#fff" />
          <path
            d="M9.5 17.5 L21.3 36.6 Q24 40.6 26.7 36.6 L38.5 17.5"
            fill="none"
            stroke="#10243A"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.6 17.4 A7.6 7.6 0 0 1 29.4 17.4"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M14.6 12.2 A14 14 0 0 1 33.4 12.2"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="24" cy="23.6" r="3.5" fill="#F59E0B" />
        </svg>
        <div style={{ display: "flex" }}>
          Travel<span style={{ color: "#F59E0B" }}>Vias</span>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 96,
          lineHeight: 1.05,
          letterSpacing: -3,
        }}
      >
        <span>Your Drive.</span>
        <span style={{ color: "#F59E0B" }}>Your Radio.</span>
        <span>Our Assistance.</span>
      </div>
      <div style={{ display: "flex", fontSize: 32, color: "#c9d5e2" }}>
        Independent satellite radio assistance
      </div>
    </div>,
    size,
  );
}
