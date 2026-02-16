import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Sequence } from "remotion";
import { noise2D, noise3D } from "@remotion/noise";

const BACKGROUND = "#0a0a0a";
const SEED = "remotion-showcase";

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

const Noise2DGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const time = frame * 0.02;

  const cols = 28;
  const rows = 14;
  const spacingX = 1920 / (cols + 1);
  const spacingY = (1080 - 200) / (rows + 1);
  const offsetY = 180;

  const dots: React.ReactNode[] = [];

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const nx = col * 0.15;
      const ny = row * 0.15;

      const noiseVal = noise2D(SEED, nx + time, ny + time);
      const noiseVal2 = noise2D(SEED + "-color", nx + time * 0.5, ny + time * 0.7);

      const baseSize = 8;
      const sizeMultiplier = interpolate(noiseVal, [-1, 1], [2, 22]);
      const size = baseSize + sizeMultiplier;

      const hue = interpolate(noiseVal2, [-1, 1], [180, 320]);
      const lightness = interpolate(noiseVal, [-1, 1], [20, 70]);
      const opacity = interpolate(noiseVal, [-1, 1], [0.3, 1]);

      const cx = (col + 1) * spacingX;
      const cy = offsetY + (row + 1) * spacingY;

      const offsetXNoise = noise2D(SEED + "-ox", nx + time * 0.8, ny) * 8;
      const offsetYNoise = noise2D(SEED + "-oy", nx, ny + time * 0.8) * 8;

      dots.push(
        <div
          key={`${row}-${col}`}
          style={{
            position: "absolute",
            left: cx + offsetXNoise - size / 2,
            top: cy + offsetYNoise - size / 2,
            width: size,
            height: size,
            borderRadius: "50%",
            backgroundColor: `hsl(${hue}, 80%, ${lightness}%)`,
            opacity,
            boxShadow: `0 0 ${size * 0.8}px hsl(${hue}, 80%, ${lightness}%)`,
          }}
        />
      );
    }
  }

  return (
    <AbsoluteFill style={{ backgroundColor: BACKGROUND }}>
      <Label text="@remotion/noise" />
      <SectionTitle text="noise2D() — Flowing Grid" />
      {dots}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: "monospace",
          fontSize: 20,
          color: "#555",
        }}
      >
        {cols * rows} dots driven by noise2D()
      </div>
    </AbsoluteFill>
  );
};

const Noise3DTerrain: React.FC = () => {
  const frame = useCurrentFrame();
  const time = frame * 0.015;

  const cols = 40;
  const rows = 20;
  const cellW = 1920 / cols;
  const cellH = 600 / rows;
  const offsetY = 220;

  const terrain: React.ReactNode[] = [];

  for (let row = rows - 1; row >= 0; row--) {
    for (let col = 0; col < cols; col++) {
      const nx = col * 0.12;
      const ny = row * 0.12;

      const height = noise3D(SEED, nx, ny, time);
      const heightNorm = interpolate(height, [-1, 1], [0, 1]);

      const elevation = heightNorm * 120;

      const hue = interpolate(heightNorm, [0, 0.3, 0.6, 1], [220, 180, 120, 30]);
      const sat = interpolate(heightNorm, [0, 1], [60, 90]);
      const light = interpolate(heightNorm, [0, 1], [15, 60]);

      const x = col * cellW;
      const y = offsetY + row * cellH - elevation;

      const depthFade = interpolate(row, [0, rows - 1], [0.3, 1]);

      terrain.push(
        <div
          key={`${row}-${col}`}
          style={{
            position: "absolute",
            left: x,
            top: y,
            width: cellW + 1,
            height: cellH + elevation * 0.3 + 2,
            backgroundColor: `hsl(${hue}, ${sat}%, ${light}%)`,
            opacity: depthFade,
          }}
        />
      );
    }
  }

  const particles: React.ReactNode[] = [];
  for (let i = 0; i < 60; i++) {
    const px = noise3D(SEED + "-px", i * 0.5, 0, time * 0.8);
    const py = noise3D(SEED + "-py", 0, i * 0.5, time * 0.8);
    const pz = noise3D(SEED + "-pz", i * 0.3, i * 0.3, time);

    const x = interpolate(px, [-1, 1], [100, 1820]);
    const y = interpolate(py, [-1, 1], [160, 900]);
    const size = interpolate(pz, [-1, 1], [2, 8]);
    const opacity = interpolate(pz, [-1, 1], [0.2, 0.8]);
    const hue = interpolate(pz, [-1, 1], [200, 60]);

    particles.push(
      <div
        key={`particle-${i}`}
        style={{
          position: "absolute",
          left: x - size / 2,
          top: y - size / 2,
          width: size,
          height: size,
          borderRadius: "50%",
          backgroundColor: `hsl(${hue}, 90%, 70%)`,
          opacity,
          boxShadow: `0 0 ${size * 2}px hsl(${hue}, 90%, 70%)`,
        }}
      />
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: BACKGROUND }}>
      <Label text="@remotion/noise" />
      <SectionTitle text="noise3D() — Terrain + Particles" />
      {terrain}
      {particles}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: "monospace",
          fontSize: 20,
          color: "#555",
        }}
      >
        3D noise driving elevation, color, and particle positions
      </div>
    </AbsoluteFill>
  );
};

export const NoiseDemo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={150}>
        <Noise2DGrid />
      </Sequence>
      <Sequence from={150} durationInFrames={150}>
        <Noise3DTerrain />
      </Sequence>
    </AbsoluteFill>
  );
};
