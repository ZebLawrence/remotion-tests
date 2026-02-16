import React from "react";
import { AbsoluteFill } from "remotion";
import {
  TransitionSeries,
  springTiming,
  linearTiming,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { none } from "@remotion/transitions/none";
import { CANVAS_WIDTH, CANVAS_HEIGHT } from "../../utils/styles";

const scenes: {
  label: string;
  gradient: string;
}[] = [
  {
    label: "Fade",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    label: "Slide",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  },
  {
    label: "Wipe",
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  },
  {
    label: "Flip",
    gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  },
  {
    label: "Clock Wipe",
    gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  },
  {
    label: "None",
    gradient: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
  },
  {
    label: "Done!",
    gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
  },
];

const Scene: React.FC<{ label: string; gradient: string }> = ({
  label,
  gradient,
}) => {
  return (
    <AbsoluteFill
      style={{
        background: gradient,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          fontSize: 80,
          fontWeight: "bold",
          color: "white",
          fontFamily: "sans-serif",
          textShadow: "0 4px 20px rgba(0,0,0,0.3)",
          textAlign: "center",
        }}
      >
        {label === "Done!" ? "All Transitions!" : `${label} Transition`}
      </div>
      <div
        style={{
          fontSize: 32,
          color: "rgba(255,255,255,0.8)",
          fontFamily: "sans-serif",
          marginTop: 16,
          textShadow: "0 2px 10px rgba(0,0,0,0.2)",
        }}
      >
        {label === "Done!"
          ? "Showcase Complete"
          : "@remotion/transitions"}
      </div>
    </AbsoluteFill>
  );
};

const SCENE_DURATION = 35;
const TRANSITION_DURATION = 15;

export const TransitionsDemo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <TransitionSeries>
        {/* Scene 1: Fade */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATION}>
          <Scene label={scenes[0].label} gradient={scenes[0].gradient} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 2: Slide */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATION}>
          <Scene label={scenes[1].label} gradient={scenes[1].gradient} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 3: Wipe */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATION}>
          <Scene label={scenes[2].label} gradient={scenes[2].gradient} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 4: Flip */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATION}>
          <Scene label={scenes[3].label} gradient={scenes[3].gradient} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={flip({ direction: "from-right" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 5: Clock Wipe */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATION}>
          <Scene label={scenes[4].label} gradient={scenes[4].gradient} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={clockWipe({
            width: CANVAS_WIDTH,
            height: CANVAS_HEIGHT,
          })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 6: None */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATION}>
          <Scene label={scenes[5].label} gradient={scenes[5].gradient} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={none()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 7: Done */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATION}>
          <Scene label={scenes[6].label} gradient={scenes[6].gradient} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
