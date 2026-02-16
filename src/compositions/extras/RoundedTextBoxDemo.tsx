import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { createRoundedTextBox } from "@remotion/rounded-text-box";
import { measureText } from "@remotion/layout-utils";
import { loadFont } from "@remotion/google-fonts/Roboto";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

const BG = "#0a0a0a";

interface BoxConfig {
  lines: string[];
  fontSize: number;
  padding: number;
  radius: number;
  fillColor: string;
  textColor: string;
  textAlign: "left" | "center" | "right";
  label: string;
}

const configs: BoxConfig[] = [
  {
    lines: ["Rounded Text Box"],
    fontSize: 42,
    padding: 24,
    radius: 16,
    fillColor: "#ff6b6b",
    textColor: "#fff",
    textAlign: "center",
    label: 'borderRadius: 16, padding: 24, align: "center"',
  },
  {
    lines: ["Multiple lines", "of styled text", "with rounded corners"],
    fontSize: 32,
    padding: 20,
    radius: 12,
    fillColor: "#4ecdc4",
    textColor: "#fff",
    textAlign: "center",
    label: 'borderRadius: 12, padding: 20, multiline center',
  },
  {
    lines: ["Left aligned", "text boxes", "with different widths"],
    fontSize: 32,
    padding: 18,
    radius: 8,
    fillColor: "#a855f7",
    textColor: "#fff",
    textAlign: "left",
    label: 'borderRadius: 8, padding: 18, align: "left"',
  },
  {
    lines: ["Sharp corners", "small padding"],
    fontSize: 28,
    padding: 10,
    radius: 2,
    fillColor: "#ffe66d",
    textColor: "#000",
    textAlign: "center",
    label: "borderRadius: 2, padding: 10, minimal",
  },
  {
    lines: ["Very rounded", "pill shape box"],
    fontSize: 28,
    padding: 30,
    radius: 50,
    fillColor: "#3b82f6",
    textColor: "#fff",
    textAlign: "center",
    label: "borderRadius: 50, padding: 30, pill style",
  },
];

const RoundedBox: React.FC<{
  config: BoxConfig;
  index: number;
  frame: number;
  fps: number;
}> = ({ config, index, frame, fps }) => {
  const delay = index * 10;
  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, mass: 0.8 },
  });

  const textMeasurements = config.lines.map((line) => {
    const m = measureText({
      text: line,
      fontFamily,
      fontSize: config.fontSize,
      fontWeight: "700",
    });
    return { width: m.width, height: m.height + 8 };
  });

  const box = createRoundedTextBox({
    textMeasurements,
    textAlign: config.textAlign,
    horizontalPadding: config.padding,
    borderRadius: config.radius,
  });

  const svgWidth =
    box.boundingBox.x2 - box.boundingBox.x1;
  const svgHeight =
    box.boundingBox.y2 - box.boundingBox.y1;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 30,
        opacity: progress,
        transform: `translateY(${(1 - progress) * 30}px) scale(${interpolate(progress, [0, 1], [0.95, 1])})`,
      }}
    >
      <div style={{ position: "relative" }}>
        <svg
          width={svgWidth}
          height={svgHeight}
          viewBox={`${box.boundingBox.x1} ${box.boundingBox.y1} ${svgWidth} ${svgHeight}`}
          style={{ display: "block" }}
        >
          <path d={box.d} fill={config.fillColor} />
        </svg>
        {/* Overlay text on the SVG */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: svgWidth,
            height: svgHeight,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems:
              config.textAlign === "center"
                ? "center"
                : config.textAlign === "right"
                  ? "flex-end"
                  : "flex-start",
            padding: `0 ${config.padding}px`,
          }}
        >
          {config.lines.map((line, i) => (
            <div
              key={i}
              style={{
                fontSize: config.fontSize,
                fontFamily,
                fontWeight: 700,
                color: config.textColor,
                lineHeight: 1.3,
                textAlign: config.textAlign,
                width: "100%",
              }}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          fontSize: 14,
          color: "#666",
          fontFamily: "monospace",
          maxWidth: 350,
        }}
      >
        {config.label}
      </div>
    </div>
  );
};

export const RoundedTextBoxDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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
          @remotion/rounded-text-box
        </span>
        <div
          style={{
            fontSize: 18,
            color: "#888",
            marginTop: 8,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          createRoundedTextBox() — SVG Text Backgrounds
        </div>
      </div>

      {/* Box demos */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          gap: 20,
          paddingTop: 80,
        }}
      >
        {configs.map((config, i) => (
          <RoundedBox
            key={i}
            config={config}
            index={i}
            frame={frame}
            fps={fps}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
