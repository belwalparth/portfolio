# Project walkthrough

The main page is a Next.js server component. Most content renders without browser JavaScript; the mobile menu, active chapter indicator, and optional chat are client components.

## Visual journey

The hero provides a compact map of four chapters. The full journey connects education and EV research, the UPSC career break, completed software and machine-learning projects, and Nyaya AI. The desktop chapter rail is sticky; mobile uses a compact row above the timeline. IntersectionObserver updates `aria-current` as chapters enter the reading area. Every chapter also works as an ordinary anchor link without JavaScript.

The design uses a charcoal background, lavender accents, restrained lime highlights, serif emphasis, and CSS illustrations. Motion is limited to small interaction transitions. Reduced-motion preferences disable smooth scrolling and transitions.

## Project stories and skills

`SelectedProjects` renders two server-side articles with native details/summary disclosures. Each story explains the problem, approach, results, and limitations. The Kanban illustration is labeled as a sketch; fraud metrics are actual documented results, not a simulated dashboard.

Eight skill groups contain 42 skills and technical topics from the current resume. The site avoids invented proficiency scores. Source material is `Parth_Belwal (2).pdf`; a different filename can be passed to `npm run profile:sync -- "file.pdf"`.

## Chat request path

Opening the optional background panel loads the chat component. It sends recent messages to `/api/chat`, which validates origin, size, roles, and lengths. The route combines the resume and LinkedIn text with a grounding prompt and calls `openrouter/free`. Responses render as text. Errors preserve the question for retry. The API key stays on the server and there is no paid model fallback.

## Container runtime

`next.config.ts` enables standalone output when `CONTAINER_BUILD=1`. Each Dockerfile installs locked dependencies, builds the app, and copies only the traced runtime, public assets, and static bundles into a Node 24 Alpine image. The runtime user is unprivileged and listens on `0.0.0.0:3000`. The `.dockerignore` excludes environment files, local builds, credentials directories, and source PDFs.

Compose provides a local container workflow and injects the OpenRouter key at runtime. Vercel recognizes `Dockerfile.vercel` and selects its Container framework. The deployment should explicitly use the intended portfolio project and set `PORT=3000` and the server-side OpenRouter Secret. `/api/health` supports independent startup and hosted checks.

## Verification and release

Type checking and a production build validate the source. `scripts/verify.mjs` checks journey content, skills, disclosures, downloads, health, mobile layouts and navigation, optional chat behavior, and API validation. Live provider calls can be disabled separately. A working controlled chat response is not evidence that the external provider is reachable.

Container builds require an accessible Docker daemon or Vercel's remote builder. A deployment is only complete after a READY build, hosted checks, and promotion. See README.md for exact commands and the official Vercel container documentation.
