---
sidebar_position: 1
tags:
  - guide
  - installation
  - LEIA
keywords:
  - LEIA
  - installation
  - tools
  - docker-compose
  - docker
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Installation and deployment

This section explains how to start LEIA on your own machine with Docker. If you are a developer who wants to extend the system, move on to the [contributing section](../contributing/index.md).

:::warning Read this first
LEIA is made of six services, and the Docker Compose files of the infrastructure repository start five of them. The sixth one, **leia-auth**, signs users in and stores their API keys, and it is not in those files yet. Until it is added, the steps below start the containers but do not give you a system you can sign in to.

Today the route that works is the [installation for developers](../contributing/developers.md), which runs every service from source. If you only want to use LEIA, the hosted version at [designer.leia.ovh](https://designer.leia.ovh) needs no installation.
:::

## Start the containers

Before proceeding make sure you have [Docker](https://docs.docker.com/engine/install/) and [docker-compose](https://docs.docker.com/compose/install/) installed on your system, and create an OpenAI API key. If you do not know how to generate one, follow this [tutorial](https://developers.openai.com/api/docs/quickstart/). The Runner uses that key for its content generators. The LEIA sessions themselves use the provider API keys (OpenAI, Gemini, Ollama or ALMA) that each user adds in the app, which are stored by the leia-auth service.

Clone the infrastructure repository and create the environment file:

```bash
git clone https://github.com/leia-org/leia-infrastructure-docker.git
cd leia-infrastructure-docker
cp .env.example .env
```

Your `.env` should look like this:

:::tip
Use Docker secrets so you improve your security.
:::

```bash
# Database
MONGO_USERNAME=admin
MONGO_PASSWORD=changeme
MONGO_PORT_DESIGNER=27017
MONGO_PORT_WORKBENCH=27018
REDIS_PORT=6379

# Security
JWT_SECRET=your-jwt-secret-here
API_KEY=your-api-key-here
RUNNER_KEY=your-runner-key-here
DESIGNER_BACKEND_KEY=your-designer-backend-key-here
ADMIN_SECRET=your-admin-secret-here
OPENAI_API_KEY=sk-your-openai-api-key-here

# Service Configuration
NODE_ENV=development
DEFAULT_ADMIN_EMAIL=admin@example.com
DEFAULT_ADMIN_PASSWORD=changeme

# AI/ML Configuration
OPENAI_EVALUATION_MODEL=gpt-4o
DEFAULT_MODEL=openai-responses
SESSION_TTL_SECONDS=86400
ALMA_BASE_URL=https://alma.us.es/api/models/llama-3.1-8b-instruct/v1
ALMA_MODEL=meta-llama/Llama-3.1-8B-Instruct

# Service URLs (Internal - Docker network)
DESIGNER_BACKEND_URL=http://designer-backend:80
RUNNER_URL=http://runner:80

# Frontend URLs (External)
DESIGNER_FRONTEND_URL=http://localhost:3004
WORKBENCH_FRONTEND_URL=http://localhost:3005

# Service Ports (External)
PORT_DESIGNER_BACKEND=3001
PORT_WORKBENCH_BACKEND=3002
PORT_RUNNER=3003
PORT_DESIGNER_FRONTEND=3004
PORT_WORKBENCH_FRONTEND=3005
```

Use strong passwords and keys, set `DESIGNER_BACKEND_KEY` to the same value as `API_KEY`, and do not forget to include your OpenAI API key. Then start the stack:

```bash
docker-compose -f docker-compose.yaml up -d
```

[Infrastructure Docker](../contributing/infrastructure-docker.md) describes every variable and the two smaller Compose files, one for the Designer and one for the Workbench.

## What is still missing

To turn those containers into a working LEIA, a deployment has to add what the Compose files do not cover yet:

- **leia-auth**, with its own database. See [Auth](../contributing/auth.md) for its image and variables. `JWT_SECRET` has to be the same in leia-auth and in both backends, and the default admin account comes from the `DEFAULT_ADMIN_EMAIL` and `DEFAULT_ADMIN_PASSWORD` of leia-auth.
- **The variables that connect the services to leia-auth.** The [Designer Backend](../contributing/designer-backend.md#environment-variables), the [Workbench Backend](../contributing/workbench-backend.md#environment-variables) and the [Runner](../contributing/runner.md#environment-variables) each list theirs.
- **Frontends built for your addresses.** The published frontend images call the backends they were built for. Build your own as explained in [Designer Frontend](../contributing/designer-frontend.md#deployment) and [Workbench Frontend](../contributing/workbench-frontend.md#deployment).
- **An S3-compatible bucket**, only if you want the Designer to generate avatars and infographics.

If the deployment fails, ask in [LEIA Community on Telegram](https://t.me/leia_community). Never paste your `.env` file there, it holds your passwords and keys.
