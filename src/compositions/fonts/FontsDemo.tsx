import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadRoboto } from "@remotion/google-fonts/Roboto";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadFiraCode } from "@remotion/google-fonts/FiraCode";
import { loadFont as loadDancingScript } from "@remotion/google-fonts/DancingScript";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";

const roboto = loadRoboto("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});
const playfair = loadPlayfair("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});
const firaCode = loadFiraCode("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});
const dancingScript = loadDancingScript("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});
const oswald = loadOswald("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

const BG = "#0a0a0a";

const fonts = [
  {
    name: "Roboto",
    family: roboto.fontFamily,
    color: "#ff6b6b",
    sample: "The quick brown fox",
    description: "Clean sans-serif, Google's signature font",
  },
  {
    name: "Playfair Display",
    family: playfair.fontFamily,
    color: "#4ecdc4",
    sample: "Elegant Headlines",
    description: "Serif with high contrast, editorial style",
  },
  {
    name: "Fira Code",
    family: firaCode.fontFamily,
    color: "#ffe66d",
    sample: "=> {} !== []",
    description: "Monospace with ligatures, for code",
  },
  {
    name: "Dancing Script",
    family: dancingScript.fontFamily,
    color: "#a855f7",
    sample: "Beautiful Handwriting",
    description: "Casual cursive script for a lively feel",
  },
  {
    name: "Oswald",
    family: oswald.fontFamily,
    color: "#3b82f6",
    sample: "BOLD CONDENSED",
    description: "Condensed sans-serif, ideal for headlines",
  },
];

const FontCard: React.FC<{
  font: (typeof fonts)[number];
  index: number;
  frame: number;
  fps: number;
}> = ({ font, index, frame, fps }) => {
  const delay = index * 12;
  const enterProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, mass: 0.8 },
  });

  const hoverGlow = interpolate(
    Math.sin((frame - delay) * 0.05),
    [-1, 1],
    [0.3, 0.7]
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        padding: "24px 32px",
        borderRadius: 16,
        border: `1px solid ${font.color}30`,
        background: `${font.color}08`,
        opacity: enterProgress,
        transform: `translateX(${(1 - enterProgress) * 60}px) scale(${interpolate(enterProgress, [0, 1], [0.9, 1])})`,
        boxShadow: `0 0 ${hoverGlow * 30}px ${font.color}15`,
        width: 800,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
        }}
      >
        <span
          style={{
            fontSize: 20,
            color: font.color,
            fontFamily: roboto.fontFamily,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          {font.name}
        </span>
        <span
          style={{
            fontSize: 14,
            color: "#666",
            fontFamily: roboto.fontFamily,
          }}
        >
          {font.description}
        </span>
      </div>
      <div
        style={{
          fontSize: 48,
          fontFamily: font.family,
          fontWeight: 700,
          color: "#fff",
          lineHeight: 1.2,
        }}
      >
        {font.sample}
      </div>
      <div
        style={{
          fontSize: 14,
          color: "#555",
          fontFamily: firaCode.fontFamily,
        }}
      >
        fontFamily: &quot;{font.name}&quot;
      </div>
    </div>
  );
};

export const FontsDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({
    frame,
    fps,
    config: { damping: 20 },
  });

  const subtitleProgress = spring({
    frame: frame - 10,
    fps,
    config: { damping: 18 },
  });

  return (
    <AbsoluteFill
      style={{
        background: BG,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
      }}
    >
      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 30,
          width: "100%",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 40,
            fontWeight: 700,
            color: "#fff",
            fontFamily: roboto.fontFamily,
            opacity: titleProgress,
            transform: `translateY(${(1 - titleProgress) * -20}px)`,
          }}
        >
          @remotion/google-fonts
        </div>
        <div
          style={{
            fontSize: 20,
            color: "#666",
            fontFamily: roboto.fontFamily,
            opacity: subtitleProgress,
            marginTop: 8,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          Load & render Google Fonts dynamically
        </div>
      </div>

      {/* Font cards */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          marginTop: 60,
        }}
      >
        {fonts.map((font, i) => (
          <FontCard
            key={font.name}
            font={font}
            index={i}
            frame={frame}
            fps={fps}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
