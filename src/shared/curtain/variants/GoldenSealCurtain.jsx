/**
 * Green floral “tap to open” intro (template-03 / customer override).
 */
export default function GoldenSealCurtain({
  visible,
  hiding,
  onOpen,
  onSkip,
  poster,
  videoSrc,
  tapLabel = "TAP TO OPEN",
  skipLabel = "SKIP INTRO",
  showSkip = true,
  autoplayVideo = false,
}) {
  if (!visible) return null;

  return (
    <div
      className={`curtain-layer curtain-golden${hiding ? " hide curtain-golden--open" : ""}`}
      role="dialog"
      aria-label="Opening invitation"
    >
      {videoSrc ? (
        <video
          className="curtain-golden__video"
          src={videoSrc}
          poster={poster}
          muted
          playsInline
          autoPlay={autoplayVideo}
          loop={autoplayVideo}
          preload={poster ? "none" : "metadata"}
        />
      ) : null}
      {!videoSrc && poster ? (
        <img className="curtain-golden__poster" src={poster} alt="" decoding="async" />
      ) : null}
      <div className="curtain-golden__panels" aria-hidden="true">
        <span className="curtain-golden__panel curtain-golden__panel--left" />
        <span className="curtain-golden__panel curtain-golden__panel--right" />
      </div>
      <button type="button" className="curtain-golden__seal" onClick={onOpen}>
        <span className="curtain-golden__seal-inner">{tapLabel}</span>
      </button>
      {showSkip ? (
        <button type="button" className="curtain-golden__skip" onClick={onSkip}>
          {skipLabel}
        </button>
      ) : null}
    </div>
  );
}