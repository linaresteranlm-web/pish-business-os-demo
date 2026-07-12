import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "PISH Business OS";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background:
            "radial-gradient(circle at 82% 18%, rgba(23,104,255,.18), transparent 420px), linear-gradient(135deg, #ffffff 0%, #f5f8ff 100%)",
          color: "#0a1838",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 520,
            height: 520,
            right: -100,
            top: 60,
            borderRadius: "50%",
            border: "1px solid rgba(23,104,255,.16)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 360,
            height: 360,
            right: -20,
            top: 140,
            borderRadius: "50%",
            border: "1px dashed rgba(108,78,255,.20)",
          }}
        />

        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            padding: "72px 86px",
          }}
        >
          <div
            style={{
              width: 100,
              height: 100,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 28,
              color: "white",
              fontSize: 44,
              fontWeight: 900,
              background: "linear-gradient(135deg,#1768ff,#6c4eff)",
              boxShadow: "0 20px 50px rgba(23,104,255,.24)",
              marginRight: 34,
            }}
          >
            P
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 760 }}>
            <div
              style={{
                display: "flex",
                color: "#1768ff",
                fontSize: 21,
                fontWeight: 800,
                letterSpacing: 3,
              }}
            >
              SOLINT ONE · PISH EDITION
            </div>

            <div
              style={{
                display: "flex",
                marginTop: 18,
                fontSize: 72,
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: -4,
              }}
            >
              PISH Business OS
            </div>

            <div
              style={{
                display: "flex",
                marginTop: 24,
                color: "#52627f",
                fontSize: 30,
                lineHeight: 1.35,
              }}
            >
              Clientes, mascotas, ventas, Shopify, WhatsApp, inventario,
              producción, reportes y PISH AI en una sola plataforma.
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
