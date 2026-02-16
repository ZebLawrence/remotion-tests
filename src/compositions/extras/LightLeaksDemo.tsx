import { AbsoluteFill, interpolate, useCurrentFrame, Sequence } from "remotion";
import { LightLeak } from "@remotion/light-leaks";

export const LightLeaksDemo: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const sceneOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0a0a",
        fontFamily: "sans-serif",
      }}
    >
      {/* Dark scene background */}
      <AbsoluteFill
        style={{
          opacity: sceneOpacity,
        }}
      >
        {/* Dark gradient base */}
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a0a 70%)",
          }}
        />

        {/* Scene content behind the light leak */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 600,
              height: 400,
              borderRadius: 24,
              background:
                "linear-gradient(135deg, #16213e 0%, #0f3460 50%, #533483 100%)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              boxShadow: "0 0 80px rgba(83,52,131,0.3)",
            }}
          >
            <span
              style={{
                fontSize: 36,
                color: "rgba(255,255,255,0.7)",
                fontWeight: 500,
              }}
            >
              Scene Content
            </span>
          </div>
        </div>

        {/* Light Leak Overlay */}
        <Sequence from={0}>
          <AbsoluteFill style={{ mixBlendMode: "screen" }}>
            <LightLeak seed={42} hueShift={0} />
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>

      {/* Title overlay */}
      <div
        style={{
          position: "absolute",
          top: 40,
          width: "100%",
          textAlign: "center",
          opacity: titleOpacity,
          zIndex: 10,
        }}
      >
        <h1
          style={{
            fontSize: 56,
            fontWeight: "bold",
            color: "#fff",
            margin: 0,
            textShadow: "0 2px 20px rgba(0,0,0,0.8)",
          }}
        >
          @remotion/light-leaks
        </h1>
        <p
          style={{
            fontSize: 24,
            color: "#ccc",
            marginTop: 12,
            textShadow: "0 2px 10px rgba(0,0,0,0.8)",
          }}
        >
          Cinematic light leak overlays for video compositions
        </p>
      </div>

      {/* Properties info */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 40,
          zIndex: 10,
          opacity: interpolate(frame, [40, 60], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {[
          { prop: "seed", value: "42" },
          { prop: "hueShift", value: "0" },
          { prop: "mixBlendMode", value: '"screen"' },
        ].map((item) => (
          <div
            key={item.prop}
            style={{
              backgroundColor: "rgba(0,0,0,0.6)",
              borderRadius: 12,
              padding: "10px 24px",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          >
            <code style={{ fontSize: 20, color: "#fbbf24" }}>
              {item.prop}:
            </code>{" "}
            <code style={{ fontSize: 20, color: "#a78bfa" }}>
              {item.value}
            </code>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
