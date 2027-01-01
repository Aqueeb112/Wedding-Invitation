import introVideo from "./assets/intro.mp4";

const config = {
  shellBackground: "#e5dccf",
  frameBackground: "#f3efe6",
  curtain: {
    // enabled: true,
    variant: "video",
    videoSrc: introVideo,
  // poster: introPoster,     // optional — shown before first tap
    tapToPlayLabel: "Tap to play",
    autoplayVideo: false,
  },
  brand: "بِسْمِ اللَّهِ",
  heroEyebrow: "NIKAH INVITATION",
  heroTitle: "Fatima & Yusuf",
  heroSubtitle: "Together with their families",
  eventDate: "2027-08-20T19:00:00+05:30",
  eventDateLabel: "Friday, 20 August 2027",
  introEyebrow: "BLESSED UNION",
  introTitle: "Request your presence",
  introBody:
    "With gratitude to Allah, we invite you to witness our nikah and share a modest walima dinner afterwards.",
  peopleTitle: "The couple",
  person1Label: "BRIDE",
  person1Name: "Fatima",
  person1Detail: "Daughter of Mr. & Mrs. Khan (demo)",
  person2Label: "GROOM",
  person2Name: "Yusuf",
  person2Detail: "Son of Mr. & Mrs. Ahmed (demo)",
  eventsTitle: "Ceremony",
  events: [
    { title: "NIKAH", date: "20 August 2027", time: "After Maghrib", place: "Community Masjid, Demo City" },
    { title: "WALIMA", date: "20 August 2027", time: "8:00 PM", place: "Olive Hall, Demo City" },
  ],
  venueName: "Olive Hall",
  venueAddress: "Green Park Road, Demo City",
  mapQuery: "Olive Hall Demo City",
  footerText: "With love, both families",
  footerSmall: "Demo · Minimal Muslim wedding template",
  countdownExpiredNote: "Alhamdulillah — today is our nikah.",
};

export default config;