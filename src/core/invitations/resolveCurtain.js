/**
 * Merges demo template curtain defaults with customer instance overrides.
 *
 * @example instance.js
 * curtain: { variant: "video", videoSrc: importedMp4, enabled: true }
 */
export function resolveCurtain({ instanceCurtain, demoCurtain, featureEnabled = true }) {
  const base = {
    enabled: featureEnabled,
    variant: "luxury-shades",
    autoDismissMs: 4200,
    ...demoCurtain,
    ...instanceCurtain,
  };

  if (instanceCurtain?.enabled === false || featureEnabled === false) {
    return { ...base, enabled: false };
  }

  return base;
}