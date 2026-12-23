# Saavi Kotadia — ML & LLM Engineering Portfolio

A luxury editorial portfolio for **Saavi Kotadia** (B.Tech CSE · AI & Machine Learning), built with React 18, TypeScript, Vite, Tailwind CSS, GSAP + ScrollTrigger, Framer Motion, Lenis, Three.js (`@react-three/fiber` + `@react-three/drei`), and React Router.

## Setup & Local Development

```bash
npm install
npm run dev
```

Type-check, lint, and build for production:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Project Structure

```text
public/
  assets/hero-art.jpg               # Hero background illustration (crimson/champagne rim)
  assets/slides/*.png               # Transparent PNG slides for LiquidDrag
  favicon.svg                       # Editorial S. monogram favicon
  saavi.png                         # About section portrait
src/
  components/                       # LiquidDrag, ScrollExpand, Navbar, SocialIcons, ArchitectureDiagram, SectionHeader
  components/three/                 # AttentionLatticeModel, EmbeddingSpaceModel, AnomalyFieldModel, SceneWrapper, StaticModelFallbacks
  data/                             # TypeScript data modules (site.ts, journey.ts, projects.ts, expertise.ts, achievements.ts)
  hooks/                            # useLenisGsap, usePrefersReducedMotion, useActiveSection, useWebGLAvailable
  pages/                            # HomePage, CaseStudyPage (/projects/:slug)
  sections/                         # HeroSection, AboutSection, JourneySection, ProjectsSection, ExpertiseSection, AchievementsSection, BeyondCodeSection, ContactSection
```

## Customizing Content, Hero Art & Slide Images

- **Links & Copy**: Edit `src/data/site.ts` and `src/data/projects.ts` to replace `{GITHUB_URL}`, `{LINKEDIN_URL}`, `{LEETCODE_URL}`, `{EMAIL}`, `{RESUME_PDF}`, `{LIVE_URL}`, and PulseBridge's ongoing stack/feature placeholders.
- **Hero Art**: Replace `public/assets/hero-art.jpg` with a 16:9 image where the subject's face sits in the upper third so centered typography remains unobstructed.
- **LiquidDrag Slide PNGs**: Replace `public/assets/slides/whycode.png`, `gigsure.png`, `dayzero.png`, and `pulsebridge.png` with transparent PNGs (e.g., snapshots exported from the Three.js models).

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com) using the **Vite** preset (`npm run build`, output directory `dist`).
3. `vercel.json` is included so client-side routes such as `/projects/whycode` resolve cleanly on refresh.
