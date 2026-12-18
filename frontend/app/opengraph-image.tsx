import { ImageResponse } from "next/og";

export const alt = "Global English Academy — Learn English. Build confidence. Achieve excellence.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FAF6EC",
          padding: "64px 72px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -140,
            top: -180,
            width: 620,
            height: 620,
            borderRadius: "50%",
            border: "2px solid rgba(18,63,55,0.14)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 20,
            top: -80,
            width: 460,
            height: 460,
            borderRadius: "50%",
            border: "2px solid rgba(227,166,60,0.35)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              background: "#123F37",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FAF6EC",
              fontSize: 30,
              fontFamily: "Georgia, serif",
            }}
          >
            G
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 34, color: "#123F37", fontWeight: 600 }}>Global</span>
            <span
              style={{
                fontSize: 15,
                letterSpacing: 5,
                color: "#56765F",
                fontWeight: 700,
                fontFamily: "Arial, sans-serif",
              }}
            >
              ENGLISH ACADEMY
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 900 }}>
          <span
            style={{
              fontSize: 20,
              letterSpacing: 4,
              color: "#56765F",
              fontFamily: "Arial, sans-serif",
              fontWeight: 700,
            }}
          >
            RIVERSIDE, LONDON · AGES 4 TO ADULT
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 78,
              lineHeight: 1.02,
              color: "#123F37",
              letterSpacing: -2,
            }}
          >
            <div>Learn English.</div>
            <div style={{ fontStyle: "italic", color: "#56765F" }}>Build confidence.</div>
            <div>Achieve excellence.</div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(18,63,55,0.18)",
            paddingTop: 24,
            fontFamily: "Arial, sans-serif",
            fontSize: 20,
            color: "#4A5D54",
          }}
        >
          <span>Small classes · Expert teachers · Clear progress</span>
          <span style={{ color: "#123F37", fontWeight: 700 }}>globalenglishacademy.com</span>
        </div>
      </div>
    ),
    size,
  );
}
