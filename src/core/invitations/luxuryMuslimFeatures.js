/** Default section toggles for Muslim Wedding luxury template (demo + customer instances). */
export const LUXURY_MUSLIM_DEFAULT_FEATURES = {
  curtainIntro: true,
  flowerLayer: true,
  ambientBackground: true,
  music: true,
  hero: true,
  introSection: true,
  coupleSection: true,
  countdown: true,
  eventsSection: true,
  venueSection: true,
  footer: true,
  gallerySection: false,
};

export function mergeLuxuryFeatures(overrides) {
  if (!overrides) return { ...LUXURY_MUSLIM_DEFAULT_FEATURES };
  return { ...LUXURY_MUSLIM_DEFAULT_FEATURES, ...overrides };
}