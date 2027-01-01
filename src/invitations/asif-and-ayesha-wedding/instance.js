/**
 * Customer invitation — luxury Muslim template, full features.
 * URL: /invitation/Asif-and-ayesha-wedding
 */
import music from "./assets/music.mp3";

const instance = {
  slug: "Asif-and-ayesha-wedding",
  template: {
    category: "muslim-wedding",
    id: "template-01",
  },
  meta: {
    title: "Ayesha & Asif · Wedding Invitation",
    description: "Wedding invitation — Ayesha & Asif, June 2027",
    themeColor: "#172b23",
  },
  features: {
    curtainIntro: true,
    flowerLayer: false,
    ambientBackground: true,
    music: true,
    introSection: true,
    coupleSection: true,
    countdown: false,
    eventsSection: true,
    venueSection: true,
    footer: true,
  },
  config: {
    brideName: "sona",
    groomName: "Asif",
    brideFamily: "Daughter of Mr. & Mrs. Rahman",
    brideUncle: "",
    groomFamily: "Son of Mr. & Mrs. Khan",
    weddingDate: "2027-06-20T19:00:00+05:30",
    weddingDateLabel: "Sunday, 20th June 2027",
    nikahTime: "After Maghrib",
    nikahVenue: "Masjid Noor, Demo City",
    walimaDate: "Sunday, 20th June 2027",
    walimaTime: "Dua & dinner from 8:00 PM",
    walimaVenue: "Pearl Convention Hall, Demo City",
    venueName: "Pearl Convention Hall",
    venueAddress: "Ring Road, Demo City — 000000",
    mapQuery: "Pearl Convention Hall Demo City",
    introAutoDismissMs: 4200,
  },
  assets: {
    music,
    musicVolume: 0.85,
  },
};

export default instance;