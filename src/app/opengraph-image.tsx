import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/images/dsd.png"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0c0b0a", color: "#fff", padding: 72 }}>
        <img src={`data:image/png;base64,${logo}`} width={356} height={240} alt="" />
        <div style={{ display: "flex", color: "#d4af37", fontSize: 62, lineHeight: 1.1, letterSpacing: -2, maxWidth: 1000 }}>We Build Better Digital Businesses.</div>
      </div>
    ),
    size,
  );
}
