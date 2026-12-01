---
sidebar_position: 10
tags:
  - contributing
  - guide
  - developers
  - installation
  - tools
keywords:
  - LEIA
  - contributing
  - installation
  - tools
  - node.js
  - docker-compose
  - docker
  - git
  - github
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Installation for developers

This section covers the tools you need to extend LEIA and to run it on your own machine. It is written for contributors, so it goes further than the usual installation. If you want to extend or work on LEIA, read on.

## LEIA deployment

### Locally run GitHub repositories (RECOMMENDED)

The first thing you need is [Git](https://git-scm.com/install/). If you do not have it yet, follow the instructions on its official site: [https://git-scm.com/install/](https://git-scm.com/install/)

Once you have Git installed, clone the official repositories and the ones you forked.

:::important
Fork only the repositories you want to change, and clone the official version of the others. That way it is easy to see which parts of the system you are touching. If you later need to change another part, fork that repository and use your fork instead of the official one. For the `.env` variables of each repository, check its page in this section.
:::

These are the commands to clone every repository:

```bash
## Auth
git clone https://github.com/leia-org/leia-auth.git
## Designer
git clone https://github.com/leia-org/leia-designer-backend.git
git clone https://github.com/leia-org/leia-designer-frontend.git
##  Runner
git clone https://github.com/leia-org/leia-runner.git
## Workbench
git clone https://github.com/leia-org/leia-workbench-backend.git
git clone https://github.com/leia-org/leia-workbench-frontend.git
## (Optional) Documentation
git clone https://github.com/leia-org/web.git
## (Optional) Infrastructure
git clone https://github.com/leia-org/leia-infrastructure-docker.git
```

The six application repositories (auth, the two backends, the two frontends and the Runner) are all needed to run LEIA. In those six, development happens on the `develop` branch, and `main` is what runs in production.

Before doing anything else, make sure that you have an IDE and the proper tools.

:::tip
We recommend [VS Code](https://code.visualstudio.com/download).
:::

You also need [Node.js](https://nodejs.org/en/download) **22**. We strongly recommend installing it through [nvm](https://github.com/nvm-sh/nvm): the application repositories, except the Runner, have an `.nvmrc` file, so `nvm use` selects the right version. LEIA also needs [MongoDB](https://www.mongodb.com/docs/manual/installation/) and [Redis](https://redis.io/docs/latest/operate/oss_and_stack/install/archive/install-redis/). You can install them, or run them with [Docker](https://docs.docker.com/engine/install/) as shown below.

Once you have the tools, install the dependencies of every repository and prepare the `.env` files. The example files work together as they are for a local stack:

```bash
## Auth
cd leia-auth
npm install
cp .env.example .env
cd ..
## Designer
cd leia-designer-backend
npm install
cp .env.example .env
cd ..
cd leia-designer-frontend
npm install
cp .env.example .env
cd ..
##  Runner
cd leia-runner
npm install
cp .env.example .env
cd ..
## Workbench
cd leia-workbench-backend
npm install
cp .env.example .env
cd ..
cd leia-workbench-frontend
npm install
cp .env.example .env
cd ..
## (Optional) Documentation
cd web
npm install
cd ..
```

:::tip
Start each application repository with `npm run dev`. In leia-auth and in the two backends it is the command that loads the `.env` file, and in the frontends it starts the Vite dev server. Only the documentation site (`web`) starts with `npm start`.
:::

MongoDB and Redis have to be running before you start the services. If you prefer Docker to a local installation, run:

```bash
docker run -d --name redis-leia -p 6379:6379 redis:latest
docker run -d --name mongo-leia -p 27017:27017 mongo:latest
```

After these commands, Redis is available at `localhost:6379` and MongoDB at `mongodb://localhost:27017`, which are the addresses in the `.env.example` files. A single MongoDB instance serves leia-auth, the Designer Backend and the Workbench Backend, each with its own database. If your MongoDB needs a user and a password, add them to the `MONGO_URI` of those three services.

Then start the services and sign in. [Running the full stack locally](./index.md#running-the-full-stack-locally) gives the order, the optional image storage, the first login with the default admin and the API key you have to add before any LEIA can answer.

:::danger
**No LEIA session works without leia-auth and an API key.** leia-auth signs users in and holds the provider API keys. Start it first, sign in to the Designer with its default admin account and add a key in the **API keys** page.
:::

If you point the backends at a database that was created with an older version of LEIA, run the migration scripts once. See [Updating an existing database](./index.md#updating-an-existing-database).

### Use Docker images

Every application repository publishes a Docker image to the GitHub Container Registry on each push to `main` (tag `latest`) and to `develop` (tag `develop`):

```text
ghcr.io/leia-org/leia-auth
ghcr.io/leia-org/leia-designer-backend
ghcr.io/leia-org/leia-workbench-backend
ghcr.io/leia-org/leia-runner
ghcr.io/leia-org/leia-designer-frontend
ghcr.io/leia-org/leia-workbench-frontend
```

You can run from these images the services that you do not plan to change, and run only your forks from source. You need [Docker](https://docs.docker.com/engine/install/) installed. For the four backend images, pass the same variables as in the `.env.example` of the repository:

```bash
docker run --rm --env-file /path/to/runtime.env -p 3005:3005 ghcr.io/leia-org/leia-auth:latest
```

:::danger
Adapt the variables to where each service really runs. Inside a container, `localhost` is the container itself, so a URL such as `RUNNER_URL=http://localhost:5002` no longer reaches a Runner that runs on your machine. **Check the URLs in the environment file of every container and in the `.env` of every fork you run from source.**
:::

The two frontend images are different. Their backend URLs are compiled into the bundle, so the published images call the backends they were built for. To use a frontend with your local services, run it from source with `npm run dev`, or build your own image as explained in [Designer Frontend](./designer-frontend.md#deployment) and [Workbench Frontend](./workbench-frontend.md#deployment).

The [leia-infrastructure-docker](https://github.com/leia-org/leia-infrastructure-docker) repository has Docker Compose files for the stack. Read [Infrastructure Docker](./infrastructure-docker.md) before using them: they do not include leia-auth yet.
