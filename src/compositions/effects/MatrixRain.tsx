import React, { useRef, useEffect, useMemo } from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { noise2D } from "@remotion/noise";
import { loadFont } from "@remotion/google-fonts/NotoSansMono";
import { CANVAS_WIDTH, CANVAS_HEIGHT } from "../../utils/styles";

const { fontFamily } = loadFont("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

const KATAKANA =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン";
const LATIN = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DIGITS = "0123456789";
const SYMBOLS = "!@#$%^&*+-=<>?";
const CHAR_POOL = KATAKANA + LATIN + DIGITS + SYMBOLS;

const SEED = "matrix-rain";

interface ColumnConfig {
  x: number;
  speed: number;
  trailLength: number;
  startOffset: number;
  flickerRate: number;
  cycleHeight: number;
}

interface MatrixRainProps {
  fontSize?: number;
  speed?: number;
  density?: number;
  color?: string;
  headColor?: string;
  backgroundColor?: string;
  flickerRate?: number;
}

export const MatrixRain: React.FC<MatrixRainProps> = ({
  fontSize = 20,
  speed: speedMultiplier = 1,
  density = 0.85,
  color = "#00ff41",
  headColor = "#ffffff",
  backgroundColor = "#000000",
  flickerRate = 4,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const numCols = Math.floor(CANVAS_WIDTH / fontSize);
  const canvasRows = Math.ceil(CANVAS_HEIGHT / fontSize);

  const columns: ColumnConfig[] = useMemo(() => {
    const cols: ColumnConfig[] = [];
    for (let i = 0; i < numCols; i++) {
      const activeNoise = noise2D(SEED + "-active", i * 0.5, 0);
      const isActive = (activeNoise + 1) / 2 < density;
      if (!isActive) continue;

      const baseSpeed = noise2D(SEED + "-speed", i * 0.3, 0);
      const rawSpeed =
        interpolate(baseSpeed, [-1, 1], [0.375, 1]) * speedMultiplier;

      const trailNoise = noise2D(SEED + "-trail", i * 0.4, 0);
      const trailLength = Math.floor(
        interpolate(trailNoise, [-1, 1], [15, 30]),
      );

      const startNoise = noise2D(SEED + "-start", i * 0.6, 0);
      const startOffset = Math.floor(
        interpolate(startNoise, [-1, 1], [0, canvasRows]),
      );

      const flickerNoise = noise2D(SEED + "-flicker", i * 0.2, 0);
      const colFlickerRate = Math.max(
        2,
        Math.floor(
          interpolate(flickerNoise, [-1, 1], [flickerRate - 2, flickerRate + 2]),
        ),
      );

      const cycleHeight = canvasRows + trailLength;

      // Quantize speed for seamless looping:
      // speed * durationInFrames must be an exact multiple of cycleHeight
      const k = Math.max(
        1,
        Math.round((rawSpeed * durationInFrames) / cycleHeight),
      );
      const quantizedSpeed = (k * cycleHeight) / durationInFrames;

      cols.push({
        x: i,
        speed: quantizedSpeed,
        trailLength,
        startOffset,
        flickerRate: colFlickerRate,
        cycleHeight,
      });
    }
    return cols;
  }, [numCols, canvasRows, density, speedMultiplier, flickerRate, durationInFrames]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear with background
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    ctx.font = `${fontSize}px ${fontFamily}, monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";

    for (const col of columns) {
      const headRow =
        (frame * col.speed + col.startOffset) % col.cycleHeight;

      for (let t = 0; t < col.trailLength; t++) {
        const row = headRow - t;
        const y = row * fontSize;

        if (y < -fontSize || y > CANVAS_HEIGHT) continue;

        // Character selection via noise — changes every flickerRate frames
        const flickerTime = Math.floor(frame / col.flickerRate);
        const charNoise = noise2D(
          SEED + "-char",
          col.x * 0.7 + t * 0.3,
          flickerTime * 0.1,
        );
        const charIndex =
          Math.floor(((charNoise + 1) / 2) * CHAR_POOL.length) %
          CHAR_POOL.length;
        const char = CHAR_POOL[charIndex];

        const x = col.x * fontSize + fontSize / 2;

        if (t === 0) {
          // Head character: bright with glow
          ctx.save();
          ctx.shadowColor = color;
          ctx.shadowBlur = 15;
          ctx.fillStyle = headColor;
          ctx.globalAlpha = 1;
          ctx.fillText(char, x, y);
          ctx.restore();
        } else {
          // Trail: quadratic fade from bright green to transparent
          const fade = 1 - t / col.trailLength;
          ctx.globalAlpha = fade * fade;
          ctx.fillStyle = color;
          ctx.fillText(char, x, y);
          ctx.globalAlpha = 1;
        }
      }
    }

    // Vignette overlay for cinematic depth
    const gradient = ctx.createRadialGradient(
      CANVAS_WIDTH / 2,
      CANVAS_HEIGHT / 2,
      CANVAS_WIDTH * 0.3,
      CANVAS_WIDTH / 2,
      CANVAS_HEIGHT / 2,
      CANVAS_WIDTH * 0.8,
    );
    gradient.addColorStop(0, "rgba(0,0,0,0)");
    gradient.addColorStop(1, "rgba(0,0,0,0.6)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  }, [frame, columns, fontSize, color, headColor, backgroundColor]);

  return (
    <AbsoluteFill style={{ backgroundColor }}>
      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        style={{ width: "100%", height: "100%" }}
      />
    </AbsoluteFill>
  );
};
