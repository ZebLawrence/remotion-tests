import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Lottie } from "@remotion/lottie";
import type { LottieAnimationData } from "@remotion/lottie";

// Minimal inline Lottie animation: bouncing circle
const bouncingCircle: LottieAnimationData = {
  v: "5.7.1",
  fr: 30,
  ip: 0,
  op: 60,
  w: 200,
  h: 200,
  layers: [
    {
      ty: 4,
      nm: "Circle",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            {
              i: { x: 0.667, y: 1 },
              o: { x: 0.333, y: 0 },
              t: 0,
              s: [100, 150, 0],
              to: [0, -10, 0],
              ti: [0, 0, 0],
            },
            {
              i: { x: 0.667, y: 1 },
              o: { x: 0.333, y: 0 },
              t: 15,
              s: [100, 50, 0],
              to: [0, 0, 0],
              ti: [0, -10, 0],
            },
            {
              i: { x: 0.667, y: 1 },
              o: { x: 0.333, y: 0 },
              t: 30,
              s: [100, 150, 0],
              to: [0, -10, 0],
              ti: [0, 0, 0],
            },
            {
              i: { x: 0.667, y: 1 },
              o: { x: 0.333, y: 0 },
              t: 45,
              s: [100, 50, 0],
              to: [0, 0, 0],
              ti: [0, -10, 0],
            },
            { t: 60, s: [100, 150, 0] },
          ],
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      shapes: [
        {
          ty: "el",
          d: 1,
          s: { a: 0, k: [80, 80] },
          p: { a: 0, k: [0, 0] },
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.384, 0.459, 0.957, 1] },
          o: { a: 0, k: 100 },
          r: 1,
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
  ],
};

// Spinning square animation
const spinningSquare: LottieAnimationData = {
  v: "5.7.1",
  fr: 30,
  ip: 0,
  op: 60,
  w: 200,
  h: 200,
  layers: [
    {
      ty: 4,
      nm: "Square",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], i: { x: [0.5], y: [1] }, o: { x: [0.5], y: [0] } },
            { t: 60, s: [360] },
          ],
        },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      shapes: [
        {
          ty: "rc",
          d: 1,
          s: { a: 0, k: [60, 60] },
          p: { a: 0, k: [0, 0] },
          r: { a: 0, k: 8 },
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.937, 0.325, 0.314, 1] },
          o: { a: 0, k: 100 },
          r: 1,
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
  ],
};

// Pulsing ring animation
const pulsingRing: LottieAnimationData = {
  v: "5.7.1",
  fr: 30,
  ip: 0,
  op: 60,
  w: 200,
  h: 200,
  layers: [
    {
      ty: 4,
      nm: "Ring",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [100], i: { x: [0.5], y: [1] }, o: { x: [0.5], y: [0] } },
            { t: 30, s: [40], i: { x: [0.5], y: [1] }, o: { x: [0.5], y: [0] } },
            { t: 60, s: [100] },
          ],
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            {
              t: 0,
              s: [80, 80, 100],
              i: { x: [0.5, 0.5, 0.5], y: [1, 1, 1] },
              o: { x: [0.5, 0.5, 0.5], y: [0, 0, 0] },
            },
            {
              t: 30,
              s: [120, 120, 100],
              i: { x: [0.5, 0.5, 0.5], y: [1, 1, 1] },
              o: { x: [0.5, 0.5, 0.5], y: [0, 0, 0] },
            },
            { t: 60, s: [80, 80, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: "el",
          d: 1,
          s: { a: 0, k: [80, 80] },
          p: { a: 0, k: [0, 0] },
        },
        {
          ty: "st",
          c: { a: 0, k: [0.18, 0.84, 0.45, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 6 },
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
  ],
};

const animations = [
  { data: bouncingCircle, label: "Bouncing Circle", color: "#6275f4" },
  { data: spinningSquare, label: "Spinning Square", color: "#ef5350" },
  { data: pulsingRing, label: "Pulsing Ring", color: "#2ed673" },
];

export const LottieDemo: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0a0a",
        fontFamily: "sans-serif",
      }}
    >
      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 60,
          width: "100%",
          textAlign: "center",
          opacity: titleOpacity,
        }}
      >
        <h1
          style={{
            fontSize: 56,
            fontWeight: "bold",
            color: "#fff",
            margin: 0,
          }}
        >
          @remotion/lottie
        </h1>
        <p style={{ fontSize: 24, color: "#888", marginTop: 12 }}>
          Play Lottie animations synced to Remotion&apos;s timeline
        </p>
      </div>

      {/* Animations Row */}
      <div
        style={{
          position: "absolute",
          top: 240,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 80,
        }}
      >
        {animations.map((anim, i) => {
          const delay = i * 12;
          const opacity = interpolate(frame, [delay, delay + 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={anim.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                opacity,
              }}
            >
              <div
                style={{
                  width: 300,
                  height: 300,
                  borderRadius: 24,
                  backgroundColor: "rgba(255,255,255,0.03)",
                  border: `1px solid ${anim.color}33`,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  overflow: "hidden",
                }}
              >
                <Lottie
                  animationData={anim.data}
                  loop
                  playbackRate={1}
                  style={{ width: 200, height: 200 }}
                />
              </div>
              <span
                style={{
                  marginTop: 16,
                  fontSize: 22,
                  color: anim.color,
                  fontWeight: 600,
                }}
              >
                {anim.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* API Info */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 40,
          opacity: interpolate(frame, [50, 70], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {["animationData", "loop", "playbackRate", "direction"].map((prop) => (
          <code
            key={prop}
            style={{
              fontSize: 20,
              color: "#fbbf24",
              backgroundColor: "rgba(251,191,36,0.1)",
              padding: "6px 16px",
              borderRadius: 8,
            }}
          >
            {prop}
          </code>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: 30,
          width: "100%",
          textAlign: "center",
          fontSize: 18,
          color: "#555",
        }}
      >
        Inline Lottie JSON data &middot; Synced to useCurrentFrame()
      </div>
    </AbsoluteFill>
  );
};
