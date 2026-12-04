---
sidebar_position: 8
tags:
  - contributing
  - backend
  - workbench
keywords:
  - LEIA
  - workbench
  - backend
  - contributing
  - API
  - server
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Workbench Backend

**Repository:** [leia-org/leia-workbench-backend](https://github.com/leia-org/leia-workbench-backend)

The backend API powering the LEIA Workbench. It manages replications, student sessions, submissions, and evaluation results, and integrates in real time with the LEIA Runner for AI session execution. Instructors sign in through [leia-auth](./auth.md); this service only verifies the tokens it issues. Students need no account.

---

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Node.js + Express.js | Runtime and HTTP server |
| MongoDB + Mongoose | Database and ODM |
| Socket.io | Real-time WebSocket communication |
| @leia-org/luke-server | Voice sessions over a WebSocket |
| jsonwebtoken | Verification of the JWTs issued by leia-auth, and spectate tokens |
| Joi | Request validation |
| Winston | Logging |
| Swagger | API documentation |
| Axios | HTTP client for inter-service communication |
| Vitest | Testing |
| ESLint + Prettier | Code quality and formatting |
| Docker | Containerization |

---

## Prerequisites

- **Node.js** 22 (see `.nvmrc` for the pinned version)
- **npm**
- **MongoDB** running locally
- A running **leia-auth**, **Designer Backend** and **Runner**
- An **OpenAI API key** (or a Gemini one) only if you need voice sessions

---

## Project Structure

```text
leia-workbench-backend/
├── api/               # OpenAPI specification (served by Swagger UI)
├── scripts/           # Database migration scripts
├── src/
│   ├── config/        # MongoDB connection and feature switches
│   ├── controllers/   # Request handlers
│   ├── middlewares/   # Authentication, logging and error handling
│   ├── models/        # Mongoose models
│   ├── providers/     # Voice provider adapters
│   ├── repositories/  # Database queries
│   ├── routes/        # Route definitions
│   ├── services/      # Business logic and clients of the other services
│   ├── socket/        # Socket.IO server
│   ├── utils/         # Helpers
│   ├── validators/    # Joi schemas
│   └── index.js       # Server entry point
├── tests/             # Vitest test suites (regression and integration)
├── mermaid/           # Bundled Mermaid package and diagram parser
├── .env.example       # Environment variable template
├── .nvmrc             # Node.js version pin
├── docker-compose.yml # Compose file that builds and runs the backend
├── Dockerfile         # Container build configuration
└── package.json       # Dependencies and npm scripts
```

---

## Environment Variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

The **Example** column shows the value in `.env.example`. A dash means the variable is read by the code but is not in that file.

### Core

| Variable | Example | Description |
| --- | --- | --- |
| `MONGO_URI` | `mongodb://localhost:27017/workbenchv2` | MongoDB connection string |
| `PORT` | `3001` | HTTP server port |
| `NODE_ENV` | `develop` | Runtime environment. `develop` turns on debug logging |
| `FRONTEND_URL` | `http://localhost:8080` | Origins allowed by CORS, for HTTP and for Socket.IO, separated by commas |
| `CORS_PREVIEW_DOMAINS` | _(empty)_ | Base domains whose Cloudflare pull request previews are also allowed. Leave empty outside the pre-production deployment |

### Authentication

| Variable | Example | Description |
| --- | --- | --- |
| `JWT_SECRET` | `secret` | Secret that verifies the user tokens and signs the spectate tokens. Same value as in leia-auth |
| `JWT_ISSUER` | `http://localhost:3005` | Issuer that the user tokens must carry. Same value as in leia-auth |
| `JWT_AUDIENCE` | `leia-platform` | Audience that the user tokens must carry. Same value as in leia-auth |
| `ADMIN_SECRET` | `secret` | Secret checked by `POST /secret` and accepted as admin authentication by Socket.IO |
| `INTERN_TOKEN` | `secret_intern_token` | Token sent to leia-auth in `x-intern-token`. Same value as in leia-auth |

### Other services

| Variable | Example | Description |
| --- | --- | --- |
| `AUTH_URL` | `http://localhost:3005` | leia-auth URL, used to read and check the API keys of a replication |
| `RUNNER_URL` | `http://localhost:5002` | URL of the LEIA Runner service |
| `RUNNER_KEY` | `R2D2C3PO` | Authentication key for the Runner service |
| `MANAGER_URL` | `http://localhost:3000` | URL of the Designer Backend (Manager API) |
| `MANAGER_KEY` | `secret` | Key sent to the Designer Backend in `x-api-key`. Same value as its `API_KEY` |

### Voice

| Variable | Example | Description |
| --- | --- | --- |
| `OPENAI_API_KEY` | `sk-proj-...` | OpenAI key for voice sessions |
| `GEMINI_API_KEY` | - | Gemini key for voice sessions |

:::warning
Text sessions use the API keys that users store in leia-auth, so the server starts and works without `OPENAI_API_KEY`. Only voice sessions need a server key. Change all default secrets (`JWT_SECRET`, `ADMIN_SECRET`, `RUNNER_KEY`, `MANAGER_KEY`, `INTERN_TOKEN`) before any non-local deployment.
:::

---

## Local Development

1. Fork and clone the repository:

   ```bash
   git clone <your-fork-url>
   cd leia-workbench-backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy the environment template and configure your values:

   ```bash
   cp .env.example .env
   ```

   Check that `RUNNER_URL`, `MANAGER_URL` and `AUTH_URL` point to your local instances of those services.

4. Make sure MongoDB is running locally (default port `27017`).

5. Start the development server:

   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:3001`.
Swagger documentation is served at `http://localhost:3001/docs`.

Use `npm run dev` for local work. It loads `.env` and restarts on changes, while `npm start` expects the variables to be in the environment already.

---

## Docker

GitHub Actions publishes `ghcr.io/leia-org/leia-workbench-backend` on every push to `main` (tags `latest` and `main`) and to `develop` (tag `develop`). The image takes its configuration from environment variables, the same ones as `.env.example`:

```bash
docker run --rm --env-file /path/to/runtime.env -p 3001:3001 ghcr.io/leia-org/leia-workbench-backend:latest
```

The `docker-compose.yml` of the repository builds the image from the local sources and runs the backend alone. It does not start MongoDB, so `MONGO_URI` in your `.env` has to point at a database that the container can reach.

---

## API Routes

All routes are prefixed with `/api/v1`. The **Auth** column uses these terms:

- **Advanced**: `Authorization: Bearer <jwt>` with a token issued by leia-auth for an `advanced` or `admin` account.
- **Replication access**: the JWT of the owner of the replication or of an admin, or the share token of a shared replication in the `token` query parameter. A share link is not a read-only view: it lets its holder manage that one replication without an account.
- A dash: no credentials. Participant routes are addressed by the session id, which the participant receives when the session starts.

### Replications

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/manager/experiments` | Advanced | List the activities of the Designer Backend that can be replicated |
| `GET` | `/manager/experiments/:id` | Advanced | Get one of those activities |
| `GET` | `/replications` | Advanced | List your replications (all of them for an admin) |
| `GET` | `/replications/exists/:name` | Advanced | Check whether a name is taken |
| `POST` | `/replications` | Advanced | Create a replication of an activity |
| `GET` | `/replications/:id` | Replication access | Get a replication |
| `PATCH` | `/replications/:id/name` | Advanced | Rename |
| `PATCH` | `/replications/:id/toggle-shared` | Advanced | Switch the share link on or off |
| `PATCH` | `/replications/:id/regenerate-share-token` | Advanced | Replace the share token |
| `PATCH` | `/replications/:id/regenerate-code` | Replication access | Replace the access code for students |
| `PATCH` | `/replications/:id/toggle-active` | Replication access | Open or close the replication |
| `PATCH` | `/replications/:id/toggle-repeatable` | Replication access | Allow or forbid repeated attempts |
| `PATCH` | `/replications/:id/language` | Replication access | Change the language |
| `PATCH` | `/replications/:id/duration` | Replication access | Change the duration, in seconds |
| `PATCH` | `/replications/:id/experiment` | Replication access | Replace the activity of the replication |
| `PATCH` | `/replications/:id/form` | Replication access | Set the link to the form of the replication |
| `DELETE` | `/replications/:id/form` | Replication access | Remove that link |
| `PATCH` | `/replications/:id/data-usage` | Owner or admin | Change the data usage settings |
| `PATCH` | `/replications/:id/leia/:leiaId/runner-configuration` | Replication access | Choose the model and API key of a LEIA |
| `PATCH` | `/replications/:id/leia/:leiaId/toggle-ask-solution` | Replication access | Ask for a solution or not |
| `PATCH` | `/replications/:id/leia/:leiaId/toggle-evaluate-solution` | Replication access | Grade the solution or not |
| `PATCH` | `/replications/:id/leia/:leiaId/evaluation-mode` | Replication access | Choose how the solution is graded |
| `PATCH` | `/replications/:id/leia/:leiaId/toggle-show-solution` | Replication access | Show the reference solution or not |
| `PATCH` | `/replications/:id/leia/:leiaId/previous-stage-view` | Replication access | Choose what a LEIA shows from the previous stage |
| `PATCH` | `/replications/:id/stages/:stageId/previous-conversation` | Replication access | Choose whether a stage shows the previous conversation |
| `PATCH` | `/replications/:id/sessions/:sessionId/score` | Replication access | Change the score of a session by hand |
| `GET` | `/replications/:id/conversations` | Replication access | Get the conversations of a replication |
| `GET` | `/replications/:id/conversations/csv` | Replication access | Download them as CSV |

### Sessions (participants)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/interactions` | - | Start a session with an email and the code of a replication. Returns the session id |
| `POST` | `/interactions/test` | Replication access | Start a test session |
| `GET` | `/interactions/:sessionId` | - | Get session data |
| `POST` | `/interactions/:sessionId/data-usage-consent` | - | Record the answer to the data usage notice |
| `POST` | `/interactions/:sessionId/messages` | - | Send a message in an active session |
| `POST` | `/interactions/:sessionId/messages/stream` | - | Send a message and receive the reply as a stream |
| `POST` | `/interactions/:sessionId/draft` | - | Save a draft of the solution |
| `POST` | `/interactions/:sessionId/result` | - | Submit the final result and close the session |
| `POST` | `/interactions/:sessionId/finish` | - | Close the session without a result |
| `POST` | `/interactions/:sessionId/next-stage` | - | Move on to the next stage of the activity |
| `GET` | `/interactions/:sessionId/solution` | - | Get the reference solution |
| `GET` | `/interactions/:sessionId/evaluation` | - | Get the AI evaluation of a session's result |
| `GET` | `/interactions/:sessionId/conversation-dynamics` | - | Get the state of the conversation dynamics |
| `GET` | `/interactions/:sessionId/previous-conversation` | - | Get the conversation of the previous stage |
| `GET` | `/interactions/:sessionId/previous-submitted-solution` | - | Get the solution submitted in the previous stage |

### Spectating, voice and models

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/spectator/replications/:id/sessions` | Replication access | List the live sessions of a replication |
| `POST` | `/spectator/sessions/:id/token` | Replication access | Create a spectate token for a session |
| `GET` | `/spectator/sessions/:id` | Spectate token | Get a session as a spectator. The token goes in the `token` query parameter or in the `x-spectate-token` header |
| `POST` | `/realtime/session` | - | Open a voice session. The body is an SDP offer and the `X-Session-Id` header names the session |
| `POST` | `/realtime/transcriptions/:sessionId` | - | Save the transcription of a voice turn |
| `POST` | `/realtime/luke-token/:sessionId` | - | Get a token for the voice WebSocket at `/luke` |
| `GET` | `/provider` | Advanced | List the providers and models that the Runner offers |
| `GET` | `/runner/models` | Replication access | List the models of the Runner |
| `POST` | `/secret` | - | Check the admin secret |

Full request and response schemas are in the Swagger UI at `http://localhost:3001/docs`.

---

## Socket.IO Events

The Workbench Backend uses Socket.IO for real-time communication. Connect to `http://localhost:3001` with one of the supported auth payloads:

```js
// Instructor: the user JWT issued by leia-auth
{ token: "user-jwt" }

// Share link of a replication (can join its dashboard room)
{ shareToken: "share-token-of-the-replication" }

// Spectator of one session
{ jwt: "spectate-token-from-/spectator/sessions/:id/token" }

// Admin secret
{ adminSecret: "your-admin-secret" }
```

### Events emitted by the client

| Event | Payload | Description |
| --- | --- | --- |
| `spectate:join` | `sessionId` | Join a session room for real-time updates. The server answers `spectate:joined` or `spectate:error` |
| `spectate:leave` | `sessionId` | Leave a session room |
| `dashboard:join` | `replicationId` | Join the replication dashboard room. The server answers `dashboard:joined` or `dashboard:error` |
| `dashboard:leave` | `replicationId` | Leave the dashboard room |
| `session:typing` | `{ sessionId, isTyping }` | Broadcast typing indicator for a session |

### Events emitted by the server

| Event | Room | Description |
| --- | --- | --- |
| `message:new` | `session:<sessionId>` | New message added to a session |
| `user:typing` | `session:<sessionId>` | Relays typing status to spectators |
| `session:message` | `replication:<replicationId>` | New message in one of the sessions of the replication |
| `session:finished` | Both rooms | Session was closed |
| `session:evaluated` | Both rooms | The evaluation of a session is ready |
| `run:stageChanged` | Both rooms | A participant moved to another stage |
| `session:supervisorFlag` | `replication:<replicationId>` | The supervisor raised a flag. Sent only to the owner and to admins |

---

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| Dev server | `npm run dev` | Start with `.env` loaded and restart on changes |
| Production | `npm start` | Start the server with the variables of the environment |
| Tests | `npm test` | Run the regression tests (`npm run test:regression`). No MongoDB needed |
| Integration tests | `npm run test:integration` | Run against a real MongoDB given in `TEST_MONGO_URI` |
| Tests (watch) | `npm run test:watch` | Run tests in watch mode |
| Lint | `npm run lint` | Check code with ESLint |
| Lint fix | `npm run lint:fix` | Auto-fix lint issues |
| Format | `npm run format` | Format code with Prettier |
| Migration | `npm run migrate:staged-replications` | Convert replications and sessions saved before stages existed. Dry run unless `-- --apply` is added |

### Migrating old replications

Replications are stored as a list of stages, and an activity run links the sessions that one participant opens across the stages. `migrate:staged-replications` converts the replications and sessions of a database created before that change. It reads `MONGO_URI`, prints what it would change and writes nothing:

```bash
npm run migrate:staged-replications
npm run migrate:staged-replications -- --verbose              # more detail in the report
npm run migrate:staged-replications -- --skip-test-sessions   # leave test sessions out
npm run migrate:staged-replications -- --apply                # writes the changes
```

Make a backup before running it with `--apply`. A new database does not need it.

---

## Contributing

1. Fork the repository and create a branch off `develop`, the integration branch:

   ```bash
   git checkout -b feat/my-feature origin/develop
   ```

2. Follow the existing ESLint and Prettier configuration

   :::danger
   **Do not disable rules without justification.**
   :::

3. All new endpoints must include:
   - **Joi validation** for request bodies and query parameters.
   - **Proper error handling** with consistent HTTP status codes.
   - **Authentication checks** where sensitive data is involved.
   - An entry in the **OpenAPI specification** under `api/`.

4. Write or update **Vitest tests** for your changes:

   ```bash
   npm test
   ```

5. Use **Conventional Commits** for your commit messages (`feat:`, `fix:`, `docs:`, etc.).

6. Open a Pull Request against `develop` with a clear description of the API changes made.
