import React from "react";
import {
  AbsoluteFill,
  Easing,
  Freeze,
  interpolate,
  Loop,
  Sequence,
  Series,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// ─── Constants ────────────────────────────────────────────────────

const BG = "#0a0a0a";

const COLORS = {
  purple: "#667eea",
  cyan: "#00d2ff",
  orange: "#f7971e",
  pink: "#ee9ca7",
  green: "#38ef7d",
  red: "#ff416c",
  blue: "#4facfe",
  gold: "#ffd200",
};

const monoFont = "'SF Mono', 'Fira Code', 'Cascadia Code', monospace";
const sansFont = "'Inter', 'SF Pro Display', system-ui, sans-serif";

// ─── Shared Components ────────────────────────────────────────────

const SectionTitle: React.FC<{ title: string; subtitle: string }> = ({
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });
  const y = interpolate(frame, [0, 12], [30, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 36,
        left: 0,
        right: 0,
        textAlign: "center",
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          fontSize: 44,
          fontWeight: 800,
          fontFamily: sansFont,
          letterSpacing: -1,
          background: "linear-gradient(135deg, #00d2ff, #667eea)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: 20,
          color: "rgba(255,255,255,0.4)",
          fontFamily: monoFont,
          marginTop: 6,
        }}
      >
        {subtitle}
      </div>
    </div>
  );
};

// ─── Section 1: Hooks Demo (frames 0–64) ─────────────────────────

const HooksSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();

  const items: { label: string; value: number | string; color: string }[] = [
    { label: "useCurrentFrame()", value: frame, color: COLORS.purple },
    { label: "fps", value: fps, color: COLORS.cyan },
    { label: "width", value: width, color: COLORS.orange },
    { label: "height", value: height, color: COLORS.pink },
    { label: "durationInFrames", value: durationInFrames, color: COLORS.green },
  ];

  return (
    <AbsoluteFill style={{ background: BG }}>
      <SectionTitle
        title="useCurrentFrame() & useVideoConfig()"
        subtitle="Core Hooks"
      />
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          gap: 36,
        }}
      >
        {items.map((item, i) => {
          const delay = i * 6;
          const enter = interpolate(frame, [delay, delay + 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });
          const scale = interpolate(frame, [delay, delay + 12], [0.7, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.back(1.5)),
          });

          return (
            <div
              key={item.label}
              style={{
                opacity: enter,
                transform: `scale(${scale})`,
                background: "rgba(255,255,255,0.04)",
                border: `2px solid ${item.color}50`,
                borderRadius: 20,
                padding: "32px 28px",
                textAlign: "center",
                minWidth: 190,
                backdropFilter: "blur(10px)",
              }}
            >
              <div
                style={{
                  fontSize: 52,
                  fontWeight: 900,
                  fontFamily: monoFont,
                  color: item.color,
                  marginBottom: 10,
                  textShadow: `0 0 30px ${item.color}40`,
                }}
              >
                {item.value}
              </div>
              <div
                style={{
                  fontSize: 15,
                  fontFamily: monoFont,
                  color: `${item.color}99`,
                }}
              >
                {item.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress bar */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          left: 200,
          right: 200,
          height: 4,
          background: "rgba(255,255,255,0.08)",
          borderRadius: 2,
        }}
      >
        <div
          style={{
            width: `${interpolate(frame, [0, 60], [0, 100], { extrapolateRight: "clamp" })}%`,
            height: "100%",
            background: "linear-gradient(90deg, #667eea, #00d2ff)",
            borderRadius: 2,
            boxShadow: "0 0 12px #00d2ff60",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ─── Section 2: Interpolate + Easing (frames 60–139) ─────────────

const InterpolateSection: React.FC = () => {
  const frame = useCurrentFrame();

  const easings: {
    label: string;
    easing: (t: number) => number;
    color: string;
  }[] = [
    {
      label: "bezier(.25,.1,.25,1)",
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      color: COLORS.purple,
    },
    {
      label: "elastic(1)",
      easing: Easing.elastic(1),
      color: COLORS.cyan,
    },
    {
      label: "bounce",
      easing: Easing.bounce,
      color: COLORS.orange,
    },
    {
      label: "inOut(quad)",
      easing: Easing.inOut(Easing.quad),
      color: COLORS.pink,
    },
    {
      label: "back(1.7)",
      easing: Easing.back(1.7),
      color: COLORS.green,
    },
  ];

  return (
    <AbsoluteFill style={{ background: BG }}>
      <SectionTitle
        title="interpolate() + Easing"
        subtitle="Mapping frames to animated values"
      />
      <div
        style={{
          position: "absolute",
          top: 140,
          left: 100,
          right: 100,
          bottom: 50,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-evenly",
        }}
      >
        {easings.map((e, i) => {
          const delay = i * 4;
          const progress = interpolate(frame, [delay, delay + 55], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: e.easing,
          });
          const trackWidth = 1350;
          const ballX = progress * trackWidth;
          const rotation = interpolate(
            frame,
            [delay, delay + 55],
            [0, 720],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: e.easing,
            },
          );

          const rowOpacity = interpolate(frame, [0, 8], [0, 1], {
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={e.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                opacity: rowOpacity,
              }}
            >
              {/* Label */}
              <div
                style={{
                  width: 200,
                  textAlign: "right",
                  fontSize: 19,
                  fontWeight: 700,
                  color: e.color,
                  fontFamily: monoFont,
                }}
              >
                {e.label}
              </div>

              {/* Track */}
              <div
                style={{
                  flex: 1,
                  height: 3,
                  background: "rgba(255,255,255,0.06)",
                  borderRadius: 2,
                  position: "relative",
                }}
              >
                {/* Trail */}
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: Math.max(0, ballX),
                    height: "100%",
                    background: `linear-gradient(90deg, transparent, ${e.color}80)`,
                    borderRadius: 2,
                  }}
                />
                {/* Ball */}
                <div
                  style={{
                    position: "absolute",
                    left: ballX - 24,
                    top: -23,
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: `radial-gradient(circle at 35% 35%, ${e.color}, ${e.color}88)`,
                    transform: `rotate(${rotation}deg)`,
                    boxShadow: `0 0 24px ${e.color}60, 0 4px 12px rgba(0,0,0,0.3)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 3,
                      background: "rgba(0,0,0,0.25)",
                    }}
                  />
                </div>
              </div>

              {/* Value readout */}
              <div
                style={{
                  width: 60,
                  fontSize: 17,
                  fontFamily: monoFont,
                  color: "rgba(255,255,255,0.35)",
                  textAlign: "right",
                }}
              >
                {progress.toFixed(2)}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ─── Section 3: Spring Animations (frames 130–204) ────────────────

const SpringSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const springs: {
    label: string;
    config: { mass: number; damping: number; stiffness: number };
    color: string;
  }[] = [
    {
      label: "Gentle",
      config: { mass: 1, damping: 12, stiffness: 80 },
      color: COLORS.purple,
    },
    {
      label: "Bouncy",
      config: { mass: 0.5, damping: 4, stiffness: 200 },
      color: COLORS.cyan,
    },
    {
      label: "Heavy",
      config: { mass: 5, damping: 30, stiffness: 200 },
      color: COLORS.orange,
    },
    {
      label: "Stiff",
      config: { mass: 1, damping: 20, stiffness: 400 },
      color: COLORS.pink,
    },
    {
      label: "Wobbly",
      config: { mass: 2, damping: 6, stiffness: 120 },
      color: COLORS.green,
    },
  ];

  return (
    <AbsoluteFill style={{ background: BG }}>
      <SectionTitle
        title="spring() Physics"
        subtitle="Different mass, damping & stiffness"
      />
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          height: "100%",
          paddingBottom: 140,
          gap: 80,
        }}
      >
        {springs.map((s) => {
          const value = spring({ frame, fps, config: s.config });
          const y = interpolate(value, [0, 1], [350, 0]);
          const size = 90 + value * 20;

          return (
            <div key={s.label} style={{ textAlign: "center" }}>
              {/* Animated square */}
              <div
                style={{
                  width: size,
                  height: size,
                  borderRadius: 22,
                  background: `linear-gradient(135deg, ${s.color}, ${s.color}aa)`,
                  transform: `translateY(${y}px)`,
                  boxShadow: `0 ${Math.max(4, 30 - y * 0.08)}px ${Math.max(8, 50 - y * 0.12)}px ${s.color}30`,
                  opacity: 0.15 + value * 0.85,
                }}
              />
              {/* Label */}
              <div
                style={{
                  marginTop: 24,
                  fontSize: 24,
                  fontWeight: 800,
                  color: s.color,
                  fontFamily: sansFont,
                }}
              >
                {s.label}
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontSize: 13,
                  fontFamily: monoFont,
                  color: "rgba(255,255,255,0.35)",
                }}
              >
                m:{s.config.mass} d:{s.config.damping} k:{s.config.stiffness}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ─── Section 4: Sequence + Series (frames 200–259) ────────────────

const SequenceBlock: React.FC<{
  color: string;
  index: number;
}> = ({ color, index }) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(frame, [30, 40], [1, 0], {
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(enter, exit);
  const slideX = interpolate(frame, [0, 10], [-80, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        left: index * 330 + 10,
        top: 10,
        width: 310,
        height: 180,
        borderRadius: 18,
        background: `linear-gradient(135deg, ${color}, ${color}99)`,
        opacity,
        transform: `translateX(${slideX}px) scale(${0.85 + enter * 0.15})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: `0 8px 32px ${color}25`,
      }}
    >
      <div
        style={{
          fontSize: 28,
          fontWeight: 800,
          color: "rgba(0,0,0,0.45)",
          fontFamily: sansFont,
        }}
      >
        Seq {index + 1}
      </div>
      <div
        style={{
          fontSize: 14,
          color: "rgba(0,0,0,0.3)",
          fontFamily: monoFont,
          marginTop: 4,
        }}
      >
        from={index * 10}
      </div>
    </div>
  );
};

const SeriesBlock: React.FC<{
  color: string;
  index: number;
}> = ({ color, index }) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(2)),
  });
  const scaleY = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: index * 342 + 10,
          top: 10,
          width: 322,
          height: 180,
          borderRadius: 18,
          background: `linear-gradient(135deg, ${color}cc, ${color}77)`,
          border: `2px solid ${color}40`,
          opacity: enter,
          transform: `scaleY(${scaleY})`,
          transformOrigin: "bottom center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 8px 32px ${color}20`,
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 800,
            color: "rgba(255,255,255,0.7)",
            fontFamily: sansFont,
          }}
        >
          Part {index + 1}
        </div>
        <div
          style={{
            fontSize: 14,
            color: "rgba(255,255,255,0.35)",
            fontFamily: monoFont,
            marginTop: 4,
          }}
        >
          offset={index === 0 ? "0" : "-5"}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SequenceSeriesSection: React.FC = () => {
  const seqColors = [
    COLORS.purple,
    COLORS.cyan,
    COLORS.orange,
    COLORS.pink,
    COLORS.green,
  ];

  return (
    <AbsoluteFill style={{ background: BG }}>
      <SectionTitle
        title="Sequence & Series"
        subtitle="Timed composition building blocks"
      />

      {/* Top: Sequence demo */}
      <div
        style={{
          position: "absolute",
          top: 128,
          left: 80,
          right: 80,
          height: 260,
        }}
      >
        <div
          style={{
            fontSize: 20,
            fontFamily: monoFont,
            color: `${COLORS.purple}99`,
            marginBottom: 14,
          }}
        >
          {"<Sequence from={n} durationInFrames={40}>"}
        </div>
        <div style={{ position: "relative", height: 200 }}>
          {seqColors.map((color, i) => (
            <Sequence key={i} from={i * 10} durationInFrames={45}>
              <SequenceBlock color={color} index={i} />
            </Sequence>
          ))}
        </div>
      </div>

      {/* Bottom: Series demo */}
      <div
        style={{
          position: "absolute",
          top: 550,
          left: 80,
          right: 80,
          height: 260,
        }}
      >
        <div
          style={{
            fontSize: 20,
            fontFamily: monoFont,
            color: `${COLORS.cyan}99`,
            marginBottom: 14,
          }}
        >
          {"<Series> with offset={-5}"}
        </div>
        <div style={{ position: "relative", height: 200 }}>
          <Series>
            {seqColors.map((color, i) => (
              <Series.Sequence
                key={i}
                durationInFrames={20}
                offset={i === 0 ? 0 : -5}
              >
                <SeriesBlock color={color} index={i} />
              </Series.Sequence>
            ))}
          </Series>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Section 5: Loop & Freeze (frames 250–299) ───────────────────

const OrbitAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const rotation = interpolate(frame, [0, 30], [0, 360]);
  const pulse = interpolate(frame, [0, 15, 30], [0.6, 1.2, 0.6]);
  const hue = interpolate(frame, [0, 30], [0, 360]);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {[0, 1, 2, 3].map((i) => {
        const angle = ((rotation + i * 90) * Math.PI) / 180;
        const radius = 100;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const size = 44 * pulse;
        const h = (hue + i * 90) % 360;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              width: size,
              height: size,
              borderRadius: "50%",
              background: `hsl(${h}, 80%, 60%)`,
              transform: `translate(${x}px, ${y}px)`,
              boxShadow: `0 0 28px hsl(${h}, 80%, 60%)`,
            }}
          />
        );
      })}
      {/* Center dot */}
      <div
        style={{
          width: 30 * pulse,
          height: 30 * pulse,
          borderRadius: "50%",
          background: "white",
          boxShadow: "0 0 30px rgba(255,255,255,0.5)",
        }}
      />
    </div>
  );
};

const LoopFreezeSection: React.FC = () => {
  const frame = useCurrentFrame();
  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: BG }}>
      <SectionTitle
        title="Loop & Freeze"
        subtitle="Repeating and pausing animations"
      />
      <div
        style={{
          position: "absolute",
          top: 130,
          left: 60,
          right: 60,
          bottom: 50,
          display: "flex",
          gap: 40,
          opacity: enterOpacity,
        }}
      >
        {/* Loop side */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 20,
              fontFamily: monoFont,
              color: `${COLORS.orange}99`,
              marginBottom: 14,
              textAlign: "center",
            }}
          >
            {"<Loop durationInFrames={30}>"}
          </div>
          <div
            style={{
              flex: 1,
              border: `1px solid rgba(255,255,255,0.08)`,
              borderRadius: 24,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <Loop durationInFrames={30}>
              <OrbitAnimation />
            </Loop>
            {/* "LOOPING" badge */}
            <div
              style={{
                position: "absolute",
                bottom: 20,
                left: 0,
                right: 0,
                textAlign: "center",
                fontSize: 16,
                fontFamily: monoFont,
                color: `${COLORS.orange}66`,
                letterSpacing: 4,
              }}
            >
              LOOPING
            </div>
          </div>
        </div>

        {/* Freeze side */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 20,
              fontFamily: monoFont,
              color: `${COLORS.pink}99`,
              marginBottom: 14,
              textAlign: "center",
            }}
          >
            {"<Freeze frame={15}>"}
          </div>
          <div
            style={{
              flex: 1,
              border: `1px solid rgba(255,255,255,0.08)`,
              borderRadius: 24,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <Freeze frame={15}>
              <OrbitAnimation />
            </Freeze>
            {/* "FROZEN" badge */}
            <div
              style={{
                position: "absolute",
                bottom: 20,
                left: 0,
                right: 0,
                textAlign: "center",
                fontSize: 16,
                fontFamily: monoFont,
                color: `${COLORS.pink}66`,
                letterSpacing: 4,
              }}
            >
              FROZEN AT FRAME 15
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Main Composition ─────────────────────────────────────────────

export const CoreDemo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: BG }}>
      {/* Section 1: Hooks (frames 0–64) */}
      <Sequence from={0} durationInFrames={65}>
        <HooksSection />
      </Sequence>

      {/* Section 2: Interpolate + Easing (frames 60–139) */}
      <Sequence from={60} durationInFrames={80}>
        <InterpolateSection />
      </Sequence>

      {/* Section 3: Spring Physics (frames 135–209) */}
      <Sequence from={135} durationInFrames={75}>
        <SpringSection />
      </Sequence>

      {/* Section 4: Sequence & Series (frames 205–259) */}
      <Sequence from={205} durationInFrames={55}>
        <SequenceSeriesSection />
      </Sequence>

      {/* Section 5: Loop & Freeze (frames 255–299) */}
      <Sequence from={255} durationInFrames={45}>
        <LoopFreezeSection />
      </Sequence>
    </AbsoluteFill>
  );
};
