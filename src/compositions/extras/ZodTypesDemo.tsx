import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { zColor } from "@remotion/zod-types";
import { z } from "zod";

// Demonstrate zColor schema validation
const colorSchema = z.object({
  primary: zColor(),
  secondary: zColor(),
  accent: zColor(),
});

type ColorScheme = z.infer<typeof colorSchema>;

const sampleColors: ColorScheme = {
  primary: "#e879f9",
  secondary: "#38bdf8",
  accent: "#34d399",
};

const colorEntries = [
  { key: "primary" as const, label: "Primary", color: sampleColors.primary },
  {
    key: "secondary" as const,
    label: "Secondary",
    color: sampleColors.secondary,
  },
  { key: "accent" as const, label: "Accent", color: sampleColors.accent },
];

export const ZodTypesDemo: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Validate at render time to show it works
  const validated = colorSchema.parse(sampleColors);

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
          @remotion/zod-types
        </h1>
        <p style={{ fontSize: 24, color: "#888", marginTop: 12 }}>
          Type-safe color props with Zod schema validation
        </p>
      </div>

      {/* Schema display and Color cards */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 60,
          padding: "0 100px",
        }}
      >
        {/* Schema Code Panel */}
        <div
          style={{
            opacity: interpolate(frame, [20, 40], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            flex: 1,
            maxWidth: 600,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 20,
              padding: 40,
            }}
          >
            <h3
              style={{
                fontSize: 24,
                color: "#fbbf24",
                margin: "0 0 24px 0",
              }}
            >
              Schema Definition
            </h3>
            <pre
              style={{
                fontSize: 22,
                lineHeight: 1.6,
                color: "#e2e8f0",
                margin: 0,
                fontFamily: "monospace",
              }}
            >
              <span style={{ color: "#c084fc" }}>{"import"}</span>
              {" { zColor } "}
              <span style={{ color: "#c084fc" }}>from</span>
              {'\n  "@remotion/zod-types";\n\n'}
              <span style={{ color: "#c084fc" }}>const</span>
              {" schema = z.object({\n"}
              {"  primary: "}
              <span style={{ color: "#34d399" }}>zColor()</span>
              {",\n"}
              {"  secondary: "}
              <span style={{ color: "#34d399" }}>zColor()</span>
              {",\n"}
              {"  accent: "}
              <span style={{ color: "#34d399" }}>zColor()</span>
              {",\n});"}
            </pre>
          </div>
        </div>

        {/* Color Cards */}
        <div
          style={{
            flex: 1,
            maxWidth: 600,
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          {colorEntries.map((entry, i) => {
            const delay = 30 + i * 12;
            const opacity = interpolate(frame, [delay, delay + 20], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const slideX = interpolate(frame, [delay, delay + 20], [30, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={entry.key}
                style={{
                  opacity,
                  transform: `translateX(${slideX}px)`,
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  backgroundColor: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 16,
                  padding: "24px 32px",
                }}
              >
                {/* Color swatch */}
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: 16,
                    backgroundColor: validated[entry.key],
                    boxShadow: `0 0 30px ${validated[entry.key]}44`,
                    flexShrink: 0,
                  }}
                />
                <div>
                  <div
                    style={{
                      fontSize: 26,
                      fontWeight: 600,
                      color: "#fff",
                      marginBottom: 4,
                    }}
                  >
                    {entry.label}
                  </div>
                  <code
                    style={{
                      fontSize: 22,
                      color: entry.color,
                    }}
                  >
                    {entry.color}
                  </code>
                  <span
                    style={{
                      marginLeft: 16,
                      fontSize: 16,
                      color: "#34d399",
                      backgroundColor: "rgba(52,211,153,0.1)",
                      padding: "2px 10px",
                      borderRadius: 6,
                    }}
                  >
                    validated
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Features row */}
      <div
        style={{
          position: "absolute",
          bottom: 70,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 40,
          opacity: interpolate(frame, [70, 90], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {[
          "Color picker in Remotion Studio",
          "Hex/RGB/RGBA validation",
          "Type-safe composition props",
        ].map((feature) => (
          <div
            key={feature}
            style={{
              fontSize: 20,
              color: "#888",
              backgroundColor: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 10,
              padding: "10px 24px",
            }}
          >
            {feature}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: 25,
          width: "100%",
          textAlign: "center",
          fontSize: 18,
          color: "#555",
        }}
      >
        zColor() enables the color picker UI in Remotion Studio
      </div>
    </AbsoluteFill>
  );
};
