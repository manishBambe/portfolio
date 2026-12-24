import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "linear-gradient(135deg,#07090f 55%,#0b2a2a)", color: "#e8edf7" }}>
        <div style={{ display: "flex", fontSize: 30, color: "#4ade80" }}>&gt;_ open to SDE internships</div>
        <div style={{ display: "flex", fontSize: 82, fontWeight: 700, marginTop: 30 }}>{site.name}</div>
        <div style={{ display: "flex", fontSize: 48, color: "#38bdf8", marginTop: 10 }}>{site.role}</div>
        <div style={{ display: "flex", fontSize: 30, color: "#94a1b8", marginTop: 40 }}>Full-stack · AI / ML · Government tech</div>
      </div>
    ),
    size,
  );
}
