import poster from "./assets/bg1.webp";
import introVideo from "./assets/hv.mp4";
import gallery1 from "./assets/bg1.webp";
import gallery2 from "./assets/bg4.webp";
import gallery3 from "./assets/bg5.webp";

const config = {
  shellBackground: "#e5dccf",
  frameBackground: "#f8f4eb",
  curtain: {
    enabled: true,
    variant: "golden-seal",
    poster,
    videoSrc: null,
    tapLabel: "TAP TO OPEN",
    skipLabel: "SKIP INTRO",
    showSkip: true,
    autoDismissMs: 0,
  },
  gallery: {
    eyebrow: "CAPTURED WITH LOVE",
    title: "Our Moments",
    caption: "Where it all began",
    images: [
      { src: gallery1, alt: "Couple moment one" },
      { src: gallery2, alt: "Couple moment two" },
      { src: gallery3, alt: "Couple moment three" },
    ],
  },
  brand: "بِسْمِ اللَّهِ",
  heroEyebrow: "Nikah Invitation",
  person1Name: "Zainab",
  person2Name: "Mohammad",
  brideName: "Zainab",
  groomName: "Mohammad",
  eventDate: "2027-08-20T19:00:00+05:30",
  eventDateLabel: "Friday, 20 August 2027",
  person1Family: "Daughter of Mr. & Mrs. Khan (demo)",
  person2Family: "Son of Mr. & Mrs. Ahmed (demo)",
  eventsTitle: "Ceremony",
  events: [
    { title: "NIKAH", date: "20 August 2027", time: "After Maghrib", place: "Community Masjid, Demo City" },
    { title: "WALIMA", date: "20 August 2027", time: "8:00 PM", place: "Olive Hall, Demo City" },
  ],
  venueName: "Olive Hall",
  venueAddress: "Green Park Road, Demo City",
  mapQuery: "Olive Hall Demo City",
  countdownExpiredNote: "Alhamdulillah — today is our nikah.",
};

export { introVideo };
export default config;