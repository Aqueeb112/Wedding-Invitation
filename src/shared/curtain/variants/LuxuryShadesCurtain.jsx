import loadGif from "@templates/muslim-wedding/template-01/assets/load.gif";

/**
 * Red shade curtain (Muslim luxury template-01).
 */
export default function LuxuryShadesCurtain({
  visible,
  hiding,
  onOpen,
  brideName,
  groomName,
  gifSrc = loadGif,
  tapHint = "Tap to open · music will play",
}) {
  if (!visible) return null;

  return (
    <div
      className={`curtain-layer curtain-intro mw-t01-curtain${hiding ? " hide" : ""}`}
      role="dialog"
      aria-label="Opening invitation"
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onOpen();
      }}
      tabIndex={0}
    >
      <div className="curtain-shade curtain-shade-left" />
      <div className="curtain-shade curtain-shade-right" />
      <div className="curtain-glow" />
      <div className="curtain-stage">
        <img src={gifSrc} alt="" className="curtain-gif" width={512} height={339} decoding="async" />
        <p className="curtain-caption">
          {brideName} <span>&</span> {groomName}
        </p>
        <p className="curtain-tap">{tapHint}</p>
      </div>
    </div>
  );
}