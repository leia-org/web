---
sidebar_position: 3
tags:
  - contributing
  - backend
  - auth
keywords:
  - LEIA
  - leia-auth
  - authentication
  - API keys
  - JWT
  - contributing
---

# Auth (leia-auth)

**Repository:** [leia-org/leia-auth](https://github.com/leia-org/leia-auth)

The service that owns user accounts for the whole platform. It registers users, signs them in, issues the JWTs that the Designer Backend and the Workbench Backend verify, and stores the provider API keys (OpenAI, Gemini, Ollama, ALMA) that each user adds in the app. No other service keeps passwords or provider keys.

---

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Node.js + Express.js | Runtime and HTTP server |
| MongoDB + Mongoose | Users and system API keys |
| jsonwebtoken + bcryptjs | Token signing and password hashing |
| AES-256-GCM (Node `crypto`) | Encryption of stored provider API keys |
| Joi | Request validation |
| Cloudflare Turnstile | Bot check on login and registration |
| Swagger UI | API documentation |
| Vitest | Testing |
| Docker | Containerization |

---

## Prerequisites

- **Node.js** 22 (see `.nvmrc`)
- **npm**
- **MongoDB** reachable at the URI in `MONGO_URI`

---

## What It Does

- **Accounts and roles.** A user has one of three roles: `instructor`, `advanced` or `admin`. Registration through the public form always creates an `instructor`. Only an admin can change a role. The [teacher guide](../teachers/accounts-and-roles.md#the-three-roles) lists what each role may do.
- **Default admin.** On start, if the database has no admin user, the service creates one with `DEFAULT_ADMIN_EMAIL` and `DEFAULT_ADMIN_PASSWORD`.
- **Login.** `POST /api/v1/users/login` returns a short-lived access token (`{ "token": "..." }`) and sets an HTTP-only session cookie. The frontends send the access token to their own backend as `Authorization: Bearer <token>` and call `GET /api/v1/users/session` with the cookie to get a fresh one.
- **Provider API keys.** Users add their own keys, and admins add system keys, which every account can use unless system keys are switched off for it. Key values are encrypted with `API_KEY_STORAGE_SECRET` before they reach MongoDB. When a key is created or changed, the service checks it against the provider (OpenAI, Gemini and ALMA; Ollama keys are accepted as they are).
- **Key resolution for the Runner.** The Runner never reads provider keys from its own environment for a LEIA session. It asks leia-auth for the key of each session with the shared `INTERN_TOKEN`.

---

## Who Calls It

| Caller | Endpoints | Auth |
| --- | --- | --- |
| Designer Frontend, Workbench Frontend | `/users/login`, `/users/logout`, `/users/session`, `/users/register`, `/users/profile/*`, `/apikeys` | Turnstile token on login and register, then session cookie or `Authorization: Bearer <jwt>` |
| Runner | `POST /apikeys/get-value` | `x-intern-token: <INTERN_TOKEN>` |
| Workbench Backend | `POST /apikeys/validate-provider` | `x-intern-token: <INTERN_TOKEN>` |
| Workbench Backend | `GET /apikeys` (default key of the user who creates a replication) | The user's JWT, forwarded |
| Designer Backend | `GET /users/intern/:id` (owner profile of a resource) | `x-intern-token: <INTERN_TOKEN>` |

leia-auth itself calls the Runner (`POST /api/v1/revoke`, with `Authorization: Bearer <RUNNER_KEY>`) every time an API key is changed or deleted, so that the Runner stops using the old value.

---

## Environment Variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

The **Example** column shows the value in `.env.example`.

### Core

| Variable | Example | Description |
| --- | --- | --- |
| `MONGO_URI` | `mongodb://localhost:27017/auth` | MongoDB connection string |
| `PORT` | `3005` | HTTP server port |
| `NODE_ENV` | `develop` | Runtime environment. In `production` the session cookie is secure by default and the Turnstile bypass token is ignored |
| `DEFAULT_ADMIN_EMAIL` | `admin@leiaorg.com` | Email of the admin created when the database has none |
| `DEFAULT_ADMIN_PASSWORD` | `secret` | Password of that admin |
| `API_KEY_STORAGE_SECRET` | 64 hex characters | 32-byte key, written as 64 hexadecimal characters, that encrypts stored provider keys. Keys saved with another secret cannot be decrypted |
| `API_KEY` | `secret` | Value accepted in the `x-api-key` header, with read-only rights |

### Tokens and session

| Variable | Example | Description |
| --- | --- | --- |
| `JWT_SECRET` | `secret` | Secret that signs every token. The Designer Backend and the Workbench Backend need the same value to verify them |
| `JWT_ISSUER` | `http://localhost:3005` | Issuer written into the tokens. Same value in both backends |
| `JWT_AUDIENCE` | `leia-platform` | Audience written into the tokens. Same value in both backends |
| `ACCESS_TOKEN_EXPIRES_IN` | `15m` | Lifetime of the access token |
| `SESSION_TOKEN_EXPIRES_IN` | `1d` | Lifetime of the token inside the session cookie |
| `SESSION_COOKIE_NAME` | `leia_session_local` | Name of the session cookie (`leia_session` when unset) |
| `SESSION_COOKIE_SECURE` | `false` | Send the cookie only over HTTPS |
| `SESSION_COOKIE_SAME_SITE` | `lax` | `lax`, `strict` or `none` |
| `SESSION_COOKIE_MAX_AGE_SECONDS` | `86400` | Lifetime of the cookie in the browser |

### Other services and CORS

| Variable | Example | Description |
| --- | --- | --- |
| `DESIGNER_FRONTEND_URL` | `http://localhost:5173` | Origin allowed by CORS |
| `WORKBENCH_FRONTEND_URL` | `http://localhost:8080` | Origin allowed by CORS |
| `AUTH_ALLOWED_ORIGINS` | `http://localhost:8081,http://localhost:8080` | Extra origins allowed by CORS, separated by commas |
| `CORS_PREVIEW_DOMAINS` | _(empty)_ | Base domains whose Cloudflare pull request previews are also allowed. Leave empty outside the pre-production deployment |
| `RUNNER_URL` | `http://localhost:5002` | Runner URL, used to revoke API keys |
| `RUNNER_KEY` | `R2D2C3PO` | Same value as `RUNNER_KEY` in the Runner |
| `INTERN_TOKEN` | `secret_intern_token` | Token that the Runner and both backends send in `x-intern-token`. Same value in all four services |

### Turnstile

| Variable | Example | Description |
| --- | --- | --- |
| `TURNSTILE_ENABLED` | `true` | Set to `false` to skip the bot check. Both frontends then need `VITE_TURNSTILE_ENABLED=false` |
| `CLOUDFLARE_SECRET_KEY` | Cloudflare test key | Turnstile secret. The example value is the Cloudflare test secret that always passes |
| `TURNSTILE_BYPASS_TOKEN` | `swagger-turnstile-token` | Token accepted instead of a real challenge, for Swagger and scripts. Ignored when `NODE_ENV=production` |

`.env.example` also lists `LEIA_ENVIRONMENT`, `PRE_TEST_LOGIN_ENABLED` and two `CLOUDFLARE_ACCESS_*` variables. They belong to a test login that only exists on the pre-production deployment. Leave them as they are.

:::warning
Change `JWT_SECRET`, `INTERN_TOKEN`, `RUNNER_KEY`, `API_KEY`, `API_KEY_STORAGE_SECRET` and the default admin password before any non-local deployment. Generate the storage secret with `openssl rand -hex 32`.
:::

---

## Local Development

1. Fork and clone the repository:

   ```bash
   git clone <your-fork-url>
   cd leia-auth
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy the environment template and configure your values:

   ```bash
   cp .env.example .env
   ```

4. Make sure MongoDB is running (default port `27017`).

5. Start the development server:

   ```bash
   npm run dev
   ```

The API is available at `http://localhost:3005` and the Swagger documentation at `http://localhost:3005/docs`.

Use `npm run dev` for local work. It loads `.env` and restarts on changes, while `npm start` expects the variables to be in the environment already.

On the first start, the log shows that the default admin was created. Sign in to the Designer with that account to get an admin session.

---

## API Routes

All routes are prefixed with `/api/v1`. In the **Auth** column, **JWT** means an access token in `Authorization: Bearer <token>`, **User** means any signed-in account (access token or session cookie) and **Admin** means a signed-in account with the admin role.

### Users

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/users/login` | Turnstile | Sign in. Returns an access token and sets the session cookie |
| `POST` | `/users/logout` | - | Clear the session cookie |
| `POST` | `/users/register` | Turnstile | Create an `instructor` account |
| `GET` | `/users/session` | Session cookie | Exchange the cookie for a new access token |
| `PUT` | `/users/profile/update` | JWT | Change your own email |
| `PUT` | `/users/profile/change-password` | JWT | Change your own password |
| `POST` | `/users` | Admin | Create a user with any role |
| `GET` | `/users` | Admin | List users |
| `GET` | `/users/:id` | Admin | Get a user |
| `GET` | `/users/email/:email` | Admin | Get a user by email |
| `PUT` | `/users/:id` | JWT | Update a user. Changing a role or another user needs the admin role |
| `DELETE` | `/users/:id` | Admin | Delete a user |
| `GET` | `/users/intern/:id` | Intern token | User profile for other services |

### API keys

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/apikeys` | User | List your API keys, with the system keys you can use |
| `POST` | `/apikeys` | User | Add an API key |
| `GET` | `/apikeys/:apiKeyId` | User | Get one of your API keys |
| `PUT` | `/apikeys/:apiKeyId` | User | Update an API key |
| `PUT` | `/apikeys/manage-default/:apiKeyId` | User | Choose your default key |
| `DELETE` | `/apikeys/:apiKeyId` | User | Delete an API key |
| `POST` | `/apikeys/system` | Admin | Add a system key |
| `PUT` | `/apikeys/system/:id` | Admin | Update a system key |
| `DELETE` | `/apikeys/system/:id` | Admin | Delete a system key |
| `POST` | `/apikeys/get-value` | Intern token | Decrypted key of a session, for the Runner |
| `POST` | `/apikeys/validate-provider` | Intern token | Check that a key belongs to a provider |

Full request and response schemas are in the Swagger UI.

---

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| Dev server | `npm run dev` | Start with `.env` loaded and restart on changes |
| Production | `npm start` | Start the server with the variables of the environment |
| Tests | `npm test` | Run the regression tests (no MongoDB needed) |
| Tests (watch) | `npm run test:watch` | Run tests in watch mode |
| Integration tests | `npm run test:integration` | Run against a real MongoDB given in `TEST_MONGO_URI` |

---

## Docker

GitHub Actions publishes `ghcr.io/leia-org/leia-auth` on every push to `main` (tags `latest` and `main`) and to `develop` (tag `develop`). The container listens on port `3005` and takes its configuration from environment variables:

```bash
docker run --rm --env-file /path/to/runtime.env -p 3005:3005 ghcr.io/leia-org/leia-auth:latest
```

---

## Contributing

1. Fork the repository and create a branch off `develop`, the integration branch:

   ```bash
   git checkout -b feat/my-feature origin/develop
   ```

2. Write or update **Vitest tests** for your changes:

   ```bash
   npm test
   ```

3. Never log or return a decrypted API key outside the intern routes.

4. Use **Conventional Commits** for your commit messages (`feat:`, `fix:`, `docs:`, etc.).

5. Open a Pull Request against `develop` with a clear description of the API changes made.
