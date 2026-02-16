import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Sequence,
  Easing,
} from "remotion";
import { Trail } from "@remotion/motion-blur";
import { CameraMotionBlur } from "@remotion/motion-blur";

const BACKGROUND = "#0a0a0a";

const Label: React.FC<{ text: string; top?: number }> = ({ text, top = 30 }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 0,
      right: 0,
      textAlign: "center",
      fontFamily: "sans-serif",
      fontSize: 28,
      color: "#888",
      letterSpacing: 2,
      zIndex: 10,
    }}
  >
    {text}
  </div>
);

const SectionTitle: React.FC<{ text: string }> = ({ text }) => (
  <div
    style={{
      position: "absolute",
      top: 80,
      left: 0,
      right: 0,
      textAlign: "center",
      fontFamily: "sans-serif",
      fontSize: 52,
      fontWeight: "bold",
      color: "#fff",
      zIndex: 10,
    }}
  >
    {text}
  </div>
);

const MovingBall: React.FC<{ color: string }> = ({ color }) => {
  const frame = useCurrentFrame();

  const x = interpolate(frame % 75, [0, 37, 75], [100, 700, 100], {
    easing: Easing.inOut(Easing.cubic),
  });
  const y = interpolate(frame % 75, [0, 37, 75], [0, -80, 0], {
    easing: Easing.inOut(Easing.quad),
  });

  return (
    <div
      style={{
        width: 80,
        height: 80,
        borderRadius: "50%",
        backgroundColor: color,
        boxShadow: `0 0 30px ${color}`,
        transform: `translateX(${x}px) translateY(${y}px)`,
      }}
    />
  );
};

const SpinningShape: React.FC<{ color: string }> = ({ color }) => {
  const frame = useCurrentFrame();
  const rotation = interpolate(frame, [0, 150], [0, 720]);

  return (
    <div
      style={{
        width: 70,
        height: 70,
        backgroundColor: color,
        borderRadius: 12,
        boxShadow: `0 0 25px ${color}`,
        transform: `rotate(${rotation}deg)`,
      }}
    />
  );
};

const TrailComparison: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BACKGROUND }}>
      <Label text="@remotion/motion-blur" />
      <SectionTitle text="<Trail> Component" />

      {/* Without Trail */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 200,
          width: 800,
        }}
      >
        <div
          style={{
            fontFamily: "sans-serif",
            fontSize: 30,
            color: "#ff6b6b",
            marginBottom: 30,
            textAlign: "center",
          }}
        >
          Without Motion Blur
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 60,
            alignItems: "flex-start",
            paddingLeft: 20,
          }}
        >
          <MovingBall color="#ff6b6b" />
          <SpinningShape color="#4ecdc4" />
        </div>
      </div>

      {/* With Trail */}
      <div
        style={{
          position: "absolute",
          left: 1000,
          top: 200,
          width: 800,
        }}
      >
        <div
          style={{
            fontFamily: "sans-serif",
            fontSize: 30,
            color: "#4ecdc4",
            marginBottom: 30,
            textAlign: "center",
          }}
        >
          With Trail (layers=6, lag=0.5)
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 60,
            alignItems: "flex-start",
            paddingLeft: 20,
          }}
        >
          <Trail layers={6} lagInFrames={0.5} trailOpacity={0.15}>
            <MovingBall color="#ff6b6b" />
          </Trail>
          <Trail layers={6} lagInFrames={0.5} trailOpacity={0.15}>
            <SpinningShape color="#4ecdc4" />
          </Trail>
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 200,
          bottom: 100,
          width: 2,
          backgroundColor: "#333",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: 50,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: "monospace",
          fontSize: 22,
          color: "#555",
        }}
      >
        {"<Trail layers={6} lagInFrames={0.5} trailOpacity={0.15}>"}
      </div>
    </AbsoluteFill>
  );
};

const MovingScene: React.FC = () => {
  const frame = useCurrentFrame();

  const orbitAngle = interpolate(frame, [0, 150], [0, Math.PI * 2]);
  const cameraX = interpolate(frame, [0, 75, 150], [0, 200, 0], {
    easing: Easing.inOut(Easing.cubic),
  });

  const items = [
    { color: "#ff6b6b", radius: 200, size: 60, speed: 1 },
    { color: "#4ecdc4", radius: 140, size: 50, speed: 1.5 },
    { color: "#ffe66d", radius: 280, size: 45, speed: 0.7 },
    { color: "#a29bfe", radius: 100, size: 70, speed: 2 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BACKGROUND,
        transform: `translateX(${-cameraX}px)`,
      }}
    >
      {/* Grid lines for motion reference */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={`grid-${i}`}
          style={{
            position: "absolute",
            left: i * 120 + cameraX * 0.2,
            top: 0,
            bottom: 0,
            width: 1,
            backgroundColor: "#1a1a1a",
          }}
        />
      ))}

      {/* Center label */}
      <div
        style={{
          position: "absolute",
          top: 480,
          left: 0,
          right: 0,
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-block",
            width: 20,
            height: 20,
            borderRadius: "50%",
            backgroundColor: "#fff",
            boxShadow: "0 0 20px #fff",
          }}
        />
      </div>

      {/* Orbiting items */}
      {items.map(({ color, radius, size, speed }, i) => {
        const angle = orbitAngle * speed + (i * Math.PI * 2) / items.length;
        const x = 960 + Math.cos(angle) * radius;
        const y = 500 + Math.sin(angle) * radius * 0.5;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - size / 2,
              top: y - size / 2,
              width: size,
              height: size,
              borderRadius: i % 2 === 0 ? "50%" : 8,
              backgroundColor: color,
              boxShadow: `0 0 ${size * 0.5}px ${color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const CameraBlurDemo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BACKGROUND }}>
      <Label text="@remotion/motion-blur" />
      <SectionTitle text="<CameraMotionBlur>" />

      {/* Without blur - top half */}
      <div
        style={{
          position: "absolute",
          top: 170,
          left: 60,
          right: 60,
          height: 360,
          overflow: "hidden",
          borderRadius: 16,
          border: "1px solid #333",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 20,
            fontFamily: "sans-serif",
            fontSize: 22,
            color: "#ff6b6b",
            zIndex: 10,
          }}
        >
          No CameraMotionBlur
        </div>
        <MovingScene />
      </div>

      {/* With blur - bottom half */}
      <div
        style={{
          position: "absolute",
          top: 560,
          left: 60,
          right: 60,
          height: 360,
          overflow: "hidden",
          borderRadius: 16,
          border: "1px solid #333",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 20,
            fontFamily: "sans-serif",
            fontSize: 22,
            color: "#4ecdc4",
            zIndex: 10,
          }}
        >
          CameraMotionBlur (shutterAngle=180, samples=10)
        </div>
        <CameraMotionBlur shutterAngle={180} samples={10}>
          <MovingScene />
        </CameraMotionBlur>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 30,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: "monospace",
          fontSize: 20,
          color: "#555",
        }}
      >
        {"<CameraMotionBlur shutterAngle={180} samples={10}>"}
      </div>
    </AbsoluteFill>
  );
};

export const MotionBlurDemo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={150}>
        <TrailComparison />
      </Sequence>
      <Sequence from={150} durationInFrames={150}>
        <CameraBlurDemo />
      </Sequence>
    </AbsoluteFill>
  );
};
