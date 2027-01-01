/**
 * Customer invitation — minimal Muslim template, fewer sections + quieter music level.
 * URL: /invitation/fatima-yusuf-nikah
 */
import music from "./assets/music.mp3";

const instance = {
  slug: "fatima-yusuf-nikah",
  template: {
    category: "muslim-wedding",
    id: "template-02",
  },
  meta: {
    title: "Fatima & Yusuf · Nikah",
    description: "Nikah invitation — Fatima & Yusuf",
    themeColor: "#1a3329",
  },
  config: {
    brand: "بِسْمِ اللَّهِ",
    heroEyebrow: "NIKAH INVITATION",
    heroTitle: "Fatima & Yusuf",
    heroSubtitle: "With their families",
    eventDate: "2027-09-05T19:00:00+05:30",
    eventDateLabel: "Sunday, 5 September 2027",
    introEyebrow: "BLESSED UNION",
    introTitle: "You are cordially invited",
    introBody: "Please join us for nikah and a small walima gathering. Your presence would mean the world to us.",
    peopleTitle: "The couple",
    person1Label: "BRIDE",
    person1Name: "Fatima",
    person1Detail: "Daughter of Mr. & Mrs. Ali",
    person2Label: "GROOM",
    person2Name: "Yusuf",
    person2Detail: "Son of Mr. & Mrs. Hassan",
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
    footerText: "With love, both families",
    footerSmall: "Custom invitation instance",
    countdownExpiredNote: "Alhamdulillah — today is our nikah.",
  },
  assets: {
    music,
    musicVolume: 0.65,
  },
};

export default instance;