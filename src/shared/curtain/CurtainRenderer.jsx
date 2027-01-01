import GoldenSealCurtain from "./variants/GoldenSealCurtain.jsx";
import LuxuryShadesCurtain from "./variants/LuxuryShadesCurtain.jsx";
import VideoCurtain from "./variants/VideoCurtain.jsx";

const VARIANTS = {
  "luxury-shades": LuxuryShadesCurtain,
  "golden-seal": GoldenSealCurtain,
  video: VideoCurtain,
};

/**
 * Renders a curtain intro by variant key (template or customer instance).
 */
export default function CurtainRenderer({ curtain, state, onOpen, onBegin, onSkip, names }) {
  if (!curtain?.enabled) return null;

  const Component = VARIANTS[curtain.variant];
  if (!Component) return null;

  const { visible, hiding } = state;

  if (curtain.variant === "luxury-shades") {
    return (
      <Component
        visible={visible}
        hiding={hiding}
        onOpen={onOpen}
        brideName={names?.brideName}
        groomName={names?.groomName}
        gifSrc={curtain.gifSrc}
        tapHint={curtain.tapLabel}
      />
    );
  }

  if (curtain.variant === "golden-seal") {
    return (
      <Component
        visible={visible}
        hiding={hiding}
        onOpen={onOpen}
        onSkip={onSkip ?? onOpen}
        poster={curtain.poster}
        videoSrc={curtain.videoSrc}
        tapLabel={curtain.tapLabel}
        skipLabel={curtain.skipLabel}
        showSkip={curtain.showSkip !== false}
        autoplayVideo={curtain.autoplayVideo !== false}
      />
    );
  }

  if (curtain.variant === "video") {
    return (
      <Component
        visible={visible}
        hiding={hiding}
        onOpen={onOpen}
        onBegin={onBegin}
        videoSrc={curtain.videoSrc}
        poster={curtain.poster}
        tapLabel={curtain.tapLabel}
        tapToPlayLabel={curtain.tapToPlayLabel}
        skipLabel={curtain.skipLabel}
        autoplayVideo={curtain.autoplayVideo === true}
      />
    );
  }

  return null;
}