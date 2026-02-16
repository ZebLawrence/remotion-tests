import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Gif } from "@remotion/gif";

const GIF_URL =
  "https://media.giphy.com/media/3o7aCSPqXE5C6T8tBC/giphy.gif";

export const GifDemo: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const gifOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const infoOpacity = interpolate(frame, [40, 60], [0, 1], {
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
          @remotion/gif
        </h1>
        <p style={{ fontSize: 24, color: "#888", marginTop: 12 }}>
          Render GIFs synchronized to Remotion&apos;s timeline
        </p>
      </div>

      {/* GIF Display */}
      <div
        style={{
          position: "absolute",
          top: 200,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 80,
        }}
      >
        {/* Main GIF */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: gifOpacity,
          }}
        >
          <div
            style={{
              width: 500,
              height: 500,
              borderRadius: 20,
              overflow: "hidden",
              border: "2px solid rgba(255,255,255,0.1)",
              backgroundColor: "rgba(255,255,255,0.03)",
            }}
          >
            <Gif
              src={GIF_URL}
              width={500}
              height={500}
              fit="cover"
              playbackRate={1}
              style={{ width: "100%", height: "100%" }}
            />
          </div>
          <span
            style={{
              marginTop: 16,
              fontSize: 20,
              color: "#aaa",
            }}
          >
            fit: &quot;cover&quot; &middot; playbackRate: 1
          </span>
        </div>

        {/* API Info Panel */}
        <div
          style={{
            opacity: infoOpacity,
            display: "flex",
            flexDirection: "column",
            gap: 24,
            maxWidth: 500,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(255,255,255,0.05)",
              borderRadius: 16,
              padding: 32,
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <h3
              style={{
                fontSize: 28,
                color: "#e879f9",
                margin: "0 0 16px 0",
              }}
            >
              Gif Component API
            </h3>
            {[
              { prop: "src", desc: "URL of the GIF" },
              { prop: "width / height", desc: "Canvas dimensions" },
              { prop: "fit", desc: '"contain" | "cover" | "fill"' },
              { prop: "playbackRate", desc: "Speed multiplier" },
              { prop: "loopBehavior", desc: '"loop" | "pause-after-finish"' },
            ].map((item) => (
              <div
                key={item.prop}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 12,
                  marginBottom: 12,
                }}
              >
                <code
                  style={{
                    fontSize: 20,
                    color: "#fbbf24",
                    backgroundColor: "rgba(251,191,36,0.1)",
                    padding: "2px 8px",
                    borderRadius: 6,
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.prop}
                </code>
                <span style={{ fontSize: 18, color: "#999" }}>
                  {item.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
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
        GIF frame extraction synced to useCurrentFrame()
      </div>
    </AbsoluteFill>
  );
};
