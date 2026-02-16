import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Sequence } from "remotion";
import {
  makeTransform,
  rotate,
  scale,
  translate,
  skew,
  rotateY,
  rotateX,
  translateX,
  interpolateStyles,
} from "@remotion/animation-utils";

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
    }}
  >
    {text}
  </div>
);

const TransformShowcase: React.FC = () => {
  const frame = useCurrentFrame();

  const rotateAngle = interpolate(frame, [0, 150], [0, 360]);
  const scaleVal = interpolate(frame, [0, 75, 150], [0.5, 1.5, 0.5]);
  const translateVal = interpolate(frame, [0, 75, 150], [-100, 100, -100]);
  const skewVal = interpolate(frame, [0, 75, 150], [-15, 15, -15]);

  const shapes = [
    {
      label: "rotate + scale",
      color: "#ff6b6b",
      transform: makeTransform([rotate(rotateAngle, "deg"), scale(scaleVal)]),
    },
    {
      label: "translate + rotate",
      color: "#4ecdc4",
      transform: makeTransform([
        translateX(translateVal),
        rotate(rotateAngle * 0.5, "deg"),
      ]),
    },
    {
      label: "skew + scale",
      color: "#ffe66d",
      transform: makeTransform([skew(skewVal, "deg"), scale(scaleVal * 0.8)]),
    },
    {
      label: "rotateX + rotateY",
      color: "#a29bfe",
      transform: makeTransform([
        rotateX(rotateAngle * 0.7, "deg"),
        rotateY(rotateAngle, "deg"),
      ]),
    },
    {
      label: "all combined",
      color: "#fd79a8",
      transform: makeTransform([
        translate(translateVal * 0.3, translateVal * 0.2),
        rotate(rotateAngle * 0.5, "deg"),
        scale(scaleVal * 0.7 + 0.3),
        skew(skewVal * 0.3, "deg"),
      ]),
    },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: BACKGROUND }}>
      <Label text="@remotion/animation-utils" />
      <SectionTitle text="makeTransform()" />
      <div
        style={{
          position: "absolute",
          top: 200,
          left: 0,
          right: 0,
          bottom: 100,
          display: "flex",
          justifyContent: "space-evenly",
          alignItems: "center",
        }}
      >
        {shapes.map(({ label, color, transform }) => (
          <div
            key={label}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                width: 140,
                height: 140,
                backgroundColor: color,
                borderRadius: 16,
                transform,
                boxShadow: `0 0 30px ${color}66`,
              }}
            />
            <div
              style={{
                fontFamily: "monospace",
                fontSize: 18,
                color: color,
                textAlign: "center",
                maxWidth: 160,
              }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const InterpolateStylesShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 150], [0, 1], {
    extrapolateRight: "clamp",
  });

  const boxStyle = interpolateStyles(
    progress,
    [0, 0.25, 0.5, 0.75, 1],
    [
      {
        width: 100,
        height: 100,
        borderRadius: 0,
        backgroundColor: "#ff6b6b",
        boxShadow: "0 0 20px #ff6b6b88",
      },
      {
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: "#4ecdc4",
        boxShadow: "0 0 40px #4ecdc488",
      },
      {
        width: 300,
        height: 150,
        borderRadius: 20,
        backgroundColor: "#ffe66d",
        boxShadow: "0 0 60px #ffe66d88",
      },
      {
        width: 180,
        height: 180,
        borderRadius: 90,
        backgroundColor: "#a29bfe",
        boxShadow: "0 0 40px #a29bfe88",
      },
      {
        width: 250,
        height: 250,
        borderRadius: 30,
        backgroundColor: "#fd79a8",
        boxShadow: "0 0 50px #fd79a888",
      },
    ]
  );

  const cardStyle = interpolateStyles(
    progress,
    [0, 0.5, 1],
    [
      {
        borderColor: "#ff6b6b",
        borderWidth: 2,
        paddingLeft: 20,
        paddingRight: 20,
        paddingTop: 10,
        paddingBottom: 10,
      },
      {
        borderColor: "#4ecdc4",
        borderWidth: 4,
        paddingLeft: 40,
        paddingRight: 40,
        paddingTop: 20,
        paddingBottom: 20,
      },
      {
        borderColor: "#fd79a8",
        borderWidth: 2,
        paddingLeft: 20,
        paddingRight: 20,
        paddingTop: 10,
        paddingBottom: 10,
      },
    ]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: BACKGROUND }}>
      <Label text="@remotion/animation-utils" />
      <SectionTitle text="interpolateStyles()" />
      <div
        style={{
          position: "absolute",
          top: 200,
          left: 0,
          right: 0,
          bottom: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 120,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 30,
          }}
        >
          <div style={boxStyle} />
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 20,
              color: "#888",
            }}
          >
            shape morphing
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 30,
          }}
        >
          <div
            style={{
              ...cardStyle,
              borderStyle: "solid",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontFamily: "sans-serif",
                fontSize: 32,
                fontWeight: "bold",
                color: "#fff",
              }}
            >
              Styled Card
            </div>
          </div>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 20,
              color: "#888",
            }}
          >
            border & padding
          </div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: "monospace",
          fontSize: 22,
          color: "#555",
        }}
      >
        progress: {(progress * 100).toFixed(0)}%
      </div>
    </AbsoluteFill>
  );
};

export const AnimationUtilsDemo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={150}>
        <TransformShowcase />
      </Sequence>
      <Sequence from={150} durationInFrames={150}>
        <InterpolateStylesShowcase />
      </Sequence>
    </AbsoluteFill>
  );
};
