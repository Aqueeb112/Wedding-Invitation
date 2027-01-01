import loadGif from "../assets/load.gif";

export default function CurtainIntro({ brideName, groomName, visible, hiding, onOpen }) {
  if (!visible) return null;

  return (
    <div
      className={`curtain-intro${hiding ? " hide" : ""}`}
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
        <img src={loadGif} alt="" className="curtain-gif" width={512} height={339} decoding="async" />
        <p className="curtain-caption">
          {brideName} <span>&</span> {groomName}
        </p>
        <p className="curtain-tap">Tap to open · music will play</p>
      </div>
    </div>
  );
}