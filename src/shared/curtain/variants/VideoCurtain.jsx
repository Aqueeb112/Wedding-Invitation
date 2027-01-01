import { useCallback, useEffect, useRef, useState } from "react";

export default function VideoCurtain({
  visible,
  hiding,
  onOpen,
  /** Called once when user starts intro (e.g. start background music). */
  onBegin,
  videoSrc,
  poster,
  tapLabel = "Tap to open",
  tapToPlayLabel = "Tap to play",
  skipLabel = "Tap to skip",
  /** true = muted loop on load, one tap opens. false = one tap plays video once + onBegin, then opens when video ends or skip. */
  autoplayVideo = false,
}) {
  const videoRef = useRef(null);
  const [playbackStarted, setPlaybackStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!visible) {
      setPlaybackStarted(false);
      setIsPlaying(false);
    }
  }, [visible]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !visible || hiding || !autoplayVideo) return;

    video.muted = true;
    video.loop = true;
    const tryPlay = () => {
      video.play().catch(() => {});
    };
    tryPlay();
    video.addEventListener("loadeddata", tryPlay);
    return () => video.removeEventListener("loadeddata", tryPlay);
  }, [autoplayVideo, visible, hiding, videoSrc]);

  useEffect(() => {
    if (hiding) {
      videoRef.current?.pause();
    }
  }, [hiding]);

  const finishIntro = useCallback(() => {
    videoRef.current?.pause();
    onOpen();
  }, [onOpen]);

  const startIntroPlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video || playbackStarted) return;

    setPlaybackStarted(true);
    onBegin?.();
    video.muted = true;
    video.loop = false;
    video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => finishIntro());
  }, [playbackStarted, onBegin, finishIntro]);

  const handleActivate = useCallback(() => {
    if (autoplayVideo) {
      finishIntro();
      return;
    }

    if (!playbackStarted) {
      startIntroPlayback();
      return;
    }

    finishIntro();
  }, [autoplayVideo, playbackStarted, startIntroPlayback, finishIntro]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || autoplayVideo) return;

    const onEnded = () => finishIntro();
    video.addEventListener("ended", onEnded);
    return () => video.removeEventListener("ended", onEnded);
  }, [autoplayVideo, finishIntro, playbackStarted]);

  if (!visible || !videoSrc) return null;

  let hint = tapLabel;
  if (!autoplayVideo) {
    if (!playbackStarted) hint = tapToPlayLabel;
    else if (isPlaying) hint = skipLabel;
  }

  return (
    <div
      className={`curtain-layer curtain-video${hiding ? " hide" : ""}`}
      role="dialog"
      aria-label="Opening invitation"
      onClick={handleActivate}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleActivate();
      }}
      tabIndex={0}
    >
      <video
        ref={videoRef}
        className="curtain-video__media"
        src={videoSrc}
        poster={poster}
        muted
        playsInline
        loop={autoplayVideo}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <p className="curtain-video__label">{hint}</p>
    </div>
  );
}