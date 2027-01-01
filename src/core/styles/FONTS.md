# Global fonts

Token definitions live in `src/core/styles/_fonts.scss` (loaded via `global.scss`).

## CSS variables

| Variable | Default stack |
|----------|----------------|
| `--font-sans` | DM Sans |
| `--font-display` | Cormorant Garamond |
| `--font-arabic` | Amiri |
| `--font-script` | Great Vibes |

## Utility classes

`font-sans`, `font-display`, `font-arabic`, `font-script`, `font-heading`, `font-body`

## Add a new family

1. Load the font in `index.html` (Google Fonts or `@font-face` in `_fonts.scss`).
2. Add a `--font-your-name` entry in `_fonts.scss`.
3. Use `font-family: var(--font-your-name)` or add a utility class.