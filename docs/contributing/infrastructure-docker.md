---
sidebar_position: 2
tags:
  - contributing
  - infrastructure
  - docker
keywords:
  - LEIA
  - Docker
  - infrastructure
  - containers
  - contributing
  - local environment
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Infrastructure Docker

**Repository:** [leia-org/leia-infrastructure-docker](https://github.com/leia-org/leia-infrastructure-docker)

Docker Compose configurations for the LEIA system. The repository provides three Compose files (full stack, Designer-only, and Workbench-only) covering the two backends, the two frontends and the Runner, with two MongoDB instances and Redis. It also holds the automation behind the hosted LEIA: pull request preview environments and the promotion of `develop` to production.

:::warning The Compose files do not include leia-auth yet
The Compose files on `main` were written before the [leia-auth](./auth.md) service existed and have not caught up with the current images:

- There is no leia-auth container. Without it nobody can sign in, and the Runner cannot resolve the API key of a session.
- There is no S3-compatible storage for the images that the Designer generates.
- The `workbench-backend` container receives `DESIGNER_BACKEND_URL` and `DESIGNER_BACKEND_KEY`, but the service reads `MANAGER_URL` and `MANAGER_KEY`. It also receives no `JWT_SECRET`.
- The published frontend images have their backend URLs compiled in when they are built, so they do not call the containers of this stack.

Use these files as a starting point, not as a finished installation. To run LEIA today, start the services from source as described in [Contributing to LEIA](./index.md#running-the-full-stack-locally), or complete the Compose file with the missing service and variables. The pages of each service list the variables it needs.
:::

---

## System Architecture

The Compose stack is composed of **5 application services** backed by **3 infrastructure services**:

| Service | Image | Exposed Port | Role |
| --- | --- | --- | --- |
| `designer-backend` | `ghcr.io/leia-org/leia-designer-backend:latest` | `PORT_DESIGNER_BACKEND` (3001) | REST API for LEIAs, components and activities |
| `designer-frontend` | `ghcr.io/leia-org/leia-designer-frontend:latest` | `PORT_DESIGNER_FRONTEND` (3004) | Web UI for instructors |
| `workbench-backend` | `ghcr.io/leia-org/leia-workbench-backend:latest` | `PORT_WORKBENCH_BACKEND` (3002) | REST API for replications and sessions |
| `workbench-frontend` | `ghcr.io/leia-org/leia-workbench-frontend:latest` | `PORT_WORKBENCH_FRONTEND` (3005) | Web UI for workbench users |
| `runner` | `ghcr.io/leia-org/leia-runner:latest` | `PORT_RUNNER` (3003) | AI session execution engine |
| `mongodb-designer` | `mongo:latest` | `MONGO_PORT_DESIGNER` (27017) | Database for Designer |
| `mongodb-workbench` | `mongo:latest` | `MONGO_PORT_WORKBENCH` (27018) | Database for Workbench |
| `redis` | `redis:latest` | `REDIS_PORT` (6379) | Session store of the Runner |

All application images are pulled from the **GitHub Container Registry (GHCR)** and are built automatically via GitHub Actions in each service repository. The `latest` tag is built from the `main` branch.

The sixth application service, leia-auth, has its own image (`ghcr.io/leia-org/leia-auth`) but no entry in these Compose files.

### Inter-service communication

Inside a running Compose stack, the backend services reach each other by container name:

| Caller | Callee | Container URL | Auth header |
| --- | --- | --- | --- |
| `designer-backend` | `runner` | `http://runner:80` | `Authorization: Bearer <RUNNER_KEY>` |
| `workbench-backend` | `runner` | `http://runner:80` | `Authorization: Bearer <RUNNER_KEY>` |
| `workbench-backend` | `designer-backend` | `http://designer-backend:80` | `x-api-key: <DESIGNER_BACKEND_KEY>` |
| `runner` | `redis` | `redis://redis:6379` | - |
| `designer-backend` | `mongodb-designer` | `mongodb://mongodb-designer:27017` | Mongo credentials |
| `workbench-backend` | `mongodb-workbench` | `mongodb://mongodb-workbench:27017` | Mongo credentials |

:::info
`DESIGNER_BACKEND_KEY` must have the same value as `API_KEY`, which is what the Designer Backend checks. For the Workbench Backend to use that URL and key, they have to reach the container as `MANAGER_URL` and `MANAGER_KEY`.
:::

The frontends are not in this table. They run in the browser and call the URLs compiled into their bundle, not container names.

---

## Prerequisites

- **Docker** and **Docker Compose** installed.
- An **OpenAI API key** for the Runner's generation helpers. LEIA sessions use the provider API keys (OpenAI, Gemini, Ollama or ALMA) that each user stores in the **leia-auth** service, which has to be deployed alongside this stack.

---

## Project Structure

```text
leia-infrastructure-docker/
├── docker-compose.yaml          # Full stack (5 services + databases)
├── docker-compose-public.yaml   # Designer-only (backend, frontend, runner, MongoDB, Redis)
├── docker-compose-private.yaml  # Workbench-only (backend, frontend, runner, MongoDB, Redis)
├── .env.example                 # Environment variable template
├── previews/                    # Pull request preview environments and production promotion
├── agent/                       # Automation that acts on pull request commands
├── test-login/                  # Cloudflare Worker for the test login of pre-production
├── .github/workflows/           # Workflows that run the automation above
└── .gitignore
```

---

## Environment Variables

Copy the example file and fill in all values before starting any services:

```bash
cp .env.example .env
```

### Database

| Variable | Default | Description |
| --- | --- | --- |
| `MONGO_USERNAME` | `admin` | MongoDB root username |
| `MONGO_PASSWORD` | `password123` | MongoDB root password |
| `MONGO_PORT_DESIGNER` | `27017` | Host port for the Designer MongoDB |
| `MONGO_PORT_WORKBENCH` | `27018` | Host port for the Workbench MongoDB |
| `REDIS_PORT` | `6379` | Host port for Redis |

### Service Ports

| Variable | Default | Description |
| --- | --- | --- |
| `PORT_DESIGNER_BACKEND` | `3001` | Host port for the Designer Backend |
| `PORT_WORKBENCH_BACKEND` | `3002` | Host port for the Workbench Backend |
| `PORT_RUNNER` | `3003` | Host port for the Runner |
| `PORT_DESIGNER_FRONTEND` | `3004` | Host port for the Designer Frontend |
| `PORT_WORKBENCH_FRONTEND` | `3005` | Host port for the Workbench Frontend |

### Internal Service URLs

These are used for **inter-service communication inside the Docker network**. Do not change them unless you rename a service.

| Variable | Default | Description |
| --- | --- | --- |
| `DESIGNER_BACKEND_URL` | `http://designer-backend:80` | Designer Backend URL seen by the Workbench Backend |
| `RUNNER_URL` | `http://runner:80` | Runner URL seen by backend services |

### Frontend URLs

Used by backend services to configure CORS. Set these to the URL **users will access in their browser**.

| Variable | Default | Description |
| --- | --- | --- |
| `DESIGNER_FRONTEND_URL` | `http://localhost:3004` | Public URL of the Designer Frontend |
| `WORKBENCH_FRONTEND_URL` | `http://localhost:3005` | Public URL of the Workbench Frontend |

### Authentication and Security

:::warning
All secrets below have insecure defaults. **Change every one of them** before deploying to any non-local environment.
:::

| Variable | Description |
| --- | --- |
| `JWT_SECRET` | Secret used to verify JWT tokens. It has to match the one of leia-auth, which issues them |
| `API_KEY` | Key that the Designer Backend accepts in `x-api-key` |
| `RUNNER_KEY` | Authentication key shared between backends and the Runner |
| `DESIGNER_BACKEND_KEY` | Key used by the Workbench Backend to call the Designer Backend. Same value as `API_KEY` |
| `ADMIN_SECRET` | Admin-level secret for privileged Workbench operations |

### Default Admin Account

| Variable | Default | Description |
| --- | --- | --- |
| `DEFAULT_ADMIN_EMAIL` | `admin@leia.org` | Passed to the Designer Backend, which no longer reads it |
| `DEFAULT_ADMIN_PASSWORD` | `admin123` | Passed to the Designer Backend, which no longer reads it |

The default admin account is now created by leia-auth, from the variables of the same name in its own environment.

### AI / LLM Configuration

| Variable | Default | Description |
| --- | --- | --- |
| `OPENAI_API_KEY` | _(required)_ | OpenAI API key for the Runner's generation helpers |
| `OPENAI_EVALUATION_MODEL` | `gpt-4o` | Model used for LEIA evaluation |
| `DEFAULT_MODEL` | `openai-responses` | Runner provider module used when a session does not name one |
| `SESSION_TTL_SECONDS` | `86400` | Seconds a Runner session lives in Redis after its last activity. `0` disables expiration |
| `ALMA_BASE_URL` | `https://alma.us.es/api/models/llama-3.1-8b-instruct/v1` | Base URL of one ALMA model, overridden by the base URL of the user's key |
| `ALMA_MODEL` | `meta-llama/Llama-3.1-8B-Instruct` | Model id sent to ALMA (the Hugging Face repo id behind that base URL) |
| `ALMA_MAX_TOKENS` / `ALMA_EVALUATION_MAX_TOKENS` | `1024` / `2048` | Token limits per ALMA reply and per evaluation |
| `ALMA_TEMPERATURE` | `0.7` | Sampling temperature of ALMA replies |
| `ALMA_HISTORY_MAX_MESSAGES` | `60` | Messages kept in the history of an ALMA conversation |

### Environment

| Variable | Default | Description |
| --- | --- | --- |
| `NODE_ENV` | `production` | Runtime environment for all services |

---

## Deployment Options

The repository provides three Compose files for different deployment scenarios:

| File | Use case | Services included |
| --- | --- | --- |
| `docker-compose.yaml` | Full stack | 5 services + 2 MongoDB + Redis |
| `docker-compose-public.yaml` | Designer only | designer-backend, designer-frontend, runner, mongodb-designer, redis |
| `docker-compose-private.yaml` | Workbench only | workbench-backend, workbench-frontend, runner, mongodb-workbench, redis |

---

## Quick Start: Full Stack

Launch the containers of the full stack:

1. Clone the repository and enter the directory:

   ```bash
   git clone https://github.com/leia-org/leia-infrastructure-docker.git
   cd leia-infrastructure-docker
   ```

2. Copy and configure the environment file:

   ```bash
   cp .env.example .env
   ```

   At minimum, set your `OPENAI_API_KEY` and change all default secrets. Provider keys for LEIA sessions are added later by each user in the app.

3. Start all services:

   ```bash
   docker-compose -f docker-compose.yaml up -d
   ```

4. Verify all containers are running:

   ```bash
   docker-compose -f docker-compose.yaml ps
   ```

Once running, the containers listen at:

| Service | URL |
| --- | --- |
| Designer Frontend | `http://localhost:3004` |
| Workbench Frontend | `http://localhost:3005` |
| Designer Backend API | `http://localhost:3001` |
| Workbench Backend API | `http://localhost:3002` |
| Runner API | `http://localhost:3003` |

Remember the warning at the top of this page: until leia-auth and the missing variables are added, the containers start but the applications cannot be used end to end.

---

## Partial Deployments

### Designer Only

Runs only the Designer microservices (backend, frontend, runner, MongoDB, Redis):

```bash
docker-compose -f docker-compose-public.yaml up -d
```

Use this profile to work on the LEIA configuration workflow without spinning up the Workbench.

### Workbench Only

Runs only the Workbench microservices (backend, frontend, runner, MongoDB, Redis):

```bash
docker-compose -f docker-compose-private.yaml up -d
```

Use this profile when working on the experiment execution and student session flow.

---

## Stopping Services

```bash
# Stop and remove containers (data volumes are preserved)
docker-compose -f docker-compose.yaml down

# Stop and also remove data volumes (full reset)
docker-compose -f docker-compose.yaml down -v
```

:::warning
Using `down -v` will permanently delete all MongoDB and Redis data. Use only when you want a clean reset.
:::

---

## How the Hosted LEIA Is Deployed

The hosted LEIA at [leia.ovh](https://leia.ovh) does not use these Compose files. Its four backend services (leia-auth, the Designer Backend, the Workbench Backend and the Runner) run as separate container applications on a server, the two frontends are served by Cloudflare Workers, and all of them follow the `main` branch of their repository.

The `previews/` folder holds the automation around it:

- **Pull request previews.** A pull request against `develop` in one of the six application repositories can get its own preview environment. Pull requests in different repositories can be linked so that they share one environment. `previews/README.md` explains the manifest that links them.
- **Promotion to production.** The `Promote develop to main` workflow synchronizes the production configuration and prepares the release pull requests that bring `develop` into `main`.

---

## Contributing

1. Fork the repository and create a branch off `main`:

   ```bash
   git checkout -b feat/my-change
   ```

2. Copy `.env.example` to `.env` and configure it for local testing.

3. Make your changes to the relevant Compose file (`docker-compose.yaml`, `docker-compose-public.yaml`, or `docker-compose-private.yaml`).

4. Test your changes locally before opening a PR:

   ```bash
   docker-compose -f docker-compose.yaml up -d
   docker-compose -f docker-compose.yaml ps
   ```

5. Use **Conventional Commits** for your commit messages (`feat:`, `fix:`, `docs:`, etc.).

6. Open a Pull Request with a clear description of the infrastructure changes and their impact on service connectivity or environment variables.
