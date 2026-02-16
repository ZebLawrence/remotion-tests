import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fitText, measureText, fillTextBox } from "@remotion/layout-utils";
import { loadFont } from "@remotion/google-fonts/Roboto";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

const BG = "#0a0a0a";

const FitTextSection: React.FC<{
  frame: number;
  fps: number;
}> = ({ frame, fps }) => {
  const texts = ["Remotion", "Layout Utils", "Fit Text Demo"];
  const widths = [700, 500, 350];
  const colors = ["#ff6b6b", "#4ecdc4", "#ffe66d"];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 30,
      }}
    >
      <div
        style={{
          fontSize: 28,
          color: "#888",
          fontFamily,
          letterSpacing: 4,
          textTransform: "uppercase",
          marginBottom: 10,
        }}
      >
        fitText() — Dynamic Text Sizing
      </div>
      {texts.map((text, i) => {
        const delay = i * 8;
        const progress = spring({
          frame: frame - delay,
          fps,
          config: { damping: 15, mass: 0.8 },
        });
        const containerWidth = interpolate(
          frame,
          [60, 120],
          [widths[i], widths[i] * 0.6],
          { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
        );
        const fitted = fitText({
          text,
          withinWidth: containerWidth,
          fontFamily,
          fontWeight: "700",
        });

        return (
          <div
            key={i}
            style={{
              opacity: progress,
              transform: `translateY(${(1 - progress) * 30}px)`,
            }}
          >
            <div
              style={{
                width: containerWidth,
                border: `2px solid ${colors[i]}40`,
                borderRadius: 12,
                padding: "8px 16px",
                overflow: "hidden",
                background: `${colors[i]}10`,
              }}
            >
              <div
                style={{
                  fontSize: fitted.fontSize,
                  fontFamily,
                  fontWeight: 700,
                  color: colors[i],
                  whiteSpace: "nowrap",
                }}
              >
                {text}
              </div>
            </div>
            <div
              style={{
                fontSize: 14,
                color: "#666",
                fontFamily,
                marginTop: 4,
                textAlign: "center",
              }}
            >
              width: {Math.round(containerWidth)}px → fontSize:{" "}
              {Math.round(fitted.fontSize)}px
            </div>
          </div>
        );
      })}
    </div>
  );
};

const MeasureTextSection: React.FC<{
  frame: number;
  fps: number;
}> = ({ frame, fps }) => {
  const sampleTexts = [
    { text: "Hello World", size: 48 },
    { text: "Remotion", size: 64 },
    { text: "Layout", size: 56 },
  ];
  const colors = ["#a855f7", "#3b82f6", "#10b981"];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 24,
      }}
    >
      <div
        style={{
          fontSize: 28,
          color: "#888",
          fontFamily,
          letterSpacing: 4,
          textTransform: "uppercase",
          marginBottom: 10,
        }}
      >
        measureText() — Precise Measurements
      </div>
      {sampleTexts.map((item, i) => {
        const delay = i * 10;
        const progress = spring({
          frame: frame - 5 - delay,
          fps,
          config: { damping: 12 },
        });
        const measured = measureText({
          text: item.text,
          fontFamily,
          fontSize: item.size,
          fontWeight: "700",
        });
        const barWidth = interpolate(progress, [0, 1], [0, measured.width]);

        return (
          <div
            key={i}
            style={{
              opacity: progress,
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: item.size,
                fontWeight: 700,
                color: colors[i],
                minWidth: 300,
                textAlign: "right",
              }}
            >
              {item.text}
            </div>
            <div style={{ position: "relative", width: 300, height: 8 }}>
              <div
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  background: "#222",
                  borderRadius: 4,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  width: barWidth,
                  height: "100%",
                  background: colors[i],
                  borderRadius: 4,
                }}
              />
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 16,
                color: "#888",
                minWidth: 160,
              }}
            >
              {Math.round(measured.width)}x{Math.round(measured.height)}px
            </div>
          </div>
        );
      })}
    </div>
  );
};

const FillTextBoxSection: React.FC<{
  frame: number;
  fps: number;
}> = ({ frame, fps }) => {
  const progress = spring({
    frame: frame - 10,
    fps,
    config: { damping: 15 },
  });

  const words = "The quick brown fox jumps over the lazy dog".split(" ");
  const boxWidth = 500;
  const fontSize = 36;
  const textBox = fillTextBox({ maxBoxWidth: boxWidth, maxLines: 3 });

  const lines: string[][] = [[]];
  let currentLine = 0;
  for (const word of words) {
    const prefix = lines[currentLine].length === 0 ? "" : " ";
    const result = textBox.add({
      text: prefix + word,
      fontFamily,
      fontSize,
      fontWeight: "400",
    });
    if (result.exceedsBox) break;
    if (result.newLine) {
      lines.push([]);
      currentLine++;
    }
    lines[currentLine].push(word);
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        opacity: progress,
        transform: `translateY(${(1 - progress) * 40}px)`,
      }}
    >
      <div
        style={{
          fontSize: 28,
          color: "#888",
          fontFamily,
          letterSpacing: 4,
          textTransform: "uppercase",
          marginBottom: 10,
        }}
      >
        fillTextBox() — Multi-line Layout
      </div>
      <div
        style={{
          width: boxWidth,
          border: "2px solid #f97316",
          borderRadius: 12,
          padding: 20,
          background: "#f9731610",
        }}
      >
        {lines.map((lineWords, lineIdx) => {
          const lineDelay = lineIdx * 6;
          const lineProgress = spring({
            frame: frame - 15 - lineDelay,
            fps,
            config: { damping: 14 },
          });
          return (
            <div
              key={lineIdx}
              style={{
                fontFamily,
                fontSize,
                color: "#f97316",
                opacity: lineProgress,
                transform: `translateX(${(1 - lineProgress) * 20}px)`,
              }}
            >
              {lineWords.map((word, wordIdx) => {
                const wordDelay = wordIdx * 2 + lineIdx * 8;
                const wordProgress = spring({
                  frame: frame - 15 - wordDelay,
                  fps,
                  config: { damping: 12 },
                });
                return (
                  <span
                    key={wordIdx}
                    style={{
                      opacity: wordProgress,
                      display: "inline-block",
                      marginRight: 8,
                    }}
                  >
                    {word}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 14, color: "#666", fontFamily }}>
        maxBoxWidth: {boxWidth}px | maxLines: 3 | fontSize: {fontSize}px
      </div>
    </div>
  );
};

export const LayoutUtilsDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase =
    frame < 100 ? 0 : frame < 200 ? 1 : 2;

  const titleProgress = spring({
    frame,
    fps,
    config: { damping: 20 },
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
          @remotion/layout-utils
        </span>
      </div>

      {/* Content sections */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          height: "100%",
          paddingTop: 80,
        }}
      >
        {phase === 0 && <FitTextSection frame={frame} fps={fps} />}
        {phase === 1 && (
          <MeasureTextSection frame={frame - 100} fps={fps} />
        )}
        {phase === 2 && (
          <FillTextBoxSection frame={frame - 200} fps={fps} />
        )}
      </div>
    </AbsoluteFill>
  );
};
