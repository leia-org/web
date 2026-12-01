---
sidebar_position: 7
tags:
  - contributing
  - frontend
  - workbench
keywords:
  - LEIA
  - workbench
  - frontend
  - contributing
  - UI
  - React
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Workbench Frontend

**Repository:** [leia-org/leia-workbench-frontend](https://github.com/leia-org/leia-workbench-frontend)

The web interface used by instructors and students in the LEIA Workbench. This is where activities are run, AI sessions are followed in real time, and submissions are reviewed. Built with **React 19**, **TypeScript**, and **Vite**. It talks to the Workbench Backend for everything about replications and sessions, and to leia-auth for the instructor login and API keys.

---

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React 19 + TypeScript | UI framework and type safety |
| Vite 6 | Build tool and dev server |
| Tailwind CSS 3 | Utility-first styling |
| MUI 7 + Emotion | Component library and CSS-in-JS |
| Radix UI | Accessible UI primitives (tabs, select) |
| React Router DOM 7 | Client-side routing |
| Socket.IO Client | Real-time WebSocket communication with the backend |
| @leia-org/luke-client | Voice sessions |
| Zustand | Global state management |
| Axios | HTTP client for REST API calls |
| Monaco Editor | In-browser code editing |
| ReactFlow | Node-based workflow visualization |
| Mermaid | Diagram rendering |
| React Toastify | Notification toasts |
| Vitest + Testing Library | Testing |
| ESLint | Code quality |
| Wrangler | Deployment to Cloudflare |
| Docker + nginx | Container image |

---

## Prerequisites

- **Node.js** 22 or later (`.nvmrc` selects Node 22)
- **npm**
- The **Workbench Backend** and **leia-auth** running locally (or accessible via URL)

---

## Project Structure

```text
leia-workbench-frontend/
├── public/
│   ├── audio/                 # Voice previews
│   └── logo/                  # Static logo assets
├── src/                       # Application source code
├── tests/                     # Test suites
├── scripts/                   # Cloudflare preview deployment script
├── docker/                    # nginx configuration of the container image
├── .env.example               # Environment variable template for local development
├── .env.pre.example           # Template for a pre-production build
├── .env.production.example    # Template for a production build
├── index.html                 # HTML entry point
├── vite.config.ts             # Vite build configuration
├── vitest.config.ts           # Test configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── postcss.config.js          # PostCSS configuration
├── tsconfig.json              # TypeScript configuration
├── eslint.config.js           # ESLint configuration
├── wrangler.workers.jsonc     # Cloudflare Workers configuration
├── wrangler.jsonc             # Cloudflare Pages configuration
├── server.cjs                 # Small Express server that serves dist/ (npm start)
├── Dockerfile                 # Container build configuration (Vite build + nginx)
├── docker-compose.yml         # Compose file that builds and runs the image
└── package.json               # Dependencies and npm scripts
```

---

## Environment Variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

| Variable | Example | Description |
| --- | --- | --- |
| `VITE_APP_BACKEND` | `http://localhost:3001` | URL of the Workbench Backend API. REST calls, Socket.IO and the voice WebSocket all use it |
| `VITE_AUTH_SERVICE_BACKEND` | `http://localhost:3005` | URL of leia-auth, used for the instructor login, the session and API keys |
| `VITE_IMAGE_PUBLIC_URL` | `http://localhost:9000/leia-images` | Public base URL of the image bucket, where avatars and infographics are loaded from |
| `VITE_TURNSTILE_ENABLED` | `true` | Show the Cloudflare Turnstile check on login. Set it to `false` only if leia-auth has `TURNSTILE_ENABLED=false` |
| `VITE_CLOUDFLARE_SITE_KEY` | Cloudflare test key | Public Turnstile site key. The example value is the Cloudflare test key that always passes |

`.env.example` also lists `VITE_APP_RUNNER_BACKEND` and `RUNNER_KEY`. The application does not read them: the browser never calls the Runner, only the Workbench Backend does.

:::tip
Vite embeds the `VITE_*` values in the JavaScript bundle when it builds. Changing one needs a new build, and anything you put there is public. Never store a secret in these variables.
:::

---

## Local Development

1. Fork and clone the repository:

   ```bash
   git clone <your-fork-url>
   cd leia-workbench-frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy the environment template and configure your values:

   ```bash
   cp .env.example .env
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:8080`.
Make sure the Workbench Backend and leia-auth are running at the URLs set in `VITE_APP_BACKEND` and `VITE_AUTH_SERVICE_BACKEND`.

---

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| Dev server | `npm run dev` | Start Vite dev server with HMR on port 8080 |
| Build | `npm run build` | Compile TypeScript and bundle for production |
| Build (pre) | `npm run build:pre` | Same, with the `pre` Vite mode |
| Preview | `npm run preview` | Preview the production build locally |
| Lint | `npm run lint` | Check code with ESLint |
| Tests | `npm test` | Run the regression tests (`npm run test:regression`) |
| Tests (watch) | `npm run test:watch` | Run Vitest in watch mode |
| Integration tests | `npm run test:integration` | Run the integration suite |
| Start | `npm start` | Serve the built `dist/` folder with Express. Run `npm run build` first |
| Deploy | `npm run deploy` | Build and deploy to Cloudflare Workers (`deploy:workers`) |
| Preview on Workers | `npm run preview:workers` | Build and run in the local Cloudflare runtime |

---

## Deployment

The application is a static bundle. In production it is served by **Cloudflare Workers** with static assets: `wrangler.workers.jsonc` publishes `dist/` and falls back to `index.html`, so that React Router routes work when opened directly.

GitHub Actions also publishes a Docker image, `ghcr.io/leia-org/leia-workbench-frontend`, on every push to `main` (tags `latest` and `main`) and to `develop` (tag `develop`). The image holds the compiled bundle behind **nginx** and listens on port `3000`, or on `PORT` if you set it.

Because the `VITE_*` values are compiled in, a published image always calls the backends it was built for. To run the Workbench against your own backends, build the image yourself with your own values:

```bash
# .env.production.local holds your public VITE_ values
docker build --secret id=vite_env,src=.env.production.local \
  --build-arg BUILD_CONFIG_DIGEST="$(shasum -a 256 .env.production.local | cut -d ' ' -f 1)" \
  -t leia-workbench-frontend .
docker run --rm -p 8080:3000 leia-workbench-frontend
```

The origin where you serve the application has to be allowed by the CORS configuration of the Workbench Backend (`FRONTEND_URL`, which also covers Socket.IO) and of leia-auth (`WORKBENCH_FRONTEND_URL`).

---

## Contributing

1. Fork the repository and create a branch off `develop`, the integration branch:

   ```bash
   git checkout -b feat/my-feature origin/develop
   ```

2. Follow the existing ESLint configuration

   :::danger
   **Do not disable rules without justification.**
   :::

3. Make sure the app builds and the tests pass before opening a PR:

   ```bash
   npm run build
   npm test
   ```

4. Use **Conventional Commits** for your commit messages (`feat:`, `fix:`, `docs:`, etc.).

5. Open a Pull Request against `develop` with a clear description of your changes. **Include screenshots** if you modified any UI elements or session flows.
