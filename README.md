# Parth Belwal - portfolio

A dark, responsive visual journey built with Next.js 16, React 19, TypeScript, and custom CSS. Nyaya AI is the flagship project directly after the hero, with its six-area legal-awareness experience, retrieval pipeline, design decisions, and current limitations. The journey covers BITS Pilani, UPSC preparation, and supporting projects. Eight skill groups reflect the latest supplied resume.

## Local development

Use Node.js 24 LTS:

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. Use `npm.cmd` in Windows PowerShell if script execution is restricted.

## Update the content

- `app/page.tsx`: journey, background, research, skill groups, and contact.
- `app/components/nyaya-project.tsx`: flagship case study, decisions, source links, and experimental limits.
- `app/components/selected-projects.tsx`: Kanban and fraud-analysis stories.
- `app/components/journey-rail.tsx`: chapter navigation and active chapter tracking.
- `app/components/portfolio-controls.tsx`: mobile menu and optional chat.
- `lib/profile.ts`: social, repository, demo, email, and resume links.
- `lib/project-updates.json`: verified project updates appended to the portfolio assistant's context during PDF synchronization.
- `app/globals.css`: dark palette, timeline, illustrations, typography, and responsive rules.

Project stories use the supplied resume and public documentation:

- [Nyaya AI](https://github.com/belwalparth/NyayaAI)
- [Kanban app](https://github.com/belwalparth/kanban_app)
- [Fraud analysis](https://github.com/belwalparth/Machine-learning_Credit_fraud_prediction)

The Kanban visual is a labeled workflow sketch. Fraud metrics describe the held-out test results, with limitations explained in the expanded story. [Nyaya AI's live site](https://nyaya-ai-brown.vercel.app/), reviewed on 7 December 2026, offers 36 prepared quick answers across Shopping & Services, Roads & Travel, Home & Renting, Women's Safety & Rights, Cyber & Digital Life, and Rights & Police. The case study distinguishes these prepared explanations from the source-bounded custom assistant, whose topic selector currently offers Automatic and Consumer rights. Earlier retrieval metrics remain labeled as results from the original development set, and later local experiments retain their documented limitations. Skill groups list resume topics without proficiency ratings.

## Synchronize the PDFs

The default sources are `Profile.pdf` and `Parth_Belwal_AI.pdf` (the updated resume supplied via Drive on 7 December 2026):

```sh
npm run profile:sync
```

For a differently named resume:

```sh
npm run profile:sync -- "updated-resume.pdf"
```

The script extracts text and embedded hyperlinks into `lib/career-profile.json` and refreshes both public downloads. Review the extracted text. Edit visible page content separately. Downloadable PDFs are committed assets; container builds do not need the original source PDFs or PDF extraction.

## Run with Docker

```sh
docker compose up --build -d
```

Open http://localhost:3000. Compose reads `OPENROUTER_API_KEY` from your local `.env`; the key is supplied at runtime and excluded from the image.

```sh
docker compose logs -f portfolio
docker compose down
```

Or build and run the image directly:

```sh
docker build -t parth-portfolio .
docker run --rm -p 3000:3000 --env-file .env parth-portfolio
```

Both Dockerfiles use Node 24, a reproducible `npm ci` build, standalone Next.js output, and a non-root runtime user. `Dockerfile` includes a health check. `GET /api/health` returns service status without calling the model. Neither source PDFs, credentials, nor local build/browser artifacts are included in the image.

## Deploy the container to Vercel

`Dockerfile.vercel` makes Vercel select the Container framework instead of the native Next.js framework. Vercel builds the image remotely and pushes it to its Container Registry. See the [official container runtime documentation](https://vercel.com/docs/functions/runtimes/container).

1. Authenticate to the intended Vercel account and team.
2. Create or explicitly select a dedicated portfolio project. Confirm the owner and project before deploying; do not reuse the Kanban project.
3. Set `OPENROUTER_API_KEY` as a server-side Secret for the deployment environment. Do not use a `NEXT_PUBLIC_` name. Set `PORT=3000`; `vercel.json` also declares this runtime value.
4. From this directory, explicitly link the intended portfolio project. For an existing project, confirm that its Framework Preset is Container.
5. Stage a production build:

```sh
vercel deploy --prod --skip-domain
```

6. Check the returned deployment's build status, homepage, PDFs, `/api/health`, mobile layout, and optional chat. Use `vercel curl` if deployment protection is enabled.
7. Promote the verified production deployment:

```sh
vercel promote <deployment-url>
```

The container runtime is a Vercel Beta feature. Confirm availability in the selected team. Its container instances are stateless and scale to zero. Chat history stays in the browser, so no database is needed for this portfolio. A deployment is verified only after Vercel reports READY and hosted checks pass.

## Background assistant

The optional chat loads when opened. `POST /api/chat` uses [OpenRouter's free-model router](https://openrouter.ai/docs/guides/routing/routers/free-router), `openrouter/free`, with no paid fallback. Set `OPENROUTER_API_KEY` in `.env` locally or as a Vercel Secret. The prompt uses both PDFs and identifies the model as an assistant rather than Parth. Messages and source context are sent to OpenRouter. Closing the panel, reloading, or resetting clears the conversation.

## Verification

```sh
npm run typecheck
npm run build
npm start
npm run verify
```

The browser script requires installed Playwright Chromium and a running server. It checks journey sections, skill groups, stories, links, PDFs, health, five viewport widths, mobile navigation, chat recovery/reset, API validation, and uncaught browser errors. It also attempts a live two-question conversation unless `LIVE_CHAT=0`.

For deterministic checks in PowerShell:

```powershell
$env:BASE_URL='http://127.0.0.1:3001'
$env:LIVE_CHAT='0'
npm.cmd run verify
```

For standalone output without Docker:

```powershell
$env:CONTAINER_BUILD='1'
npm.cmd run build
```

The Docker build sets this variable automatically. The image copies `.next/standalone`, `.next/static`, and `public`, then runs `node server.js`. Ordinary native builds omit standalone output. The site uses system fonts and requires no external font request.
