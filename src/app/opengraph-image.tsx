import { ImageResponse } from "next/og";

export const alt = "Hamdan Ali — Full-Stack & AI Product Engineer";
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
          backgroundColor: "#09090b",
          color: "#fafafa",
          padding: "68px 76px",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                backgroundColor: "#fafafa",
                color: "#09090b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                fontWeight: 700,
              }}
            >
              HA
            </div>
            <span
              style={{
                fontSize: "20px",
                fontWeight: 600,
                letterSpacing: "-0.01em",
                color: "#fafafa",
              }}
            >
              Hamdan Ali
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 16px",
              borderRadius: "999px",
              backgroundColor: "rgba(52, 211, 153, 0.12)",
              color: "#34d399",
              fontSize: "15px",
              fontWeight: 500,
            }}
          >
            Available for Full-Stack &amp; AI Roles
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "22px",
              color: "#60a5fa",
              fontWeight: 500,
            }}
          >
            Full-Stack &amp; AI Product Engineer
          </div>

          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.04em",
              color: "#fafafa",
              maxWidth: "980px",
            }}
          >
            Building reliable web platforms, AI copilots &amp; cloud software.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "26px",
            fontSize: "18px",
            color: "#a1a1aa",
          }}
        >
          <div style={{ display: "flex", gap: "28px" }}>
            <span>Sentinel Chitral</span>
            <span>·</span>
            <span>GridPulse (177+ MW)</span>
            <span>·</span>
            <span>UniSelection v2.0</span>
            <span>·</span>
            <span>PP-PSFE ML</span>
          </div>
          <span style={{ color: "#fafafa", fontWeight: 600 }}>@Hamdanali3</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
