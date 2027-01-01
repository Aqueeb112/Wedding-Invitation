import { FaPause, FaPlay } from "react-icons/fa6";
import "./MusicPlayer.scss";

export default function MusicPlayer({
  playing,
  onToggle,
  playLabel = "Play music",
  pauseLabel = "Pause music",
}) {
  const ariaLabel = playing ? pauseLabel : playLabel;

  return (
    <button
      type="button"
      className={`music-toggle${playing ? " is-playing" : ""}`}
      aria-label={ariaLabel}
      title={ariaLabel}
      onClick={onToggle}
    >
      {playing ? (
        <FaPause className="music-icon" aria-hidden />
      ) : (
        <FaPlay className="music-icon" aria-hidden />
      )}
    </button>
  );
}