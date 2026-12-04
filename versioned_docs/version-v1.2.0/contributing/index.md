---
sidebar_position: 1
tags:
  - contributing
  - development
  - leia
keywords:
  - LEIA
  - contributing
  - development
  - local setup
  - architecture
  - services
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Contributing to LEIA

Thank you for your interest in contributing to LEIA. Before diving into any individual repository, read this page. It explains how the system is structured, how services talk to each other, and how to run the full stack locally.

---

## System Architecture

:::important
LEIA sessions run on the provider API keys of each user. The supported providers are OpenAI, Gemini, Ollama and ALMA. The keys live in the **leia-auth** service and the Runner resolves the key of every session from there.
:::

LEIA is made up of **6 application services** supported by MongoDB, Redis and an S3-compatible bucket:

```mermaid
graph TD
    DF[Designer Frontend<br/>localhost:5173]
    WF[Workbench Frontend<br/>localhost:8080]
    AUTH[leia-auth<br/>localhost:3005]
    DB[Designer Backend<br/>localhost:3000]
    WB[Workbench Backend<br/>localhost:3001]
    RN[Runner<br/>localhost:5002]
    MDB[(MongoDB<br/>auth, manager, workbenchv2)]
    RDS[(Redis)]
    S3[(S3 bucket<br/>images)]
    LLM[OpenAI / Gemini / Ollama / ALMA]

    DF -- "login, session, API keys" --> AUTH
    WF -- "login, session, API keys" --> AUTH
    DF -- "JWT / HTTP" --> DB
    WF -- "HTTP + Socket.IO + voice" --> WB
    DB -- "Bearer RUNNER_KEY" --> RN
    WB -- "Bearer RUNNER_KEY" --> RN
    WB -- "x-api-key" --> DB
    DB -- "user JWT" --> WB
    DB -- "x-intern-token" --> AUTH
    WB -- "x-intern-token" --> AUTH
    RN -- "x-intern-token" --> AUTH
    AUTH -- "Bearer RUNNER_KEY" --> RN
    AUTH --- MDB
    DB --- MDB
    WB --- MDB
    DB --- S3
    RN --- RDS
    RN -- "LLM APIs" --> LLM
    WB -- "voice APIs" --> LLM
```

---

## Services at a Glance

| Service | Role | Default port | Accepts | Storage |
| --- | --- | --- | --- | --- |
| leia-auth | Accounts, roles, login and provider API keys | `3005` | Session cookie, JWT, intern token | MongoDB (`auth`) |
| Designer Backend | REST API for personas, problems, behaviours, LEIAs, activities, rubrics and labels | `3000` | JWT, `x-api-key` | MongoDB (`manager`), S3 bucket |
| Designer Frontend | Web UI for instructors to build LEIAs | `5173` | - | - |
| Workbench Backend | REST API, Socket.IO and voice WebSocket for replications and sessions | `3001` | JWT, share token, spectate token, admin secret | MongoDB (`workbenchv2`) |
| Workbench Frontend | Web UI for participants and instructors | `8080` | - | - |
| Runner | AI session execution engine (LLM proxy) | `5002` | Bearer token | Redis |

The ports and database names are the ones in each repository's `.env.example`. In the code and in the API, an activity is called an **experiment**.

---

## Inter-Service Communication

Users sign in against leia-auth, which issues the JWT that both backends verify. Services authenticate with each other using shared keys:

| Caller | Callee | Header | Key variable |
| --- | --- | --- | --- |
| Designer Frontend, Workbench Frontend | leia-auth | Session cookie / `Authorization: Bearer <jwt>` | User credentials |
| Designer Frontend | Designer Backend | `Authorization: Bearer <jwt>` | User JWT, issued by leia-auth |
| Workbench Frontend | Workbench Backend | `Authorization: Bearer <jwt>` / share token / Socket.IO auth | User JWT, share token, spectate token or admin secret |
| Designer Backend | Runner | `Authorization: Bearer <key>` | `RUNNER_KEY` (both sides) |
| Designer Backend | leia-auth | `x-intern-token: <token>` | `INTERN_TOKEN` (both sides) |
| Designer Backend | Workbench Backend | `Authorization: Bearer <jwt>` | The JWT of the user who replicates an activity, forwarded |
| Workbench Backend | Designer Backend | `x-api-key: <key>` | `MANAGER_KEY` → `API_KEY` |
| Workbench Backend | Runner | `Authorization: Bearer <key>` | `RUNNER_KEY` (both sides) |
| Workbench Backend | leia-auth | `x-intern-token: <token>` | `INTERN_TOKEN` (both sides) |
| Runner | leia-auth | `x-intern-token: <token>` | `INTERN_TOKEN` (both sides) |
| leia-auth | Runner | `Authorization: Bearer <key>` | `RUNNER_KEY` (both sides) |

:::info
Four values have to match across services, or requests are rejected:

- `JWT_SECRET`, `JWT_ISSUER` and `JWT_AUDIENCE` in leia-auth, the Designer Backend and the Workbench Backend.
- `INTERN_TOKEN` in leia-auth, the Runner, the Designer Backend and the Workbench Backend.
- `RUNNER_KEY` in the Runner, leia-auth, the Designer Backend and the Workbench Backend.
- `MANAGER_KEY` in the Workbench Backend and `API_KEY` in the Designer Backend.

The `.env.example` files already agree on all of them, so a local stack works without touching these values.
:::

---

## Running the Full Stack Locally

You need **Node.js 22** (the version pinned in the `.nvmrc` files), **npm** and **Docker** for the databases. Clone the six repositories next to each other first. See [Installation for developers](./developers.md) for the clone commands.

### 1. Start infrastructure (MongoDB + Redis)

```bash
# MongoDB for leia-auth, the Designer Backend and the Workbench Backend (port 27017)
docker run -d --name mongo-leia -p 27017:27017 mongo:latest

# Redis for the Runner (port 6379)
docker run -d --name redis-leia -p 6379:6379 redis:latest
```

One MongoDB instance is enough: each service uses its own database in it (`auth`, `manager` and `workbenchv2`).

The Designer Backend stores generated images (avatars and infographics) in an S3-compatible bucket. Everything else works without it. To try image generation locally, start MinIO with the credentials of the Designer Backend's `.env.example` and uncomment `S3_FORCE_PATH_STYLE` and `S3_PUBLIC_READ` in its `.env`:

```bash
docker run -d --name minio-leia -p 9000:9000 -e MINIO_ROOT_USER=minio -e MINIO_ROOT_PASSWORD=minio123 minio/minio server /data
```

### 2. Start leia-auth

```bash
cd leia-auth
cp .env.example .env
npm install && npm run dev    # http://localhost:3005
```

On its first start, leia-auth creates an admin user with the `DEFAULT_ADMIN_EMAIL` and `DEFAULT_ADMIN_PASSWORD` of its `.env`.

### 3. Start the Runner and the backends

```bash
# Runner (new terminal)
cd leia-runner
cp .env.example .env
npm install && npm run dev    # http://localhost:5002

# Designer Backend (new terminal)
cd leia-designer-backend
cp .env.example .env
npm install && npm run dev    # http://localhost:3000

# Workbench Backend (new terminal)
cd leia-workbench-backend
cp .env.example .env          # set OPENAI_API_KEY only if you need voice sessions
npm install && npm run dev    # http://localhost:3001
```

### 4. Start the frontends

```bash
# Designer Frontend (new terminal)
cd leia-designer-frontend
cp .env.example .env
npm install && npm run dev    # http://localhost:5173

# Workbench Frontend (new terminal)
cd leia-workbench-frontend
cp .env.example .env
npm install && npm run dev    # http://localhost:8080
```

### 5. Sign in and add an API key

Open `http://localhost:5173` and sign in with the default admin. Then add a provider API key in the **API keys** page of the Designer, as described in [API keys and models](../teachers/api-keys.md). Without one, no LEIA session can start, because the Runner takes the key of every session from leia-auth.

The login and registration forms show a Cloudflare Turnstile check. The example configuration uses the Cloudflare test keys, which always pass but need Internet access. To switch the check off, set `TURNSTILE_ENABLED=false` in leia-auth and `VITE_TURNSTILE_ENABLED=false` in both frontends.

### Startup order

Start the databases first, because leia-auth, the two backends and the Runner connect to them on boot. The application services do not call each other while they start, so their order only matters when you begin to use them:

```text
MongoDB + Redis → leia-auth → Runner → Designer Backend → Workbench Backend → Frontends
```

### Updating an existing database

Activities and replications are stored as a list of stages. Databases created before that change have to be migrated once. Each backend has a script for its own database:

```bash
cd leia-designer-backend
npm run migrate:staged-activities               # dry run, prints the plan
npm run migrate:staged-activities -- --apply    # writes the changes

cd ../leia-workbench-backend
npm run migrate:staged-replications             # dry run, prints the plan
npm run migrate:staged-replications -- --apply  # writes the changes
```

Both scripts read `MONGO_URI` from `.env` and change nothing unless `--apply` is given. A new, empty database does not need them.

---

## Repository Index

| Repository | Page |
| --- | --- |
| [leia-org/leia-infrastructure-docker](https://github.com/leia-org/leia-infrastructure-docker) | [Infrastructure Docker](./infrastructure-docker) |
| [leia-org/leia-auth](https://github.com/leia-org/leia-auth) | [Auth](./auth) |
| [leia-org/leia-designer-frontend](https://github.com/leia-org/leia-designer-frontend) | [Designer Frontend](./designer-frontend) |
| [leia-org/leia-designer-backend](https://github.com/leia-org/leia-designer-backend) | [Designer Backend](./designer-backend) |
| [leia-org/leia-runner](https://github.com/leia-org/leia-runner) | [Runner](./runner) |
| [leia-org/leia-workbench-frontend](https://github.com/leia-org/leia-workbench-frontend) | [Workbench Frontend](./workbench-frontend) |
| [leia-org/leia-workbench-backend](https://github.com/leia-org/leia-workbench-backend) | [Workbench Backend](./workbench-backend) |
| [leia-org/web](https://github.com/leia-org/web) | [Web (Docs)](./web) |

---

## General Guidelines

1. **Fork** the relevant repository and clone your fork.
2. Create a **feature branch**: `feat/my-change` or `fix/my-bug`. In the six application repositories, branch off `develop` and open the Pull Request against `develop`. Their `main` branch is what runs in production and only receives promotions from `develop`.
3. Follow the repo-specific setup instructions in the pages above.
4. Use **Conventional Commits** for commit messages (`feat:`, `fix:`, `docs:`, etc.).
5. All contributions must pass existing tests before being reviewed.
6. Prefer small, focused PRs over large all-in-one diffs.
7. Found a bug or have an idea? Open a **GitHub Issue** in the appropriate repository.
