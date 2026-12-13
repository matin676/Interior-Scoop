# Interior Scoop (`interiorscoop.com`)

Interactive portfolio and studio showcase for **Interior Scoop** - crafting warm, functional interiors for apartments, villas, and modern workspaces from consultation and 3D concept design through turnkey execution and handover.

---

## Key Features

- **Full-Viewport Interactive Daylight Hero (`#hero`):** Edge-to-edge architectural glass and brass louvres lit physically by `/relax_inn_seaview_suite_2k.hdr` via React Three Fiber, custom GLSL fluted-glass/caustic shaders, and deferred non-blocking WebGL initialization after first paint.
- **Automatic Visitor-Local 24-Hour Sun & Moon Cycle:** Automatically resolves each visitor's local IANA timezone (`Intl.DateTimeFormat().resolvedOptions().timeZone` with `UTC` fallback) and drives a continuous 24-hour celestial arc (daytime sun East -> Overhead -> West, nighttime silver-blue moonlight with zero sun at night) alongside manual `00:00`–`24:00` scrubbing and one-click `"Live"` reset.
- **Architectural Screen Loader:** Drafting-aperture and parting louvre preloader synchronized to real Hero image decode and scene readiness with a hard fail-safe timeout and `Lenis` scroll gating.
- **Smooth Motion & Scroll Choreography:** Unified `Lenis` + `GSAP ScrollTrigger` ticker syncing anchor navigation, `#about` scroll-linked progress hairline, `#services` GLSL shutter category switcher, `#portfolio` unpinned continuous horizontal project stream, and `#process` interactive stage rail.
- **Room-by-Room Project Gallery & Lightbox:** Filterable room/area tours (`All Areas`, `Living Room`, `Kitchen`, `Dining`, `Bedroom`, `Balcony / Nook`), multi-tier resilient image fallbacks (`ResilientImage` + local SVG architectural placeholder), keyboard-navigable lightbox (`ArrowLeft`, `ArrowRight`, `Escape`), and verified enquiry form (`#contact`).
- **SEO, Agentic Discovery & Fault Resilience:** Includes `robots.txt`, `sitemap.xml`, `llms.txt`, `ai-catalog.json`, `JSON-LD` structured data, custom `404 · Uncharted Bay` elevation page (`404.html` on GitHub Pages), top-level React Error Boundary fallback (`ServiceFallbackPage`), and standalone `offline-fallback.html` with direct studio contact info (`hello@interiorscoop.com`).

---

## Sections Included

- `#hero` - Interactive Daylight Aperture Hero & Local Time Controller
- Stats Strip - `250+` Projects Completed, `12` Years of Experience, `40` Design Experts, `98%` Happy Clients
- `#about` - Studio Story & Material Philosophy
- `#services` / `#what-we-do` - 5 Core Offerings (`Living Room`, `Bedroom`, `Kitchen`, `Dining`, `Office`)
- `#portfolio` - Recent Projects Horizontal Gallery & Room-by-Room Case Study Drawer
- `#process` - 4-Stage Workflow (`Consultation`, `Concept & 3D`, `Execution`, `Handover`)
- `#testimonials` - Client Kind Words
- `#contact` - Studio Spec Sheet & Sanitized Enquiry Form (`hello@interiorscoop.com`)

---

## Tech Stack

- **Framework:** React 19, TypeScript, Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **3D & Shaders:** Three.js, `@react-three/fiber`, `@react-three/drei`, custom GLSL vertex/fragment shaders
- **Motion & Scroll:** GSAP (`ScrollTrigger`, `Flip`), Lenis
- **State & Icons:** Zustand, Lucide React

---

## Local Development & Production Preview

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Run TypeScript type checks
npx tsc --noEmit

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## GitHub Pages Deployment (`matin676/Interior-Scoop`)

Deployment is automated through [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. In your GitHub repository (`https://github.com/matin676/Interior-Scoop`), open **Settings -> Pages**.
2. Under **Build and deployment -> Source**, select **GitHub Actions**.
3. Push to the `main` branch (or trigger **Run workflow** manually from the **Actions** tab). Vite builds with `GITHUB_ACTIONS=true` (`base: '/Interior-Scoop/'`), copies `dist/index.html` to `dist/404.html` for SPA routing, and deploys `./dist` to `https://matin676.github.io/Interior-Scoop/`.
