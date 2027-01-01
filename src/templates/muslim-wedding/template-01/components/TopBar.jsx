import MusicPlayer from "@shared/components/MusicPlayer/MusicPlayer.jsx";

export default function TopBar({ musicPlaying, onMusicToggle, musicError, musicEnabled = true }) {
  return (
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Wedding invitation home">
        بِسْمِ اللَّهِ
      </a>
      {musicEnabled ? (
        <MusicPlayer
          playing={musicPlaying}
          onToggle={onMusicToggle}
          playLabel={musicError ? "Add music file" : "Play music"}
        />
      ) : null}
    </header>
  );
}