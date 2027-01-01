import { useCallback, useEffect, useMemo } from "react";
import { useDocumentMeta } from "@core/hooks/useDocumentMeta.js";
import { useInvitationOrDemo } from "@core/invitations/InvitationContext.jsx";
import { resolveCurtain } from "@core/invitations/resolveCurtain.js";
import { mergeLuxuryFeatures } from "@core/invitations/luxuryMuslimFeatures.js";
import { useInvitationShellColors } from "@core/hooks/useInvitationShellColors.js";
import { usePrefersReducedMotion } from "@core/hooks/usePrefersReducedMotion.js";
import { buildMapsSearchUrl } from "@core/utils/maps.js";
import Countdown from "@shared/components/Countdown/Countdown.jsx";
import LocationSection from "@shared/components/LocationSection/LocationSection.jsx";
import PhotoGallery from "@shared/components/PhotoGallery/PhotoGallery.jsx";
import ScrollReveal from "@shared/components/ScrollReveal/ScrollReveal.jsx";
import CurtainRenderer from "@shared/curtain/CurtainRenderer.jsx";
import { useCurtainIntro } from "@shared/curtain/useCurtainIntro.js";
import { useInvitationMusic } from "@shared/hooks/useInvitationMusic.js";
import { useCountdown } from "@shared/hooks/useCountdown.js";
import { muslimWeddingEventsFromConfig } from "@shared/utils/events.js";
import defaultMusicSrc from "./assets/music.mp3";
import AmbientBackground from "./components/AmbientBackground.jsx";
import CoupleSection from "./components/CoupleSection.jsx";
import EventsSection from "./components/EventsSection.jsx";
import FlowerLayer from "./components/FlowerLayer.jsx";
import HeroSection from "./components/HeroSection.jsx";
import IntroSection from "./components/IntroSection.jsx";
import InvitationFooter from "./components/InvitationFooter.jsx";
import TopBar from "./components/TopBar.jsx";
import demoConfig from "./config.js";
import demoMeta from "./meta.js";
import "./styles/template-01.scss";
import "@shared/curtain/curtain-shared.scss";

export default function MuslimWeddingTemplate01() {
  const {
    config,
    meta,
    features: featureOverrides,
    assets,
    curtain: curtainOverride,
    shellBackground,
    frameBackground,
  } = useInvitationOrDemo(demoConfig, demoMeta);
  const features = useMemo(() => mergeLuxuryFeatures(featureOverrides), [featureOverrides]);

  useDocumentMeta(meta);
  useInvitationShellColors(shellBackground ?? config.shellBackground, frameBackground ?? config.frameBackground);

  const musicSrc = assets?.music ?? defaultMusicSrc;
  const musicVolume = assets?.musicVolume ?? 0.85;

  const reducedMotion = usePrefersReducedMotion();
  const countdown = useCountdown(config.weddingDate);
  const { playing: musicPlaying, error: musicError, start: musicStart, toggle: musicToggle } =
    useInvitationMusic({ src: musicSrc, volume: musicVolume, loop: true });

  const curtain = resolveCurtain({
    instanceCurtain: curtainOverride,
    demoCurtain: config.curtain ?? { variant: "luxury-shades", autoDismissMs: config.introAutoDismissMs },
    featureEnabled: features.curtainIntro,
  });

  const dismissIntro = useCallback(() => {
    if (features.music) musicStart();
  }, [musicStart, features.music]);

  const { visible, hiding, dismiss, introActive } = useCurtainIntro({
    enabled: curtain.enabled,
    autoDismissMs: curtain.autoDismissMs ?? 4200,
    onDismiss: dismissIntro,
  });

  const openCurtain = () => {
    dismiss();
  };

  useEffect(() => {
    document.documentElement.classList.toggle("reduce-motion", reducedMotion);
    return () => document.documentElement.classList.remove("reduce-motion");
  }, [reducedMotion]);

  const handleMusicToggle = () => {
    if (features.music) musicToggle();
  };

  const openInvite = () => {
    document.getElementById("invitation")?.scrollIntoView({ behavior: "smooth" });
  };

  let countdownNote = "We cannot wait to celebrate with you";
  if (!countdown.valid) { 
    countdownNote = "Please set a valid wedding date in config.";
  } else if (countdown.expired) {
    countdownNote = "Today is the beautiful day. Alhamdulillah!";
  } 

  const events = muslimWeddingEventsFromConfig(config);
  const mapHref = buildMapsSearchUrl(config.mapQuery);
  const showGallery = features.gallerySection && (config.gallery?.images?.length ?? 0) > 0;

  return (
    <div className={`mw-template-01${introActive ? " intro-active" : ""}`}>
      {features.ambientBackground ? <AmbientBackground /> : null}
      {features.flowerLayer ? <FlowerLayer /> : null}
      <CurtainRenderer
        curtain={curtain}
        state={{ visible, hiding }}
        onOpen={openCurtain}
        names={{ brideName: config.brideName, groomName: config.groomName }}
      />

      <TopBar
        musicPlaying={musicPlaying}
        onMusicToggle={handleMusicToggle}
        musicError={musicError}
        musicEnabled={features.music}
      />

      <main>
        {features.hero ? (
          <HeroSection
            brideName={config.brideName}
            groomName={config.groomName}
            weddingDateLabel={config.weddingDateLabel}
            onOpenInvite={openInvite}
          />
        ) : null}
        {features.introSection ? <IntroSection /> : null}
        {showGallery ? <PhotoGallery {...config.gallery} /> : null}
        {features.coupleSection ? (
          <CoupleSection
            brideName={config.brideName}
            groomName={config.groomName}
            brideFamily={config.brideFamily}
            groomFamily={config.groomFamily}
            brideUncle={config.brideUncle}
          />
        ) : null}
        {features.countdown ? (
          <ScrollReveal as="section" className="section countdown-section">
            <p className="eyebrow gold">SAVE THE DATE</p>
            <h2>Counting down to forever</h2>
            <Countdown
              days={countdown.days}
              hours={countdown.hours}
              minutes={countdown.minutes}
              seconds={countdown.seconds}
              note={countdownNote}
            />
          </ScrollReveal>
        ) : null}
        {features.eventsSection ? <EventsSection events={events} /> : null}
        {features.venueSection ? (
          <LocationSection
            eyebrow="JOIN US"
            title="Where to celebrate"
            venueName={config.venueName}
            address={config.venueAddress}
            mapHref={mapHref}
          />
        ) : null}
      </main>

      {features.footer ? (
        <InvitationFooter brideName={config.brideName} groomName={config.groomName} />
      ) : null}
    </div>
  );
}