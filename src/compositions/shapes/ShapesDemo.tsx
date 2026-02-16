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
  Rect,
  Triangle,
  Circle,
  Ellipse,
  Heart,
  Star,
  Pie,
  Polygon,
} from "@remotion/shapes";

const BACKGROUND = "#0a0a0a";

interface ShapeEntry {
  name: string;
  color: string;
  render: (scale: number, rotation: number) => React.ReactNode;
}

const shapes: ShapeEntry[] = [
  {
    name: "Rect",
    color: "#ff6b6b",
    render: (scale) => (
      <Rect
        width={100 * scale}
        height={80 * scale}
        fill="#ff6b6b"
        stroke="#ff8787"
        strokeWidth={2}
        cornerRadius={8}
      />
    ),
  },
  {
    name: "Triangle",
    color: "#4ecdc4",
    render: (scale) => (
      <Triangle
        length={110 * scale}
        direction="up"
        fill="#4ecdc4"
        stroke="#6ee0d8"
        strokeWidth={2}
      />
    ),
  },
  {
    name: "Circle",
    color: "#45b7d1",
    render: (scale) => (
      <Circle
        radius={55 * scale}
        fill="#45b7d1"
        stroke="#68c8dd"
        strokeWidth={2}
      />
    ),
  },
  {
    name: "Ellipse",
    color: "#96f2d7",
    render: (scale) => (
      <Ellipse
        rx={65 * scale}
        ry={40 * scale}
        fill="#96f2d7"
        stroke="#b2f5e4"
        strokeWidth={2}
      />
    ),
  },
  {
    name: "Heart",
    color: "#ff6b9d",
    render: (scale) => (
      <Heart
        height={100 * scale}
        fill="#ff6b9d"
        stroke="#ff8eb3"
        strokeWidth={2}
      />
    ),
  },
  {
    name: "Star",
    color: "#ffd93d",
    render: (scale) => (
      <Star
        points={5}
        innerRadius={30 * scale}
        outerRadius={55 * scale}
        fill="#ffd93d"
        stroke="#ffe066"
        strokeWidth={2}
      />
    ),
  },
  {
    name: "Pie",
    color: "#c084fc",
    render: (scale, rotation) => (
      <Pie
        radius={55 * scale}
        progress={0.75}
        fill="#c084fc"
        stroke="#d4a0ff"
        strokeWidth={2}
        rotation={rotation}
      />
    ),
  },
  {
    name: "Polygon",
    color: "#fb923c",
    render: (scale) => (
      <Polygon
        points={6}
        radius={55 * scale}
        fill="#fb923c"
        stroke="#fdba74"
        strokeWidth={2}
      />
    ),
  },
];

const ShapeCard: React.FC<{
  shape: ShapeEntry;
  index: number;
}> = ({ shape, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entryDelay = index * 8;

  const scaleSpring = spring({
    frame: frame - entryDelay,
    fps,
    config: { damping: 12, stiffness: 120, mass: 0.8 },
  });

  const opacity = interpolate(frame - entryDelay, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rotation = interpolate(frame, [0, 300], [0, Math.PI * 2]);

  const floatY = Math.sin((frame + index * 20) * 0.04) * 6;

  const col = index % 4;
  const row = Math.floor(index / 4);
  const cellWidth = 1920 / 4;
  const cellHeight = 580 / 2;
  const x = col * cellWidth + cellWidth / 2;
  const y = row * cellHeight + cellHeight / 2 + 300;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + floatY,
        transform: `translate(-50%, -50%) scale(${scaleSpring})`,
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
      }}
    >
      <div
        style={{
          background: `${shape.color}15`,
          border: `1px solid ${shape.color}40`,
          borderRadius: 20,
          padding: 30,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 180,
          height: 160,
          boxShadow: `0 0 40px ${shape.color}20`,
        }}
      >
        {shape.render(scaleSpring, rotation)}
      </div>
      <span
        style={{
          color: shape.color,
          fontSize: 22,
          fontWeight: 600,
          fontFamily: "sans-serif",
          letterSpacing: 1,
        }}
      >
        {shape.name}
      </span>
    </div>
  );
};

export const ShapesDemo: React.FC = () => {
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

  // Phase 2: Animate properties (after shapes appear, ~frame 100+)
  const phase2Progress = interpolate(frame, [120, 280], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: BACKGROUND }}>
      {/* Subtle grid pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(${`rgba(255,255,255,0.03)`} 1px, transparent 1px),
            linear-gradient(90deg, ${`rgba(255,255,255,0.03)`} 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Title */}
      <Sequence from={0}>
        <div
          style={{
            position: "absolute",
            top: 60,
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
              background: "linear-gradient(135deg, #ff6b6b, #4ecdc4, #ffd93d)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: -1,
            }}
          >
            @remotion/shapes
          </h1>
          <p
            style={{
              fontSize: 26,
              color: "rgba(255,255,255,0.5)",
              fontFamily: "sans-serif",
              fontWeight: 400,
              margin: "12px 0 0 0",
              opacity: subtitleOpacity,
            }}
          >
            Rect &bull; Triangle &bull; Circle &bull; Ellipse &bull; Heart
            &bull; Star &bull; Pie &bull; Polygon
          </p>
        </div>
      </Sequence>

      {/* Shape grid */}
      <Sequence from={10}>
        {shapes.map((shape, i) => (
          <ShapeCard key={shape.name} shape={shape} index={i} />
        ))}
      </Sequence>

      {/* Animated glow ring for phase 2 */}
      {phase2Progress > 0 && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 1600 * phase2Progress,
            height: 1600 * phase2Progress,
            borderRadius: "50%",
            border: `2px solid rgba(78, 205, 196, ${0.15 * (1 - phase2Progress)})`,
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
