import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export async function GET() {
  const photo = await readFile(join(process.cwd(), "app/opengraph-image/field.jpg"));
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", color: "#1b2126",
      backgroundImage: `url(data:image/jpeg;base64,${photo.toString("base64")})`,
      backgroundSize: "cover", backgroundPosition: "right center",
    }}>
      <div style={{
        width: "100%", display: "flex", flexDirection: "column", padding: "72px",
        backgroundImage: "linear-gradient(90deg, #f6f7f8 2%, rgba(246,247,248,0.93) 32%, rgba(246,247,248,0) 68%)",
      }}>
        <div style={{ fontSize: 36, fontWeight: 700, color: "#00722f" }}>SweepTrack Pro</div>
        <div style={{ marginTop: 80, fontSize: 84, fontWeight: 700, lineHeight: 1.04, letterSpacing: "-0.04em" }}>
          Know where
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.04, letterSpacing: "-0.04em" }}>
          you’ve swept.
        </div>
        <div style={{ marginTop: 34, fontSize: 29 }}>Metal detecting app for Android</div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
