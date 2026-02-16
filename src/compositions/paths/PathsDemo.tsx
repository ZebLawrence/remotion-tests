import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Sequence,
} from "remotion";
import {
  evolvePath,
  getLength,
  getPointAtLength,
  interpolatePath,
  translatePath,
  scalePath,
  reversePath,
} from "@remotion/paths";
import { makeCircle, makeStar, makeHeart, makeRect } from "@remotion/shapes";

const BACKGROUND = "#0a0a0a";

const COLORS = {
  coral: "#ff6b6b",
  teal: "#4ecdc4",
  blue: "#45b7d1",
  mint: "#96f2d7",
  yellow: "#ffd93d",
  purple: "#c084fc",
  pink: "#ff6b9d",
};

// Generate shape paths for demos
const circlePath = makeCircle({ radius: 50 }).path;
const starPath = makeStar({
  points: 5,
  innerRadius: 25,
  outerRadius: 50,
}).path;
const heartPath = makeHeart({ height: 100 }).path;
const rectPath = makeRect({ width: 100, height: 80 }).path;

// Section label component
const SectionLabel: React.FC<{
  text: string;
  color: string;
  x: number;
  y: number;
  opacity: number;
}> = ({ text, color, x, y, opacity }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: "translateX(-50%)",
      opacity,
      textAlign: "center",
    }}
  >
    <span
      style={{
        fontSize: 20,
        fontWeight: 700,
        fontFamily: "monospace",
        color,
        background: `${color}15`,
        padding: "6px 16px",
        borderRadius: 8,
        border: `1px solid ${color}40`,
      }}
    >
      {text}
    </span>
  </div>
);

// --- Section 1: Path Drawing with evolvePath ---
const PathDrawingSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // A decorative spiral-like SVG path
  const svgPath =
    "M 10 80 C 40 10, 65 10, 95 80 S 150 150, 180 80 C 210 10, 235 10, 265 80";

  const drawProgress = interpolate(frame, [10, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const { strokeDasharray, strokeDashoffset } = evolvePath(
    drawProgress,
    svgPath
  );

  const pathLength = getLength(svgPath);
  const currentLength = pathLength * drawProgress;
  const point = getPointAtLength(svgPath, Math.min(currentLength, pathLength - 0.1));

  const labelOpacity = interpolate(frame, [5, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dotScale = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 15, stiffness: 200 },
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        top: 200,
        width: 520,
        height: 340,
      }}
    >
      <SectionLabel
        text="evolvePath() + getPointAtLength()"
        color={COLORS.teal}
        x={260}
        y={0}
        opacity={labelOpacity}
      />

      <svg
        viewBox="-10 -10 290 180"
        width={480}
        height={260}
        style={{
          position: "absolute",
          left: 20,
          top: 50,
        }}
      >
        {/* Ghost path */}
        <path
          d={svgPath}
          fill="none"
          stroke="rgba(78, 205, 196, 0.15)"
          strokeWidth={3}
        />
        {/* Animated path */}
        <path
          d={svgPath}
          fill="none"
          stroke={COLORS.teal}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
        />
        {/* Dot at current point */}
        {drawProgress > 0 && (
          <circle
            cx={point.x}
            cy={point.y}
            r={6 * dotScale}
            fill={COLORS.yellow}
            style={{
              filter: "drop-shadow(0 0 6px rgba(255, 217, 61, 0.8))",
            }}
          />
        )}
      </svg>

      {/* Progress indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 10,
          left: 20,
          width: 480,
          height: 4,
          background: "rgba(255,255,255,0.1)",
          borderRadius: 2,
        }}
      >
        <div
          style={{
            width: `${drawProgress * 100}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.yellow})`,
            borderRadius: 2,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 22,
          right: 20,
          fontSize: 14,
          fontFamily: "monospace",
          color: "rgba(255,255,255,0.4)",
        }}
      >
        {Math.round(drawProgress * 100)}%
      </div>
    </div>
  );
};

// --- Section 2: Path Interpolation (morph) ---
const PathMorphSection: React.FC = () => {
  const frame = useCurrentFrame();

  // Morph between circle -> star -> heart -> rect -> circle
  const morphPaths = [circlePath, starPath, heartPath, rectPath, circlePath];
  const segmentDuration = 60;
  const totalDuration = segmentDuration * (morphPaths.length - 1);

  const progress = interpolate(frame, [10, 10 + totalDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const globalT = progress * (morphPaths.length - 1);
  const segmentIndex = Math.min(
    Math.floor(globalT),
    morphPaths.length - 2
  );
  const localT = globalT - segmentIndex;

  const morphedPath = interpolatePath(
    localT,
    morphPaths[segmentIndex],
    morphPaths[segmentIndex + 1]
  );

  const shapeNames = ["Circle", "Star", "Heart", "Rect", "Circle"];
  const currentName = shapeNames[segmentIndex];
  const nextName = shapeNames[segmentIndex + 1];

  const labelOpacity = interpolate(frame, [5, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        right: 80,
        top: 200,
        width: 520,
        height: 340,
      }}
    >
      <SectionLabel
        text="interpolatePath()"
        color={COLORS.pink}
        x={260}
        y={0}
        opacity={labelOpacity}
      />

      <div
        style={{
          position: "absolute",
          top: 60,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <svg
          viewBox="-10 -10 120 120"
          width={200}
          height={200}
        >
          <path
            d={morphedPath}
            fill={`${COLORS.pink}30`}
            stroke={COLORS.pink}
            strokeWidth={2}
          />
        </svg>

        {/* Shape name transition indicator */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginTop: 16,
            fontFamily: "monospace",
            fontSize: 18,
          }}
        >
          <span style={{ color: COLORS.pink, opacity: 1 - localT * 0.5 }}>
            {currentName}
          </span>
          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>
            &rarr;
          </span>
          <span style={{ color: COLORS.pink, opacity: 0.5 + localT * 0.5 }}>
            {nextName}
          </span>
        </div>

        {/* Morph stage dots */}
        <div
          style={{
            display: "flex",
            gap: 8,
            marginTop: 12,
          }}
        >
          {shapeNames.slice(0, -1).map((_, i) => (
            <div
              key={i}
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background:
                  i === segmentIndex
                    ? COLORS.pink
                    : i < segmentIndex
                      ? `${COLORS.pink}60`
                      : "rgba(255,255,255,0.2)",
                transition: "background 0.2s",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Section 3: Path Operations (translate, scale, reverse) ---
const PathOperationsSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const basePath = starPath;

  const entrySpring = spring({
    frame: frame - 5,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  // Translate animation
  const translateX = interpolate(frame, [20, 140, 160, 280], [0, 60, 60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(
    frame,
    [20, 80, 160, 220, 280],
    [0, -20, 20, -10, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const translatedPath = translatePath(basePath, translateX, translateY);

  // Scale animation
  const scaleVal = interpolate(frame, [20, 80, 160, 240, 280], [1, 1.5, 0.7, 1.3, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scaledPath = scalePath(basePath, scaleVal, scaleVal);

  // Reverse path with evolve to show direction
  const reversedPathStr = reversePath(basePath);
  const forwardProgress = interpolate(frame, [20, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const reverseProgress = interpolate(frame, [150, 270], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const forwardEvolve = evolvePath(forwardProgress, basePath);
  const reverseEvolve = evolvePath(reverseProgress, reversedPathStr);

  const labelOpacity = interpolate(frame, [5, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const operations = [
    {
      label: "translatePath()",
      color: COLORS.blue,
      path: translatedPath,
      evolve: null,
    },
    {
      label: "scalePath()",
      color: COLORS.yellow,
      path: scaledPath,
      evolve: null,
    },
    {
      label: "reversePath()",
      color: COLORS.purple,
      path: frame < 145 ? basePath : reversedPathStr,
      evolve: frame < 145 ? forwardEvolve : reverseEvolve,
    },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        transform: "translateX(-50%)",
        bottom: 40,
        width: 1760,
        height: 360,
      }}
    >
      <SectionLabel
        text="translatePath() &bull; scalePath() &bull; reversePath()"
        color={COLORS.blue}
        x={880}
        y={0}
        opacity={labelOpacity}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "flex-start",
          width: "100%",
          paddingTop: 50,
          opacity: entrySpring,
          transform: `translateY(${(1 - entrySpring) * 30}px)`,
        }}
      >
        {operations.map((op) => (
          <div
            key={op.label}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 220,
                height: 200,
                background: `${op.color}08`,
                border: `1px solid ${op.color}30`,
                borderRadius: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              <svg viewBox="-20 -20 140 140" width={180} height={180}>
                {/* Ghost */}
                <path
                  d={basePath}
                  fill="none"
                  stroke={`${op.color}20`}
                  strokeWidth={2}
                />
                {/* Animated */}
                <path
                  d={op.path}
                  fill={op.evolve ? "none" : `${op.color}25`}
                  stroke={op.color}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeDasharray={op.evolve?.strokeDasharray}
                  strokeDashoffset={op.evolve?.strokeDashoffset}
                />
              </svg>
            </div>
            <span
              style={{
                fontSize: 16,
                fontFamily: "monospace",
                color: op.color,
                fontWeight: 600,
              }}
            >
              {op.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const PathsDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100, mass: 0.6 },
  });

  const subtitleOpacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: BACKGROUND }}>
      {/* Subtle dot pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Title */}
      <Sequence from={0}>
        <div
          style={{
            position: "absolute",
            top: 50,
            width: "100%",
            textAlign: "center",
            transform: `translateY(${(1 - titleSpring) * -40}px)`,
            opacity: titleSpring,
          }}
        >
          <h1
            style={{
              fontSize: 64,
              fontWeight: 800,
              fontFamily: "sans-serif",
              margin: 0,
              background: `linear-gradient(135deg, ${COLORS.teal}, ${COLORS.pink}, ${COLORS.yellow})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: -1,
            }}
          >
            @remotion/paths
          </h1>
          <p
            style={{
              fontSize: 24,
              color: "rgba(255,255,255,0.45)",
              fontFamily: "sans-serif",
              fontWeight: 400,
              margin: "10px 0 0 0",
              opacity: subtitleOpacity,
            }}
          >
            Path drawing &bull; Morphing &bull; Transform operations
          </p>
        </div>
      </Sequence>

      {/* Path Drawing (top-left) */}
      <Sequence from={5}>
        <PathDrawingSection />
      </Sequence>

      {/* Path Morph (top-right) */}
      <Sequence from={5}>
        <PathMorphSection />
      </Sequence>

      {/* Path Operations (bottom) */}
      <Sequence from={5}>
        <PathOperationsSection />
      </Sequence>
    </AbsoluteFill>
  );
};
