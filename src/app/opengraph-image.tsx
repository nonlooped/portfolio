import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} - Full-Stack Developer and Digital Artist`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0b0707";
const CRIMSON = "#ec2f45";
const CRIMSON_DIM = "rgba(236, 47, 69, 0.22)";
const BONE = "#f6eeee";
const MUTED = "#a99596";

const flagships = ["Cerium", "NativePi", "Roblox Suite", "Shardwire"];

export default async function Image() {
  const fontDir = join(process.cwd(), "assets/og-fonts");
  const [unbounded, mono] = await Promise.all([
    readFile(join(fontDir, "Unbounded-Black.ttf")),
    readFile(join(fontDir, "JetBrainsMono-Medium.ttf")),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        backgroundColor: INK,
        backgroundImage:
          "radial-gradient(ellipse 70% 60% at 82% 38%, rgba(236,47,69,0.20), transparent 62%), radial-gradient(ellipse 50% 50% at 0% 100%, rgba(150,20,40,0.18), transparent 60%)",
        fontFamily: "JetBrains Mono",
        color: BONE,
      }}
    >
      {/* architectural grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          backgroundImage:
            "linear-gradient(rgba(246,238,238,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(246,238,238,0.045) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* orbital accents */}
      {[520, 380, 240].map((d, i) => (
        <div
          key={d}
          style={{
            position: "absolute",
            left: 930 - d / 2,
            top: 250 - d / 2,
            width: d,
            height: d,
            borderRadius: 9999,
            border: `${i === 1 ? 2 : 1}px solid ${i === 1 ? "rgba(236,47,69,0.45)" : CRIMSON_DIM}`,
            display: "flex",
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          left: 930 + 190 * Math.cos(-0.7) - 7,
          top: 250 + 190 * Math.sin(-0.7) - 7,
          width: 14,
          height: 14,
          borderRadius: 9999,
          backgroundColor: CRIMSON,
          boxShadow: "0 0 24px rgba(236,47,69,0.9)",
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 930 - 260 - 4,
          top: 250 + 40,
          width: 8,
          height: 8,
          borderRadius: 9999,
          backgroundColor: "rgba(236,47,69,0.7)",
          display: "flex",
        }}
      />

      {/* crimson rail */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1200,
          height: 6,
          backgroundColor: CRIMSON,
          display: "flex",
        }}
      />

      {/* main */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "center",
          padding: "0 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 6,
            color: CRIMSON,
            marginBottom: 28,
          }}
        >
          FULL-STACK DEVELOPER · DIGITAL ARTIST
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "Unbounded",
            fontSize: 118,
            lineHeight: 1,
            letterSpacing: -5,
            color: BONE,
          }}
        >
          NonLooped<span style={{ color: CRIMSON }}>.</span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: 36,
            fontSize: 22,
            letterSpacing: 4,
            color: MUTED,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 48,
              height: 2,
              backgroundColor: CRIMSON,
              marginRight: 20,
            }}
          />
          DESKTOP APPS · AGENTIC SYSTEMS · WEB &amp; ROBLOX
        </div>
      </div>

      {/* bottom strip */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 96,
          padding: "0 80px",
          borderTop: "1px solid rgba(236,47,69,0.28)",
          backgroundColor: "rgba(11,7,7,0.82)",
          fontSize: 20,
          letterSpacing: 2,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", color: BONE }}>
          {flagships.map((name, i) => (
            <div key={name} style={{ display: "flex", alignItems: "center" }}>
              {i > 0 && (
                <span style={{ color: CRIMSON, margin: "0 18px" }}>·</span>
              )}
              <span>{name}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", color: CRIMSON }}>nonlooped.xyz</div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Unbounded", data: unbounded, weight: 900, style: "normal" },
        { name: "JetBrains Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
