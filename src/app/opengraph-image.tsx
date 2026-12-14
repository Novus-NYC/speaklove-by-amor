import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { brand, c, heart } from "@/lib/content";
export const size = { width: 1200, height: 630 };
export const alt = brand;
export const contentType = "image/png";
export default async function Image() {
  const data = await readFile(process.cwd() + "/src/fonts/share.woff");
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        background: "#173dab",
        color: "#fffaf1",
        flexDirection: "column",
        fontFamily: "Display",
        fontSize: 156,
      }}
    >
      <div>{c.kind}</div>
      <div>{c.love}</div>
      <svg width="680" height="105" viewBox="0 0 280 44">
        <path
          d={heart}
          stroke="#fffaf1"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>,
    { ...size, fonts: [{ name: "Display", data }] },
  );
}
