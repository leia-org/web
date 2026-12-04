---
sidebar_position: 4
tags:
  - contributing
  - frontend
  - designer
keywords:
  - LEIA
  - designer
  - frontend
  - contributing
  - UI
  - React
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Designer Frontend

**Repository:** [leia-org/leia-designer-frontend](https://github.com/leia-org/leia-designer-frontend)

The web interface used by instructors to create, configure, and test LEIAs. Built with **React**, **TypeScript**, and **Vite**. It talks to the LEIA Designer Backend to manage LEIAs, personas, problems, behaviours and activities, and to leia-auth for login, registration and API keys.

---

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React 19 + TypeScript | UI framework and type safety |
| Vite 7 | Build tool and dev server |
| MUI 7 + Emotion | Component library and styling |
| React Router DOM 7 | Client-side routing |
| Axios | HTTP client for backend communication |
| Zod | Schema validation |
| Monaco Editor | In-browser code editing |
| Mermaid | Diagram rendering |
| driver.js | Guided tours of the interface |
| React Toastify | Notification toasts |
| Vitest + Testing Library | Testing |
| ESLint | Code quality |
| Wrangler | Deployment to Cloudflare |
| Docker + nginx | Container image |

---

## Prerequisites

- **Node.js** 22 or later (`.nvmrc` selects Node 22)
- **npm**
- The **Designer Backend** and **leia-auth** running locally (or accessible via URL)

---

## Project Structure

```text
leia-designer-frontend/
├── public/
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
| `VITE_APP_BACKEND` | `http://localhost:3000` | URL of the Designer Backend API |
| `VITE_AUTH_SERVICE_BACKEND` | `http://localhost:3005` | URL of leia-auth, used for login, registration, the session and API keys |
| `VITE_WORKBENCH_URL` | `http://localhost:8080` | URL of the Workbench Frontend, used by the links that open a replication |
| `VITE_IMAGE_PUBLIC_URL` | `http://localhost:9000/leia-images` | Public base URL of the image bucket, where avatars and infographics are loaded from |
| `VITE_TURNSTILE_ENABLED` | `true` | Show the Cloudflare Turnstile check on login and registration. Set it to `false` only if leia-auth has `TURNSTILE_ENABLED=false` |
| `VITE_CLOUDFLARE_SITE_KEY` | Cloudflare test key | Public Turnstile site key. The example value is the Cloudflare test key that always passes |

:::tip
Vite embeds the `VITE_*` values in the JavaScript bundle when it builds. Changing one needs a new build, and anything you put there is public. Never store a secret in these variables.
:::

---

## Local Development

1. Fork and clone the repository:

   ```bash
   git clone <your-fork-url>
   cd leia-designer-frontend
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

The app will be available at `http://localhost:5173`.
Make sure the Designer Backend and leia-auth are running at the URLs set in `VITE_APP_BACKEND` and `VITE_AUTH_SERVICE_BACKEND`.

---

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| Dev server | `npm run dev` | Start Vite dev server with HMR |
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

GitHub Actions also publishes a Docker image, `ghcr.io/leia-org/leia-designer-frontend`, on every push to `main` (tags `latest` and `main`) and to `develop` (tag `develop`). The image holds the compiled bundle behind **nginx** and listens on port `5173`, or on `PORT` if you set it.

Because the `VITE_*` values are compiled in, a published image always calls the backends it was built for. To run the Designer against your own backends, build the image yourself with your own values:

```bash
# .env.production.local holds your public VITE_ values
docker build --secret id=vite_env,src=.env.production.local \
  --build-arg BUILD_CONFIG_DIGEST="$(shasum -a 256 .env.production.local | cut -d ' ' -f 1)" \
  -t leia-designer-frontend .
docker run --rm -p 8081:5173 leia-designer-frontend
```

The origin where you serve the application has to be allowed by the CORS configuration of the Designer Backend (`FRONTEND_URL`) and of leia-auth (`DESIGNER_FRONTEND_URL`).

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

5. Open a Pull Request against `develop` with a clear description of your changes. **Include screenshots** if you modified any UI elements or layouts.
