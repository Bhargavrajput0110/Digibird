import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "digibird.in — We help brands take off.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#464645",
          color: "#F4EFE9",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <svg width="38" height="26" viewBox="0 0 32 22" fill="none">
              <path
                d="M1.2 13.8C6.6 11.4 11.1 7.6 14.1 2.2C16.2 8.1 21.8 12.6 30.6 8.4C26.2 16.2 18.6 20.1 11.4 19.6C6.7 19.3 3.2 17.1 1.2 13.8Z"
                fill="#F4EFE9"
              />
            </svg>
            <span
              style={{
                fontSize: "34px",
                fontWeight: 700,
                letterSpacing: "-0.03em",
              }}
            >
              digibird.in
            </span>
          </div>
          <span
            style={{
              fontSize: "18px",
              opacity: 0.75,
              fontFamily: "monospace",
            }}
          >
            / Social Media, Shoots &amp; Design Agency
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "88px",
              fontWeight: 500,
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
              maxWidth: "820px",
            }}
          >
            We help brands take off.
          </div>
          <div
            style={{
              display: "flex",
              gap: "28px",
              fontSize: "20px",
              opacity: 0.85,
              fontFamily: "monospace",
              marginTop: "12px",
            }}
          >
            <span>8+ YEARS IN THE AIR</span>
            <span>·</span>
            <span>120+ BRANDS MANAGED</span>
            <span>·</span>
            <span>3000+ REELS CREATED</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

