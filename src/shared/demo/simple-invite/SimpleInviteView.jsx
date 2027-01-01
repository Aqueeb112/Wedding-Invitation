import { useDocumentMeta } from "@core/hooks/useDocumentMeta.js";
import { buildMapsSearchUrl } from "@core/utils/maps.js";
import Countdown from "@shared/components/Countdown/Countdown.jsx";
import LocationSection from "@shared/components/LocationSection/LocationSection.jsx";
import MusicPlayer from "@shared/components/MusicPlayer/MusicPlayer.jsx";
import ScrollReveal from "@shared/components/ScrollReveal/ScrollReveal.jsx";
import { useCountdown } from "@shared/hooks/useCountdown.js";
import { useInvitationMusic } from "@shared/hooks/useInvitationMusic.js";
import demoMusic from "@templates/muslim-wedding/template-01/assets/music.mp3";
import "./simple-invite.scss";

export default function SimpleInviteView({
  themeClass,
  config,
  meta,
  musicSrc = demoMusic,
  musicVolume = 0.75,
  /** When set (e.g. template-02 video curtain), one shared player for intro + page */
  musicControl = null,
  hideUntilIntroOpen = false,
}) {
  useDocumentMeta(meta);

  const countdown = useCountdown(config.eventDate);
  const internalMusic = useInvitationMusic({
    src: musicSrc,
    volume: musicVolume,
    loop: true,
  });
  const playing = musicControl?.playing ?? internalMusic.playing;
  const toggle = musicControl?.toggle ?? internalMusic.toggle;
  const musicError = musicControl?.musicError ?? internalMusic.error;
  const mapHref = buildMapsSearchUrl(config.mapQuery);

  let countdownNote = config.countdownNote ?? "We cannot wait to celebrate with you.";
  if (!countdown.valid) {
    countdownNote = "Please set a valid date in config.js.";
  } else if (countdown.expired) {
    countdownNote = config.countdownExpiredNote ?? "Today is the day — see you soon!";
  }

  return (
    <div
      className={`simple-invite ${themeClass}${hideUntilIntroOpen ? " simple-invite--during-intro" : ""}`}
    >
      <header className="si-topbar">
        <a className="si-brand" href="#home">
          {config.brand}
        </a>
        <MusicPlayer
          playing={playing}
          onToggle={() => toggle()}
          playLabel={musicError ? "Add music file" : "Play music"}
        />
      </header>

      <main>
        <section className="si-hero" id="home">
          <ScrollReveal as="div" className="si-hero-inner">
            <p className="si-eyebrow">{config.heroEyebrow}</p>
            <h1>{config.heroTitle}</h1>
            {config.heroSubtitle ? <p className="si-hero-sub">{config.heroSubtitle}</p> : null}
            <p className="si-date">{config.eventDateLabel}</p>
          </ScrollReveal>
        </section>

        <ScrollReveal as="section" className="si-section si-intro" id="invitation">
          <p className="si-eyebrow si-eyebrow--accent">{config.introEyebrow}</p>
          <h2>{config.introTitle}</h2>
          <p className="si-body">{config.introBody}</p>
        </ScrollReveal>

        {(config.person1Name || config.person2Name) && (
          <section className="si-section si-people">
            <h2>{config.peopleTitle ?? "Honouring"}</h2>
            <div className="si-people-grid">
              {config.person1Name ? (
                <ScrollReveal as="article" className="si-person">
                  {config.person1Label ? <p className="si-role">{config.person1Label}</p> : null}
                  <h3>{config.person1Name}</h3>
                  {config.person1Detail ? <p>{config.person1Detail}</p> : null}
                </ScrollReveal>
              ) : null}
              {config.person1Name && config.person2Name ? <span className="si-amp">&</span> : null}
              {config.person2Name ? (
                <ScrollReveal as="article" className="si-person">
                  {config.person2Label ? <p className="si-role">{config.person2Label}</p> : null}
                  <h3>{config.person2Name}</h3>
                  {config.person2Detail ? <p>{config.person2Detail}</p> : null}
                </ScrollReveal>
              ) : null}
            </div>
          </section>
        )}

        <ScrollReveal as="section" className="si-section si-countdown">
          <p className="si-eyebrow si-eyebrow--light">SAVE THE DATE</p>
          <h2>{config.countdownTitle ?? "Counting down"}</h2>
          <Countdown
            days={countdown.days}
            hours={countdown.hours}
            minutes={countdown.minutes}
            seconds={countdown.seconds}
            note={countdownNote}
          />
        </ScrollReveal>

        {config.events?.length > 0 && (
          <ScrollReveal as="section" className="si-section si-events">
            <p className="si-eyebrow si-eyebrow--accent">{config.eventsEyebrow ?? "Schedule"}</p>
            <h2>{config.eventsTitle ?? "Celebration"}</h2>
            <ul className="si-event-list">
              {config.events.map((ev, index) => (
                <li key={ev.title ?? index}>
                  <ScrollReveal as="article" className="si-event-card">
                    <span className="si-event-num">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="si-role">{ev.title}</p>
                      {ev.date ? <p>{ev.date}</p> : null}
                      {ev.time ? <p>{ev.time}</p> : null}
                      {ev.place ? <p>{ev.place}</p> : null}
                    </div>
                  </ScrollReveal>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        )}

        <LocationSection
          eyebrow={config.venueEyebrow ?? "JOIN US"}
          title={config.venueSectionTitle ?? "Venue"}
          venueName={config.venueName}
          address={config.venueAddress}
          mapHref={mapHref}
          className="si-section si-venue"
        />
      </main>

      <ScrollReveal as="footer" className="si-footer">
        <p>{config.footerText}</p>
        <small>{config.footerSmall}</small>
      </ScrollReveal>
    </div>
  );
}