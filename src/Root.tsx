import "./index.css";
import { Composition } from "remotion";
import { CANVAS_WIDTH, CANVAS_HEIGHT, FPS } from "./utils/styles";

// Core
import { CoreDemo } from "./compositions/core/CoreDemo";

// Shapes & Paths
import { ShapesDemo } from "./compositions/shapes/ShapesDemo";
import { PathsDemo } from "./compositions/paths/PathsDemo";

// Animation Utils, Noise, Motion Blur
import { AnimationUtilsDemo } from "./compositions/animation-utils/AnimationUtilsDemo";
import { NoiseDemo } from "./compositions/noise/NoiseDemo";
import { MotionBlurDemo } from "./compositions/motion-blur/MotionBlurDemo";

// Transitions
import { TransitionsDemo } from "./compositions/transitions/TransitionsDemo";

// Layout Utils & Fonts
import { LayoutUtilsDemo } from "./compositions/layout-utils/LayoutUtilsDemo";
import { FontsDemo } from "./compositions/fonts/FontsDemo";

// Effects
import { MatrixRain } from "./compositions/effects/MatrixRain";

// Extras
import { AnimatedEmojiDemo } from "./compositions/extras/AnimatedEmojiDemo";
import { GifDemo } from "./compositions/extras/GifDemo";
import { LottieDemo } from "./compositions/extras/LottieDemo";
import { LightLeaksDemo } from "./compositions/extras/LightLeaksDemo";
import { CaptionsDemo } from "./compositions/extras/CaptionsDemo";
import { RoundedTextBoxDemo } from "./compositions/extras/RoundedTextBoxDemo";
import { ZodTypesDemo } from "./compositions/extras/ZodTypesDemo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Core Remotion */}
      <Composition
        id="CoreDemo"
        component={CoreDemo}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />

      {/* Shapes */}
      <Composition
        id="ShapesDemo"
        component={ShapesDemo}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />

      {/* Paths */}
      <Composition
        id="PathsDemo"
        component={PathsDemo}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />

      {/* Animation Utils */}
      <Composition
        id="AnimationUtilsDemo"
        component={AnimationUtilsDemo}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />

      {/* Noise */}
      <Composition
        id="NoiseDemo"
        component={NoiseDemo}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />

      {/* Motion Blur */}
      <Composition
        id="MotionBlurDemo"
        component={MotionBlurDemo}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />

      {/* Transitions */}
      <Composition
        id="TransitionsDemo"
        component={TransitionsDemo}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />

      {/* Layout Utils */}
      <Composition
        id="LayoutUtilsDemo"
        component={LayoutUtilsDemo}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />

      {/* Fonts */}
      <Composition
        id="FontsDemo"
        component={FontsDemo}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />

      {/* Animated Emoji */}
      <Composition
        id="AnimatedEmojiDemo"
        component={AnimatedEmojiDemo}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />

      {/* GIF */}
      <Composition
        id="GifDemo"
        component={GifDemo}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />

      {/* Lottie */}
      <Composition
        id="LottieDemo"
        component={LottieDemo}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />

      {/* Light Leaks */}
      <Composition
        id="LightLeaksDemo"
        component={LightLeaksDemo}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />

      {/* Captions */}
      <Composition
        id="CaptionsDemo"
        component={CaptionsDemo}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />

      {/* Rounded Text Box */}
      <Composition
        id="RoundedTextBoxDemo"
        component={RoundedTextBoxDemo}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />

      {/* Zod Types */}
      <Composition
        id="ZodTypesDemo"
        component={ZodTypesDemo}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />

      {/* Effects */}
      <Composition
        id="MatrixRain"
        component={MatrixRain}
        durationInFrames={300}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
      />
    </>
  );
};
