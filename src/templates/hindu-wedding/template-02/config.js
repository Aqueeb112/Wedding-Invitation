import gallery1 from "./assets/haldi.webp"
import gallery2 from "./assets/lamp.png"
import gallery3 from "./assets/hero2.webp"

const config = {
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
  brand: "शुभ विवाह",
  heroEyebrow: "Together with their families",
  heroTitle: "Ananya & Rohan",
  heroSubtitle: "Cordially invite you to their wedding",
  eventDate: "2027-11-08T10:00:00+05:30",
  eventDateLabel: "Sunday, 8 November 2027",
  introEyebrow: "A sacred union",
  introTitle: "Two souls, one journey",
  introBody:
    "Join us as we celebrate love, tradition, and the beginning of a lifelong partnership surrounded by family and friends.",
  peopleTitle: "The couple",
  person1Label: "BRIDE",
  brideName: "Ananya",
  person1Detail: "Daughter of Mr. & Mrs. Sharma",
  groomName: "GROOM",
  person2Name: "Rohan",
  person2Detail: "Son of Mr. & Mrs. Patel",
  eventsEyebrow: "CEREMONIES",
  eventsTitle: "Wedding festivities",
  events: [
    { title: "HALDI & MEHENDI", date: "7 November 2027", time: "4:00 PM onwards", place: "Residence lawn, Demo City" },
    { title: "WEDDING & RECEPTION", date: "8 November 2027", time: "10:00 AM · Reception 7:00 PM", place: "Royal Orchid Banquet, Demo City" },
  ],
  venueName: "Royal Orchid Banquet",
  venueAddress: "Lake View Road, Demo City — 000000",
  mapQuery: "Royal Orchid Banquet Demo City",
  venueEyebrow: "VENUE",
  venueSectionTitle: "Celebrate with us",
  footerText: "With love, the Sharma & Patel families",
  footerSmall: "Demo invitation · customise in config.js",
};

export default config;