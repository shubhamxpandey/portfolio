import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt = `${portfolioData.name} - ${portfolioData.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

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
          padding: "64px",
          backgroundColor: "#020617",
          backgroundImage:
            "radial-gradient(circle at 15% 15%, rgba(45, 212, 191, 0.22), transparent 45%), radial-gradient(circle at 85% 85%, rgba(14, 165, 233, 0.22), transparent 45%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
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
              gap: "12px",
              fontSize: "24px",
              fontWeight: 700,
              color: "#2dd4bf",
              border: "1px solid rgba(45, 212, 191, 0.35)",
              backgroundColor: "rgba(45, 212, 191, 0.1)",
              padding: "10px 22px",
              borderRadius: "999px",
            }}
          >
            <span>{portfolioData.role}</span>
          </div>

          <div
            style={{
              fontSize: "22px",
              color: "#94a3b8",
            }}
          >
            {portfolioData.location}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 800,
              letterSpacing: "-2px",
              lineHeight: 1.05,
              color: "#f8fafc",
            }}
          >
            {portfolioData.name}
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#cbd5e1",
              lineHeight: 1.4,
            }}
          >
            {portfolioData.stackLine}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
            paddingTop: "28px",
          }}
        >
          <div style={{ display: "flex", gap: "36px" }}>
            {portfolioData.stats.map((stat) => (
              <div
                key={stat.label}
                style={{ display: "flex", flexDirection: "column" }}
              >
                <span
                  style={{
                    fontSize: "30px",
                    fontWeight: 800,
                    color: "#2dd4bf",
                  }}
                >
                  {stat.value}
                </span>
                <span style={{ fontSize: "16px", color: "#94a3b8" }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: "22px",
              fontWeight: 600,
              color: "#0ea5e9",
            }}
          >
            shubhamxpandey.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
