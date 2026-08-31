import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { APP_CONFIG } from "@/config/app-config";

export const alt = APP_CONFIG.meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ACCENT = "#9B7EBD"; // ungu dari avatar ifajar
const BG = "#0a0a0a";

export default async function OpengraphImage() {
  const avatar = await readFile(join(process.cwd(), "public/android-chrome-512x512.png"));
  const avatarSrc = `data:image/png;base64,${avatar.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: BG,
          backgroundImage: "radial-gradient(60% 80% at 18% 30%, rgba(155,126,189,0.28) 0%, rgba(10,10,10,0) 60%)",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "48px" }}>
          <img
            src={avatarSrc}
            width={260}
            height={260}
            style={{ borderRadius: "50%", border: `4px solid ${ACCENT}` }}
          />
          <div style={{ display: "flex", flexDirection: "column", maxWidth: "720px" }}>
            <div style={{ display: "flex", fontSize: 26, color: ACCENT, letterSpacing: 2, marginBottom: 14 }}>
              claude.ifajar.dev
            </div>
            <div style={{ display: "flex", fontSize: 72, fontWeight: 800, color: "#fafafa", lineHeight: 1.05 }}>
              {APP_CONFIG.meta.title}
            </div>
            <div style={{ display: "flex", fontSize: 28, color: "#a1a1aa", lineHeight: 1.4, marginTop: 24 }}>
              Pilih mau bikin apa, centang teknologinya, copy satu perintah — Agent Skills untuk Claude Code.
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 30, color: "#e4e4e7" }}>
            <span style={{ color: "#71717a" }}>by&nbsp;</span>
            <span style={{ fontWeight: 700 }}>ifajar</span>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            {["Next.js", "Go", "Laravel", "Solidity"].map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  fontSize: 22,
                  color: ACCENT,
                  border: "1px solid rgba(155,126,189,0.4)",
                  borderRadius: 999,
                  padding: "8px 20px",
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
