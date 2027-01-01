
import { useDocumentMeta } from "@core/hooks/useDocumentMeta.js";
import { buildMapsSearchUrl } from "@core/utils/maps.js";
import { resolveCurtain } from "@core/invitations/resolveCurtain.js";
import Countdown from "@shared/components/Countdown/Countdown.jsx";
import LocationSection from "@shared/components/LocationSection/LocationSection.jsx";
import PhotoGallery from "@shared/components/PhotoGallery/PhotoGallery.jsx";
import ScrollReveal from "@shared/components/ScrollReveal/ScrollReveal.jsx";
import MusicPlayer from "@shared/components/MusicPlayer/MusicPlayer.jsx";
import CurtainRenderer from "@shared/curtain/CurtainRenderer.jsx";
import { useCurtainIntro } from "@shared/curtain/useCurtainIntro.js";
import { useCountdown } from "@shared/hooks/useCountdown.js";
import { useInvitationMusic } from "@shared/hooks/useInvitationMusic.js";
import demoMusic from "@templates/muslim-wedding/template-03/assets/music.mp3";
import EventsSection from "@templates/muslim-wedding/template-03/components/EventsSection.jsx";
import InvitationFooter from "@templates/muslim-wedding/template-03/components/InvitationFooter.jsx";
import CoupleSection from "@templates/muslim-wedding/template-03/components/CoupleSection.jsx";
import HeroSection from "@templates/muslim-wedding/template-03/components/HeroSection.jsx";
import "@templates/muslim-wedding/template-03/styles/template-03.scss";
import "@shared/curtain/curtain-shared.scss";
import { useInvitationShellColors } from "@core/hooks/useInvitationShellColors.js";

function eventsFromConfig(config) {
  return (config.events ?? []).map((ev, index) => ({
    number: String(index + 1).padStart(2, "0"),
    type: ev.title,
    date: ev.date ?? "",
    time: ev.time ?? "",
    place: ev.place ?? "",
  }));
}

export default function GoldenNikah({
  themeClass,
  config,
  meta,
  musicSrc = demoMusic,
  musicVolume = 0.75,
  curtain: curtainOverride,
  features,
}) {
  useDocumentMeta(meta);
  useInvitationShellColors(config.shellBackground, config.frameBackground);

  const { playing, toggle, error: musicError, start: musicStart } = useInvitationMusic({
    src: musicSrc,
    volume: musicVolume,
    loop: true,
  });

  const curtain = resolveCurtain({
    instanceCurtain: curtainOverride,
    demoCurtain: config.curtain,
    featureEnabled: features?.curtainIntro !== false && config.curtain?.enabled !== false,
  });

  const onCurtainDismiss = () => {
    musicStart();
  };

  const { visible, hiding, dismiss, introActive } = useCurtainIntro({
    enabled: curtain.enabled,
    autoDismissMs: curtain.autoDismissMs ?? 0,
    onDismiss: onCurtainDismiss,
  });

  const brideName = config.person1Name ?? config.brideName;
  const groomName = config.person2Name ?? config.groomName;
  const weddingDateLabel = config.eventDateLabel ?? config.weddingDateLabel;

  const countdown = useCountdown(config.eventDate ?? config.weddingDate);

  const mapHref = buildMapsSearchUrl(config.mapQuery);
  const events = eventsFromConfig(config);

  let countdownNote = config.countdownNote ?? "We cannot wait to celebrate with you.";
  if (!countdown.valid) {
    countdownNote = "Please set a valid date in config.";
  } else if (countdown.expired) {
    countdownNote = config.countdownExpiredNote ?? "Today is the day — see you soon!";
  }

  const rootClassName = ["mw-template-03", "golden-nikah", themeClass, introActive ? "intro-active" : ""]
    .filter(Boolean)
    .join(" ");

  const brideFamily =
    config.person1Family ?? config.person1Detail ?? config.brideFamily;
  const groomFamily =
    config.person2Family ?? config.person2Detail ?? config.groomFamily;
  const brideUncle = config.person1Uncle ?? config.brideUncle;
  const countdownTitle = config.countdownTitle ?? "Counting down to forever";
  const venueTitle = config.venueSectionTitle ?? "Where to celebrate";

  const showGallery =
    features?.gallerySection !== false && (config.gallery?.images?.length ?? 0) > 0;

  return (
    <div className={rootClassName}>
      <CurtainRenderer
        curtain={curtain}
        state={{ visible, hiding }}
        onOpen={dismiss}
        onSkip={dismiss}
      />

      {!introActive ? (
        <div className="music-player" aria-label="Background music">
          <MusicPlayer
            playing={playing}
            onToggle={() => toggle()}
            playLabel={musicError ? "Add music file" : "Play music"}
          />
        </div>
      ) : null}

      <main className={introActive ? "main--hidden-during-intro" : undefined}>
        <HeroSection
          brideName={brideName}
          groomName={groomName}
          weddingDateLabel={weddingDateLabel}
          heroEyebrow={config?.heroEyebrow}
        />
        <CoupleSection
          brideName={brideName}
          groomName={groomName}
          brideFamily={brideFamily}
          groomFamily={groomFamily}
          brideUncle={brideUncle}
        />

       {/* {showGallery ? <PhotoGallery {...config.gallery} /> : null} */}
        <ScrollReveal as="section" className="section countdown-section">
          <p className="eyebrow gold">SAVE THE DATE</p>
          <h2>{countdownTitle}</h2>
          <Countdown
            days={countdown.days}
            hours={countdown.hours}
            minutes={countdown.minutes}
            seconds={countdown.seconds}
            note={countdownNote}
          />
        </ScrollReveal>
        <EventsSection events={events} />
        <LocationSection
          eyebrow="JOIN US"
          title={venueTitle}
          venueName={config.venueName}
          address={config.venueAddress}
          mapHref={mapHref}
        />
      </main>

      {!introActive ? (
        <InvitationFooter brideName={brideName} groomName={groomName} />
      ) : null}
    </div>
  );
}