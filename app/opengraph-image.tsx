import { ImageResponse } from "next/og";
import { LOGO_PATHS, LOGO_VIEWBOX } from "@/components/ui/Logo";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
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
          background: "#000",
          color: "#fff",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg viewBox={LOGO_VIEWBOX} width={92} height={45} fill="#fff">
            {LOGO_PATHS.map((d) => (
              <path key={d.slice(0, 12)} d={d} />
            ))}
          </svg>
          <div style={{ fontSize: 28, letterSpacing: -0.5 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 120, lineHeight: 0.92, letterSpacing: -6, fontWeight: 600 }}>Technology</div>
          <div style={{ fontSize: 120, lineHeight: 0.92, letterSpacing: -6, fontWeight: 600, color: "#929292" }}>
            at its greatest.
          </div>
        </div>
        <div style={{ fontSize: 22, color: "#929292" }}>Products · Ventures · Engineering</div>
      </div>
    ),
    size,
  );
}
