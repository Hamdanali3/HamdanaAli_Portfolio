import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#09090b",
          borderRadius: "40px",
          border: "3px solid rgba(255,255,255,0.16)",
          color: "#fafafa",
          fontFamily: "sans-serif",
          fontSize: "76px",
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        HA
      </div>
    ),
    {
      ...size,
    }
  );
}
