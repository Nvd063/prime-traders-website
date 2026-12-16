import { ImageResponse } from "next/og";

export const alt =
  "Prime Traders — Wholesale Tissue Supply and Custom Packaging";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function TwitterImage() {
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
          background: "#093b2d",
          color: "#f8f5ee",
          border: "12px solid #b99a59",
        }}
      >
        <div
          style={{
            fontSize: 32,
            color: "#e5c98c",
            letterSpacing: 8,
          }}
        >
          PREMIUM QUALITY
        </div>

        <div
          style={{
            fontSize: 82,
            fontWeight: 700,
            marginTop: 24,
          }}
        >
          PRIME TRADERS
        </div>

        <div
          style={{
            width: 140,
            height: 3,
            background: "#b99a59",
            marginTop: 25,
            marginBottom: 25,
          }}
        />

        <div
          style={{
            fontSize: 30,
          }}
        >
          Wholesale Tissue Supply & Custom Packaging
        </div>

        <div
          style={{
            fontSize: 22,
            color: "#e5c98c",
            marginTop: 22,
          }}
        >
          Serving Businesses Across Pakistan
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}