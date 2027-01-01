/**
 * Invitation categories shown on the home page.
 */
export const CATEGORIES = [
  {
    id: "muslim-wedding",
    title: "Muslim Wedding",
    subtitle: "Nikah & walima invitations",
    description: "Islamic themes, Arabic calligraphy, and elegant ceremony details.",
    active: true,
  },
  {
    id: "hindu-wedding",
    title: "Hindu Wedding",
    subtitle: "Vivah & reception",
    description: "Traditional ceremonies, mandap styling, and family celebrations.",
    active: true,
  },
  {
    id: "christian-wedding",
    title: "Christian Wedding",
    subtitle: "Church & reception",
    description: "Timeless vows, holy matrimony, and reception invites.",
    active: true,
  },
  {
    id: "birthday",
    title: "Birthday",
    subtitle: "Milestones & parties",
    description: "Celebrate another year with playful, personal designs.",
    active: true,
  },
  {
    id: "anniversary",
    title: "Anniversary",
    subtitle: "Years of togetherness",
    description: "Honor lasting love with refined anniversary invitations.",
    active: true,
  },
  {
    id: "engagement",
    title: "Engagement",
    subtitle: "Ring ceremony & sagai",
    description: "Announce your engagement with warm, joyful templates.",
    active: true,
  },
];

export function getCategoryById(categoryId) {
  return CATEGORIES.find((c) => c.id === categoryId) ?? null;
}