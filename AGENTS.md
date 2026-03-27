# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Commands

```bash
npm run dev       # Start Vite dev server (HMR)
npm run build     # Production build to dist/
npm run preview   # Serve the production build locally
npm run lint      # ESLint across all .js/.jsx files
```

There is no test framework configured in this project.

## Stack

- **React 19** (JSX, no TypeScript) + **Vite 6**
- **Tailwind CSS v4** — loaded via the `@tailwindcss/vite` Vite plugin; styles are imported with `@import "tailwindcss"` in `src/index.css` (not the old `@tailwind` directives)
- **GSAP** — used for entry animations (navbar slide-in, loading bar)
- **Swapy** — used in the About section for drag-and-drop card rearrangement
- **Three.js** — installed but not yet integrated
- **emailjs-com** — installed for the Contact section (not yet implemented)
- **react-icons** — icon components (e.g. `FaGlobeAmericas` in Navbar)
- Global font: **Space Grotesk** loaded from Google Fonts in `index.html`

## Architecture

### App-level state (`src/App.jsx`)
Three pieces of state live at the root and are threaded as props:
- `isLoaded` — controls visibility; the whole page is `opacity-0` until `LoadingScreen` calls `onComplete`
- `menuOpen` — shared between `Navbar` (hamburger toggle) and `MobileMenu` (renders/hides overlay)
- `lang` — `"en"` or `"es"`, passed down to every section for bilingual text

### Sections (`src/components/sections/`)
Each section is a full-viewport (`min-h-screen`) component identified by an `id` anchor (`#home`, `#about`, `#projects`, `#contact`). Navigation uses plain `href="#section"` anchor links — there is no client-side router.

| File | Status | Notes |
|------|--------|-------|
| `Home.jsx` | Done | Typewriter effect; 3 s delay on first mount, instant on lang switch |
| `About.jsx` | Done | Swapy drag-and-drop info cards; `export default` (unlike other named exports) |
| `Project.jsx` | Empty | Placeholder |
| `Contact.jsx` | Empty | Placeholder; emailjs-com is already installed |

### i18n pattern
There is no i18n library. Each component that needs translated text defines a local `texts = { en: {...}, es: {...} }` object and resolves it via `const t = texts[lang] \|\| texts.en`. Follow this same pattern when adding new sections.

### ESLint rules of note
- `no-unused-vars` ignores names matching `/^[A-Z_]/` — uppercase constants/components are exempt
- `react-refresh/only-export-components` is a warning, not an error
