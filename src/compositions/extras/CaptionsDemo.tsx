import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { parseSrt, createTikTokStyleCaptions } from "@remotion/captions";
import { loadFont } from "@remotion/google-fonts/Roboto";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "700", "900"],
  subsets: ["latin"],
});

const BG = "#0a0a0a";

const srtContent = `1
00:00:00,000 --> 00:00:01,500
Welcome to Remotion

2
00:00:01,500 --> 00:00:03,000
The framework for

3
00:00:03,000 --> 00:00:04,500
programmatic video

4
00:00:04,500 --> 00:00:06,000
Build amazing videos

5
00:00:06,000 --> 00:00:07,500
with React components

6
00:00:07,500 --> 00:00:09,000
and TypeScript code
`;

const { captions } = parseSrt({ input: srtContent });

const { pages } = createTikTokStyleCaptions({
  captions,
  combineTokensWithinMilliseconds: 800,
});

const TikTokCaption: React.FC<{
  frame: number;
  fps: number;
  timeMs: number;
}> = ({ frame, fps, timeMs }) => {
  const currentPage = pages.find(
    (p) => timeMs >= p.startMs && timeMs < p.startMs + p.durationMs
  );

  if (!currentPage) return null;

  const pageProgress = interpolate(
    timeMs,
    [currentPage.startMs, currentPage.startMs + 100],
    [0, 1],
    { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 8,
          maxWidth: 900,
          transform: `scale(${interpolate(pageProgress, [0, 1], [0.8, 1])})`,
          opacity: pageProgress,
        }}
      >
        {currentPage.tokens.map((token, i) => {
          const isActive =
            timeMs >= token.fromMs && timeMs < token.toMs;
          const isPast = timeMs >= token.toMs;

          return (
            <span
              key={`${currentPage.startMs}-${i}`}
              style={{
                fontSize: 72,
                fontFamily,
                fontWeight: 900,
                color: isActive
                  ? "#ffe66d"
                  : isPast
                    ? "#ffffff"
                    : "#ffffff60",
                textShadow: isActive
                  ? "0 0 30px #ffe66d80, 0 4px 8px rgba(0,0,0,0.5)"
                  : "0 4px 8px rgba(0,0,0,0.5)",
                transform: isActive ? "scale(1.15)" : "scale(1)",
                transition: "color 0.1s, transform 0.1s",
                display: "inline-block",
              }}
            >
              {token.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const CaptionsDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeMs = (frame / fps) * 1000;

  const titleProgress = spring({
    frame,
    fps,
    config: { damping: 20 },
  });

  const labelProgress = spring({
    frame: frame - 5,
    fps,
    config: { damping: 15 },
  });

  return (
    <AbsoluteFill
      style={{
        background: BG,
        fontFamily,
      }}
    >
      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 30,
          width: "100%",
          textAlign: "center",
          opacity: titleProgress,
          transform: `translateY(${(1 - titleProgress) * -20}px)`,
        }}
      >
        <span style={{ fontSize: 40, fontWeight: 700, color: "#fff" }}>
          @remotion/captions
        </span>
      </div>

      {/* API label */}
      <div
        style={{
          position: "absolute",
          top: 90,
          width: "100%",
          textAlign: "center",
          opacity: labelProgress,
        }}
      >
        <span
          style={{
            fontSize: 18,
            color: "#888",
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          parseSrt() + createTikTokStyleCaptions()
        </span>
      </div>

      {/* Caption display area */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          height: "100%",
        }}
      >
        <TikTokCaption frame={frame} fps={fps} timeMs={timeMs} />
      </div>

      {/* SRT preview */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 60,
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <div
          style={{
            fontSize: 14,
            color: "#555",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          SRT Input
        </div>
        {captions.slice(0, 4).map((caption, i) => {
          const isActive =
            timeMs >= caption.startMs && timeMs < caption.endMs;
          return (
            <div
              key={i}
              style={{
                fontSize: 14,
                fontFamily: "monospace",
                color: isActive ? "#ffe66d" : "#444",
                padding: "2px 8px",
                borderRadius: 4,
                background: isActive ? "#ffe66d15" : "transparent",
              }}
            >
              {formatTime(caption.startMs)} → {formatTime(caption.endMs)}:{" "}
              {caption.text}
            </div>
          );
        })}
      </div>

      {/* Timeline bar */}
      <div
        style={{
          position: "absolute",
          bottom: 20,
          right: 60,
          width: 400,
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        <div
          style={{
            fontSize: 14,
            color: "#555",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Timeline
        </div>
        <div
          style={{
            width: "100%",
            height: 6,
            background: "#222",
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${(timeMs / 9000) * 100}%`,
              height: "100%",
              background: "linear-gradient(90deg, #ffe66d, #ff6b6b)",
              borderRadius: 3,
            }}
          />
        </div>
        <div style={{ fontSize: 12, color: "#555", textAlign: "right" }}>
          {formatTime(timeMs)} / 9.000s
        </div>
      </div>
    </AbsoluteFill>
  );
};

function formatTime(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const millis = Math.floor(ms % 1000);
  return `${seconds}.${String(millis).padStart(3, "0")}s`;
}
