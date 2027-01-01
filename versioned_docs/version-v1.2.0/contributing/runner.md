---
sidebar_position: 6
tags:
  - contributing
  - backend
  - api
  - runner
keywords:
  - LEIA
  - runner
  - customer API
  - backend
  - contributing
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Runner (LEIA Customer API)

**Repository:** [leia-org/leia-runner](https://github.com/leia-org/leia-runner)

The LEIA Runner is the AI session execution engine. It manages LEIA instances, handles student–AI conversations in real time, and integrates with LLM providers (OpenAI, Gemini, Ollama and ALMA). It is consumed by both the Designer Backend and the Workbench Backend.

---

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Node.js + Express.js | Runtime and HTTP server |
| Redis | Session state, conversation history and session expiration |
| OpenAI SDK, @google/genai | OpenAI and Gemini providers (Ollama and ALMA are called over HTTP) |
| Zod | Schemas of the structured model outputs |
| Swagger UI | Interactive API documentation |
| OpenTelemetry | Optional tracing to Langfuse |
| sharp | Compression of generated images |
| Vitest | Testing |
| nodemon | Dev server with auto-reload |
| Docker | Containerization |

---

## Prerequisites

- **Node.js** >= 20.x (the `engines` field; the other LEIA services pin Node 22, which works here too)
- **npm**
- **Redis** running locally (default: `redis://localhost:6379`)
- A running **leia-auth** service. Users store their provider API keys (OpenAI, Gemini, Ollama or ALMA) there and the Runner resolves them for each session

---

## Project Structure

```text
leia-runner/
├── api/               # OpenAPI/Swagger spec files
├── config/            # Redis client and session expiration
├── controllers/       # Request handlers for each route
├── models/            # Model manager, conversation store and one module per LLM provider
├── routes/            # Route definitions
├── scripts/           # Evaluation scripts
├── services/          # Core business logic and LLM integration
├── tests/             # Vitest test suites
├── utils/             # Utility functions
├── server.js          # Server entry point (npm start, npm run dev)
├── index.js           # Alternative bootstrap that exports deploy() and undeploy()
├── .env.example       # Environment variable template
├── .oastoolsrc        # OpenAPI tooling configuration
├── docker-compose.yml # Compose file (Runner + Redis)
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
| `PORT` | `5002` | HTTP server port (`5000` when unset) |
| `REDIS_URL` | `redis://localhost:6379` | Redis connection string |
| `RUNNER_KEY` | `R2D2C3PO` | Bearer token required by callers to authenticate requests |
| `DEFAULT_MODEL` | `openai-responses` | Provider module used when a session does not name one |
| `VITE_AUTH_SERVICE_BACKEND` | `http://localhost:3005` | leia-auth URL, used to resolve the API key of each session |
| `INTERN_TOKEN` | `secret_intern_token` | Shared token for the Runner → leia-auth calls (same value in leia-auth) |

### Sessions and history

| Variable | Example | Description |
| --- | --- | --- |
| `SESSION_TTL_SECONDS` | `86400` | Seconds a session lives in Redis after its last activity. `0` disables expiration |
| `CONVERSATION_HISTORY_MAX_MESSAGES` | `60` | Messages kept in the conversation history that the Runner stores in Redis |
| `CONVERSATION_HISTORY_TTL` | _(commented)_ | Optional shorter lifetime of that history, in seconds. Never longer than the session |
| `CONVERSATION_CACHE_ENABLED` | `false` | Keep a Redis copy of the participant dialogue for OpenAI and Gemini sessions too. `OPENAI_CONVERSATION_CACHE_ENABLED` and `GEMINI_CONVERSATION_CACHE_ENABLED` set it per provider |

### Providers

| Variable | Example | Description |
| --- | --- | --- |
| `OLLAMA_BASE_URL` | `http://localhost:11434` | Ollama server, overridden by the base URL of the user's key |
| `OLLAMA_MODEL` / `OLLAMA_EVALUATION_MODEL` | `gemma3:4b` | Ollama models for conversation and evaluation |
| `OLLAMA_HISTORY_MAX_MESSAGES` | `60` | History length for Ollama sessions, instead of the generic value |
| `ALMA_BASE_URL` | `https://alma.us.es/api/models/llama-3.1-8b-instruct/v1` | Base URL of one ALMA model, overridden by the base URL of the user's key |
| `ALMA_MODEL` | _(commented)_ | Model id sent to ALMA (the Hugging Face repo id, not the URL slug). Defaults to `meta-llama/Llama-3.1-8B-Instruct` with the default base URL |
| `ALMA_MAX_TOKENS` / `ALMA_EVALUATION_MAX_TOKENS` | `1024` / `2048` | Token limits per reply and per evaluation |
| `ALMA_TEMPERATURE` | `0.7` | Sampling temperature of ALMA replies |
| `ALMA_HISTORY_MAX_MESSAGES` | `60` | History length for ALMA sessions, instead of the generic value |
| `OPENAI_EVALUATION_MODEL` | - | OpenAI model that grades solutions (`gpt-5.4-mini` when unset) |
| `GEMINI_MODEL` / `GEMINI_EVALUATION_MODEL` | - | Gemini models for conversation and evaluation (`gemini-3.1-flash-lite-preview` when unset) |

### Generators and images

| Variable | Example | Description |
| --- | --- | --- |
| `AI_PROVIDER` | - | Provider of the problem, behaviour and transcription generators: `openai` (default) or `gemini` |
| `OPENAI_API_KEY` / `GEMINI_API_KEY` | - | Server key of the provider chosen in `AI_PROVIDER`, used by those three generators. LEIA sessions never use it |
| `OPENAI_MODEL` | - | OpenAI model of the generators (`gpt-5.4-mini` when unset) |
| `OPENAI_TRANSCRIPTION_MODEL` | - | OpenAI model of the transcription generator (`gpt-5` when unset) |
| `GEMINI_PROBLEM_MODEL` / `GEMINI_BEHAVIOUR_MODEL` / `GEMINI_TRANSCRIPTION_MODEL` | - | Gemini model of each generator (`GEMINI_MODEL` when unset) |
| `GEMINI_IMAGE_MODEL` | - | Gemini model that draws avatars and infographics (`gemini-3.1-flash-image` when unset). Images use the Gemini key of the user, not a server key |
| `AVATAR_KBYTES` | `4` | Maximum size of a generated avatar, in kilobytes |

### Tracing

| Variable | Example | Description |
| --- | --- | --- |
| `LANGFUSE_BASE_URL` / `LANGFUSE_PUBLIC_KEY` / `LANGFUSE_SECRET_KEY` | _(empty)_ | Langfuse connection. Tracing is on only when the three are set |
| `LANGFUSE_TRACING_ENVIRONMENT` | `development` | Environment name attached to the traces |
| `LANGFUSE_TRACE_CONTENT` | `summary` | `summary` records metadata only. `redacted` adds short text previews with identifiers and credentials masked. `full` records the unmasked text of the chat turns that Workbench authorises with `traceConversation`, and metadata only for everything else |

:::warning
LEIA sessions do not use API keys from `.env`: without leia-auth running (and the same `INTERN_TOKEN` on both sides) no session can start. Change `RUNNER_KEY` and `INTERN_TOKEN` from their defaults before any non-local deployment.
:::

---

## Local Development

1. Fork and clone the repository:

   ```bash
   git clone <your-fork-url>
   cd leia-runner
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy the environment template and configure your values:

   ```bash
   cp .env.example .env
   ```

   At minimum, set `VITE_AUTH_SERVICE_BACKEND` and `INTERN_TOKEN` to match your leia-auth instance.

4. Make sure Redis is running locally on port `6379`.

5. Start the development server with auto-reload:

   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:5002`.
Interactive Swagger documentation is served at `http://localhost:5002/docs`.

---

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| Dev server | `npm run dev` | Start with nodemon (auto-reload) |
| Production | `npm start` | Start the production server. Runs `npm install --prod` first |
| Tests | `npm test` | Run the regression tests (no network or Redis needed). `npm run test:unit` and `npm run test:regression` do the same |
| Tests (watch) | `npm run test:watch` | Run the tests in watch mode |
| Integration tests | `npm run test:integration` | Run against a real Redis given in `TEST_REDIS_URL` |
| Provider tests | `npm run test:provider` | OpenAI and Gemini integration tests (`OPENAI_API_KEY`, `GEMINI_API_KEY`). They call the real APIs |
| ALMA tests | `npm run test:alma` | ALMA unit and integration tests (`ALMA_API_KEY`) |
| Install | `npm run setup` | Install all dependencies |
| Update deps | `npm run update-deps` | Update all dependencies |

---

## API Reference

All endpoints are prefixed with `/api/v1`. Every request must include:

```text
Authorization: Bearer <RUNNER_KEY>
```

### Sessions

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/leias` | Create a new LEIA session instance |
| `POST` | `/leias/:sessionId/messages` | Send a message to an active session |
| `DELETE` | `/leias/:sessionId/traces` | Remove the Langfuse traces of a session (needs Langfuse configured) |

**`POST /leias` request body:**

```json
{
  "sessionId": "unique-session-id",
  "leia": {
    "spec": {
      "persona": { },
      "behaviour": { },
      "problem": { }
    }
  },
  "runnerConfiguration": {
    "provider": "openai-responses",
    "modelName": "gpt-5.4-mini",
    "apiKeyId": "leia-auth-api-key-id",
    "apiKeyRequesterId": "leia-auth-user-id"
  }
}
```

**`POST /leias/:sessionId/messages` request body:**

```json
{ "message": "Hello, I need help with this problem." }
```

Optional fields:

| Field | Description |
| --- | --- |
| `tools` / `toolResults` | Tools the model may call in this turn, and the results of the calls of the previous answer. Send either `message` or `toolResults` |
| `opening` | Marks an internal request that makes the LEIA speak first, so that it stays out of the participant's history |
| `context` | Hidden context for this turn, up to 4000 characters. Providers that used it answer with `contextApplied: true` |
| `traceConversation` | Allows full-text tracing of this turn when `LANGFUSE_TRACE_CONTENT` is `full`. Workbench sends `true` only when the student accepted the data usage consent or was not asked for it |

### Multi-LEIA sessions

Sessions of activities where several LEIAs take part in the same conversation. Each LEIA gets its own isolated provider session.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/multi-leias` | Create a session with several LEIAs |
| `GET` | `/multi-leias/:sessionId` | Get the state of the session |
| `POST` | `/multi-leias/:sessionId/messages` | Send a message and get the replies generated before the turn returns to the participant |
| `POST` | `/multi-leias/:sessionId/messages/stream` | Same, as a stream of events |

### Models

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/models` | List the provider modules, the models of each API key provider and the current default |

**Available providers:**

| Provider module | API key provider | Description |
| --- | --- | --- |
| `openai-responses` | `openai` | OpenAI Responses API (default). The only provider with tool calling (widgets) |
| `gemini-3.1-flash-lite-preview` | `gemini` | Google Gemini Interactions API |
| `ollama` | `ollama` | Local models served by Ollama |
| `alma` | `alma` | ALMA (alma.us.es), OpenAI-compatible, one base URL per model (`https://alma.us.es/api/models/{slug}/v1`) |

### Evaluation

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/evaluation` | Grade a participant's solution, against the reference solution of the problem or against a rubric |

**Request body:**

```json
{
  "sessionId": "unique-session-id",
  "result": "The participant's final answer...",
  "evaluationMode": "classic"
}
```

| Field | Required | Description |
| --- | --- | --- |
| `sessionId` | Yes | Session whose LEIA is graded |
| `result` | In `classic` mode | Solution handed in by the participant |
| `evaluationMode` | No | `classic` (default) compares with the reference solution. `rubric` grades with a structured rubric |
| `rubric` | No | Rubric definition. When absent in `rubric` mode, the one stored with the session is used |
| `context` | No | Stage outputs that fill the placeholders of the rubric |
| `language` | No | Language of the feedback in `rubric` mode. Defaults to the language of the session, then to `en` |
| `runnerConfiguration` | No | Provider and API key to use when the session is no longer in Redis |

**Response:**

```json
{
  "evaluationMode": "classic",
  "score": 8.5,
  "evaluation": "Detailed evaluation in Markdown..."
}
```

`score` goes from 0 to 10. In `rubric` mode the response also carries `rubricEvaluation`, with the breakdown by rubric section.

### Generators

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/problems/generate` | Generate a new problem definition from a subject and an example problem |
| `POST` | `/behaviours/generate` | Generate a new behaviour from a subject and an example behaviour |
| `POST` | `/transcriptions/generate` | Write a fictional conversation between a person and a LEIA |
| `POST` | `/avatars/personas/generate` | Generate the avatar of a persona |
| `POST` | `/avatars/problems/generate` | Generate the avatar of a problem |
| `POST` | `/avatars/leias/generate` | Generate the avatar of a LEIA |
| `POST` | `/infographics/generate` | Generate the infographic of a LEIA |

`/transcriptions/generate` takes a JSON body with the LEIA (`{ "leia": { ... } }`, which must include the behaviour description) and returns `{ "messages": [{ "text", "timestamp", "isLeia" }] }`. It does not transcribe audio.

### Problem assistant

The chat that helps an instructor write a problem in the Designer. It accepts PDF attachments of up to 10 MB.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/problems/chat/session` | Open a chat |
| `POST` | `/problems/chat/:chatId/files` | Attach a PDF (multipart/form-data, field `file`) |
| `POST` | `/problems/chat/:chatId/messages` | Send a message |

### Supervision

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/supervisor` | Review a window of a session transcript and return flags for the instructor |
| `POST` | `/conversation-dynamics/evaluate` | Check a conversation dynamics condition of a behaviour against a transcript |

### Cache and API keys

| Method | Endpoint | Description |
| --- | --- | --- |
| `DELETE` | `/cache/purge` | Clear cached session data. Accepts `?sessionId=<id>` to target one session |
| `GET` | `/cache/stats` | Get Redis cache statistics |
| `POST` | `/revoke` | Mark an API key as revoked. Called by leia-auth when a key changes or is deleted |

Full request/response schemas are available in the interactive Swagger UI at `http://localhost:5002/docs`.

---

## Contributing

1. Fork the repository and create a branch off `develop`, the integration branch:

   ```bash
   git checkout -b feature/my-feature origin/develop
   ```

2. Copy `.env.example` to `.env` before running anything. The regression tests need neither Redis nor provider keys.

3. Write or update **Vitest tests** for any new or modified behaviour:

   ```bash
   npm test
   ```

4. Use **Conventional Commits** for your commit messages (`feat:`, `fix:`, `docs:`, etc.).

5. Open a Pull Request against `develop` with a clear description of the changes to the session execution logic or API surface.
