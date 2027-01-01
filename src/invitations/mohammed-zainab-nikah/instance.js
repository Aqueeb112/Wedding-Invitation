/**
 * Customer — Golden Nikah template with custom gallery + golden curtain.
 * URL: /invitation/mohammed-zainab-nikah
 */
import music from "./assets/music.mp3";
import g1 from "@templates/muslim-wedding/template-03/assets/bg1.webp";
import g2 from "@templates/muslim-wedding/template-03/assets/bg4.webp";
import g3 from "@templates/muslim-wedding/template-03/assets/bg5.webp";
import poster from "@templates/muslim-wedding/template-03/assets/bg1.webp";

const instance = {
  slug: "mohammed-zainab-nikah",
  template: {
    category: "muslim-wedding",
    id: "template-03",
  },
  meta: {
    title: "Zainab & Mohammad · Nikah",
    description: "Nikah invitation — Zainab & Mohammad",
    themeColor: "#5c6b52",
  },
  shellBackground: "#e5dccf",
  frameBackground: "#f8f4eb",
  curtain: {
    enabled: true,
    variant: "golden-seal",
    poster,
    tapLabel: "TAP TO OPEN",
    skipLabel: "SKIP INTRO",
    autoDismissMs: 0,
  },
  features: {
    gallerySection: true,
    curtainIntro: true,
  },
  config: {
    heroEyebrow: "NIKAH INVITATION",
    person1Name: "Zainab",
    person2Name: "Mohammad",
    eventDate: "2027-09-05T19:00:00+05:30",
    eventDateLabel: "Sunday, 5 September 2027",
    person1Family: "Daughter of Mr. & Mrs. Ali",
    person2Family: "Son of Mr. & Mrs. Hassan",
    eventsTitle: "Ceremony",
    events: [
      {
        title: "NIKAH",
        date: "5 September 2027",
        time: "After Maghrib",
        place: "Al-Huda Masjid, Demo City",
      },
      { title: "WALIMA", date: "5 September 2027", time: "8:00 PM", place: "Family Garden, Demo City" },
    ],
    venueName: "Family Garden",
    venueAddress: "Hill View Lane, Demo City",
    mapQuery: "Family Garden Demo City",
    countdownExpiredNote: "Alhamdulillah — today is our nikah.",
    gallery: {
      eyebrow: "CAPTURED WITH LOVE",
      title: "Our Moments",
      caption: "Where it all began",
      images: [
        { src: g1, alt: "Zainab and Mohammad" },
        { src: g2, alt: "Celebration" },
        { src: g3, alt: "Family" },
      ],
    },
  },
  assets: {
    music,
    musicVolume: 0.65,
  },
};

export default instance;