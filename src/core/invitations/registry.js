/**
 * Customer invitation slugs → lazy-loaded instance modules.
 * Add a folder under src/invitations/{slug}/ and register here.
 */
const INVITATION_LOADERS = {
  "asif-and-ayesha-wedding": () => import("@invitations/asif-and-ayesha-wedding/instance.js"),
  "fatima-yusuf-nikah": () => import("@invitations/fatima-yusuf-nikah/instance.js"),
  "mohammed-zainab-nikah": () => import("@invitations/mohammed-zainab-nikah/instance.js"),
};

export function listInvitationSlugs() {
  return Object.keys(INVITATION_LOADERS);
}

export async function loadInvitationBySlug(slug) {
  const load = INVITATION_LOADERS[slug];
  if (!load) return null;
  const module = await load();
  return module.default ?? null;
}