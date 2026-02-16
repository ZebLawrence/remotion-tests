import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const EMOJIS = [
  { char: "\u{1F525}", label: "Fire", color: "#ff6b35" },
  { char: "\u{2764}\u{FE0F}", label: "Red Heart", color: "#ef4444" },
  { char: "\u{1F44D}", label: "Thumbs Up", color: "#fbbf24" },
  { char: "\u{2728}", label: "Sparkles", color: "#a78bfa" },
  { char: "\u{1F680}", label: "Rocket", color: "#60a5fa" },
  { char: "\u{1F389}", label: "Party Popper", color: "#f472b6" },
  { char: "\u{1F929}", label: "Star Struck", color: "#facc15" },
  { char: "\u{1F4AF}", label: "100", color: "#f87171" },
];

export const AnimatedEmojiDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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
          @remotion/animated-emoji
        </h1>
        <p style={{ fontSize: 24, color: "#888", marginTop: 12 }}>
          Animated emoji components synced to Remotion&apos;s timeline
        </p>
      </div>

      {/* Emoji Grid */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 0,
          right: 0,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 40,
          padding: "0 120px",
        }}
      >
        {EMOJIS.map((emoji, i) => {
          const delay = i * 8;
          const entryProgress = interpolate(
            frame,
            [delay, delay + 20],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          const scale = interpolate(entryProgress, [0, 1], [0.5, 1]);
          const opacity = entryProgress;

          const bounce = spring({
            frame: Math.max(0, frame - delay - 15),
            fps,
            config: { damping: 8, stiffness: 150, mass: 0.5 },
          });
          const emojiScale = interpolate(bounce, [0, 1], [0.7, 1]);

          const pulse =
            Math.sin(((frame - delay) / fps) * Math.PI * 2) * 0.08 + 1;

          return (
            <div
              key={emoji.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                opacity,
                transform: `scale(${scale})`,
              }}
            >
              <div
                style={{
                  width: 180,
                  height: 180,
                  borderRadius: 24,
                  backgroundColor: "rgba(255,255,255,0.05)",
                  border: `1px solid ${emoji.color}44`,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  overflow: "hidden",
                }}
              >
                <span
                  style={{
                    fontSize: 96,
                    transform: `scale(${emojiScale * pulse})`,
                    display: "inline-block",
                  }}
                >
                  {emoji.char}
                </span>
              </div>
              <span
                style={{
                  marginTop: 12,
                  fontSize: 20,
                  color: emoji.color,
                  fontWeight: 500,
                }}
              >
                {emoji.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* API Info */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 32,
          opacity: interpolate(frame, [80, 100], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {["AnimatedEmoji", "emoji", "calculateSrc", "playbackRate"].map(
          (prop) => (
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
          )
        )}
      </div>

      {/* Footer note */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          width: "100%",
          textAlign: "center",
          fontSize: 20,
          color: "#555",
        }}
      >
        AnimatedEmoji syncs video playback to Remotion&apos;s frame timeline
      </div>
    </AbsoluteFill>
  );
};
