# Customer invitations

Each folder is one **live invitation** (names, dates, music, feature toggles).

## URLs

| Slug | URL |
|------|-----|
| `aqueeb-and-ayesha-wedding` | `/invitation/aqueeb-and-ayesha-wedding` |
| `fatima-yusuf-nikah` | `/invitation/fatima-yusuf-nikah` |

## Add a new customer

1. Copy an existing folder, e.g. `aqueeb-and-ayesha-wedding` → `new-couple-wedding`.
2. Edit `instance.js` (`slug`, `template`, `config`, `features`, `meta`).
3. Replace `assets/music.mp3` (and other assets when supported).
4. Register in `src/core/invitations/registry.js`.

Template demos at `/muslim-wedding/template-01` still use demo `config.js` in the template folder.

## Turn sections on or off (Muslim luxury `template-01` only)

In `instance.js`, set `features` to `false` for anything this customer should not see:

| Feature | What it hides |
|---------|----------------|
| `curtainIntro` | Opening curtain overlay |
| `flowerLayer` | Floating petals |
| `ambientBackground` | Parallax circles |
| `music` | Music button |
| `hero` | Top hero block |
| `introSection` | “A blessed beginning” block |
| `coupleSection` | The couple cards |
| `countdown` | **Save the date / countdown** |
| `eventsSection` | Nikah & dinner cards |
| `venueSection` | Venue + directions |
| `footer` | Footer |

Omitted keys default to **on**. Example — no countdown (Aqueeb & Ayesha):

```javascript
features: {
  countdown: false,
  // everything else stays on by default
},
```

Minimal Muslim (`template-02`) uses `SimpleInviteView`; section toggles there are not wired yet — use luxury template flags or we can add `features` for simple templates later.

## Curtain intro (per template or customer)

In `instance.js` (or template `config.js`):

```javascript
curtain: {
  enabled: true,
  variant: "golden-seal", // | "luxury-shades" | "video"
  poster: importedImage,    // golden-seal / video
  videoSrc: importedMp4,    // golden-seal background or variant: "video"
  tapLabel: "TAP TO OPEN",
  skipLabel: "SKIP INTRO",
  autoDismissMs: 0,         // 0 = no auto skip
  autoplayVideo: false,     // true = muted loop on intro (default false)
  poster: importedImage,    // recommended when autoplayVideo is false
},
```

## Photo gallery (shared component)

```javascript
features: { gallerySection: true },
config: {
  gallery: {
    eyebrow: "CAPTURED WITH LOVE",
    title: "Our Moments",
    caption: "Where it all began",
    images: [{ src: photo1, alt: "..." }, ...],
  },
},
```

## Page width

Invitations render inside a **678px** centered column; outer margin uses `shellBackground` / `frameBackground` on the instance or template config.