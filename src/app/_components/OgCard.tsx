import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Card 1200x630 usado como imagem de compartilhamento (WhatsApp, Instagram, Facebook). */
export function renderOgCard({ kicker, title, accent }: { kicker: string; title: string; accent: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0e0e10",
          backgroundImage: "radial-gradient(circle at 85% 15%, rgba(128, 18, 218, 0.55), rgba(14, 14, 16, 0) 55%)",
          color: "#f6f5f1",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 700 }}>
          <div style={{ width: 18, height: 18, borderRadius: 999, background: "#8012da" }} />
          Espindola Studio
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 26, color: "#c9a3f2", textTransform: "uppercase", letterSpacing: 3 }}>{kicker}</div>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
            {title}&nbsp;<span style={{ color: "#c9a3f2" }}>{accent}</span>
          </div>
        </div>

        <div style={{ fontSize: 24, color: "rgba(246, 245, 241, 0.6)" }}>espindolastudio.com.br · Campo Grande, MS</div>
      </div>
    ),
    ogSize,
  );
}
