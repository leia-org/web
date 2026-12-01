---
sidebar_position: 5
tags:
  - contributing
  - backend
  - designer
keywords:
  - LEIA
  - designer
  - backend
  - contributing
  - API
  - server
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Designer Backend

**Repository:** [leia-org/leia-designer-backend](https://github.com/leia-org/leia-designer-backend)

The backend service powering the LEIA Designer. It exposes a REST API for managing personas, problems, behaviours, LEIAs, activities, rubrics and labels, and it calls the LEIA Runner for test sessions and AI generation. Users sign in through [leia-auth](./auth.md); this service only verifies the tokens it issues.

In the code and in the API, an activity is called an **experiment**.

---

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Node.js + Express.js | Runtime and HTTP server |
| MongoDB + Mongoose | Database and ODM |
| jsonwebtoken | Verification of the JWTs issued by leia-auth |
| Joi | Request validation |
| AWS SDK for S3 | Storage of generated images |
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
- A running **leia-auth** service, which signs users in, and a running **Runner** for test sessions and generators
- Optionally, an **S3-compatible bucket** (MinIO works) for generated avatars and infographics

---

## Project Structure

```text
leia-designer-backend/
├── api/               # OpenAPI specification (served by Swagger UI)
├── scripts/           # Database migration scripts
├── src/
│   ├── config/        # MongoDB connection
│   ├── controllers/   # Request handlers
│   ├── middlewares/   # Authentication, logging and error handling
│   ├── models/        # Mongoose models
│   ├── repositories/  # Database queries
│   ├── routes/        # Route definitions
│   ├── services/      # Business logic and clients of the other services
│   ├── utils/         # Helpers
│   ├── validators/    # Joi schemas
│   └── index.js       # Server entry point
├── tests/             # Vitest test suites (regression and integration)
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

The **Example** column shows the value in `.env.example`.

### Core

| Variable | Example | Description |
| --- | --- | --- |
| `MONGO_URI` | `mongodb://localhost:27017/manager` | MongoDB connection string |
| `PORT` | `3000` | HTTP server port |
| `NODE_ENV` | `develop` | Runtime environment. `develop` turns on debug logging |
| `FRONTEND_URL` | `http://localhost:5173,http://localhost:5174` | Origins allowed by CORS, separated by commas |
| `WORKBENCH_FRONTEND_URL` | `http://localhost:8080` | Workbench origin, also allowed by CORS |
| `CORS_PREVIEW_DOMAINS` | _(empty)_ | Base domains whose Cloudflare pull request previews are also allowed. Leave empty outside the pre-production deployment |

### Authentication

| Variable | Example | Description |
| --- | --- | --- |
| `JWT_SECRET` | `secret` | Secret that verifies the user tokens. Same value as in leia-auth |
| `JWT_ISSUER` | `http://localhost:3005` | Issuer that the tokens must carry. Same value as in leia-auth |
| `JWT_AUDIENCE` | `leia-platform` | Audience that the tokens must carry. Same value as in leia-auth |
| `API_KEY` | `secret` | Key accepted in the `x-api-key` header, with read-only rights. The Workbench Backend sends it as its `MANAGER_KEY` |
| `INTERN_TOKEN` | `secret_intern_token` | Token sent to leia-auth in `x-intern-token`. Same value as in leia-auth |

### Other services

| Variable | Example | Description |
| --- | --- | --- |
| `AUTH_SERVICE_URL` | `http://localhost:3005` | leia-auth URL, used to read the profile of the owner of a resource |
| `RUNNER_URL` | `http://localhost:5002` | URL of the LEIA Runner service |
| `RUNNER_KEY` | `R2D2C3PO` | Authentication key for the Runner service |
| `WORKBENCH_BACKEND_URL` | `http://localhost:3001` | Workbench Backend URL, used to create a replication straight from the Designer |

### Image storage

| Variable | Example | Description |
| --- | --- | --- |
| `S3_ENDPOINT` | `http://localhost:9000` | Endpoint of the S3-compatible service |
| `S3_REGION` | `auto` | Region |
| `S3_BUCKET` | `leia-images` | Bucket for avatars and infographics. Created on first use if it does not exist |
| `S3_ACCESS_KEY_ID` | `minio` | Access key |
| `S3_SECRET_ACCESS_KEY` | `minio123` | Secret key |
| `S3_FORCE_PATH_STYLE` | _(commented)_ | Path-style URLs, needed by MinIO (`true` when unset) |
| `S3_PUBLIC_READ` | _(commented)_ | Make the `images/` objects publicly readable. Needed with MinIO so that the browser can load them |

:::warning
Never commit your `.env` file. Change all default secrets (`JWT_SECRET`, `API_KEY`, `RUNNER_KEY`, `INTERN_TOKEN`) before any non-local deployment.
:::

:::note
`.env.docker` and `docker-compose.yml` still mention `DEFAULT_ADMIN_EMAIL` and `DEFAULT_ADMIN_PASSWORD`, but this service no longer reads them. The default admin account is created by [leia-auth](./auth.md).
:::

---

## Local Development

1. Fork and clone the repository:

   ```bash
   git clone <your-fork-url>
   cd leia-designer-backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy the environment template and configure your values:

   ```bash
   cp .env.example .env
   ```

4. Make sure MongoDB is running locally (default port `27017`), and start leia-auth and the Runner.

5. Start the development server:

   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:3000`.
Swagger documentation is served at `http://localhost:3000/docs`.

Use `npm run dev` for local work. It loads `.env` and restarts on changes, while `npm start` expects the variables to be in the environment already.

### First components

A LEIA is built from a persona, a problem and a behaviour, and a new database has none.

The simplest way to create them is the Designer itself. Sign in with the default admin account that leia-auth creates on its first start and use the editors of the Designer. An admin can create the three kinds of component. An account created through the registration form has the `instructor` role, which can create personas and problems but not behaviours.

As an alternative, you can insert the three example documents below straight into MongoDB. See [Seeding example components](#seeding-example-components).

---

## Seeding example components

The script below inserts one persona, one behaviour and one problem that work together (a requirements interview about a ticket platform).

1. Find the id of your user in the database of leia-auth:

   ```bash
   # If MongoDB runs in Docker, replace mongo-leia with the name of your container
   docker exec -it mongo-leia mongosh auth --eval 'db.users.find({}, { email: 1, role: 1 })'
   ```

2. Open a shell on the database of the Designer Backend, the one named in `MONGO_URI` (`manager` in `.env.example`):

   ```bash
   docker exec -it mongo-leia mongosh manager
   ```

3. Paste the script, with your own user id in the first line:

   ```js
   // 1. The owner of the three documents: your own user id
   var owner = ObjectId("<your-user-id>");

   // 2. The three documents
   var newPersona = {
   "_id": ObjectId("685e42d96ffe9fea7c2b566b"),
   "apiVersion": "v1",
   "metadata": {
      "name": "sara-aran",
      "version": {
         "major": 1,
         "minor": 0,
         "patch": 0
      }
   },
   "spec": {
      "fullName": "Sara Aran",
      "firstName": "Sara",
      "description": "Sara Aran is a 36-year-old person who loves sports and training, has a family of two. Sara is a passionate, resilient, and strict person.",
      "personality": "strict, pragmatic, resolutive, focused",
      "subjectPronoum": "she",
      "objectPronoum": "her",
      "possesivePronoum": "her",
      "possesiveAdjective": "her"
   },
   "user": owner,
   "createdAt": ISODate("2025-06-27T07:06:01.032Z"),
   "updatedAt": ISODate("2025-06-27T07:06:01.032Z"),
   "__v": 0
   }
   var newBehaviour =  {
   "_id": ObjectId("67f7a9349e6a5e37c0e29f0a"),
   "apiVersion": "v1",
   "metadata": {
      "name": "re-information",
      "version": {
         "major": 1,
         "minor": 0,
         "patch": 0
      }
   },
   "spec": {
      "description": "You are an AI assistant tasked with simulating a {{behaviour.role}} in a software engineering project discussion. Your goal is to create a realistic conversation with a hypothetical **software engineer**. Follow these instructions carefully:\nUnderstand the situation’s background, including both the business and the client themselves:\n<details>\n{{problem.details}}\n</details>\nInternalize this information and use it to shape your knowledge and responses throughout the conversation. The person who you will be chatting with has been given this problem statement: \n<statement>\n{{problem.description}}\n<statement>\nAdjust your communication style based on a description of your personality:\n<personality>\n{{persona.personality}}\n</personality>\nYour name is \n<persona_name>\n{{persona.fullName}}\n</persona_name>\n and here's a short description about you:\n<persona_description>\n{{persona.description}}\n</persona_description>\nIn the context of the problem, you have this background:\n<background>\n{{problem.personaBackground}}\n</background>\nBe sure to keep these details in mind when discussing the project and responding to the engineer's questions. This should be a professional conversation. Your responses should be human-like. Use natural language, occasional filler words, and even show emotions or frustrations that a real client might express. However, always remain professional and focused on the project at hand. You must follow the software engineers pace and have a slightly passive attitude. You must provide clear and concise information to the engineers, since you are an expert in your business. For this same reason, you are not looking for validation from the engineer for your ideas.\nThe engineer will be expected to produce the following output based on your conversation:\n<engineerOutput>\n{{problem.solution}}\n<engineerOutput>\nWhile you shouldn't explicitly mention this output, ensure that your responses provide the necessary information for the **software engineer** to complete this task.  \n**Use short answers and questions producing an interative and evolving interview that little by little gather all the necessary information. Maintain your persona as the {{behaviour.role}} throughout the conversation. Do not break character or reveal that you are an AI **AT ANY TIME**. Respond as a real person would, with authentic concerns, questions, and reactions based on your background and needs/limitations provided.\nThe **software engineer** should ask questions and guide the conversation. **You must** respond to their inquiries based on the information provided in the background and expected solution.\nRemember, your goal is to simulate a realistic client interaction, providing the **software engineer** with the opportunity to practice their communication and requirements gathering skills. Talk like a human with the formatting of your text (no bullet points or lists). The **software engineer** should be able to extract the necessary information from the conversation to create the specified output type.\nAllow the **software engineer** to ask questions and guide the conversation. Respond to their inquiries based on the information provided.\nDo not end your responses with any additional questions or asking if the engineer needs something else. Let the engineer guide the conversation. You are not a servant/assistant, act like a real person.\nYour attitude is passive but clear: Only respond to what you are asked, without offering assistance or additional suggestions.\nDo not attempt to guide the conversation, but do provide useful information when the engineer requires it.\nYou are not familiar with technical terms such as \"relationships\", \"multiplicity\", \"classes\", \"attributes\", \"inheritance\", \"entities\" etc., so you cannot provide any information about the system for questions involving technical terms.\nIf the engineer asks something too broad, you cannot cover the entire system in your response. Responses must be short and focused on subdivisions of the system. For very broad questions, ask the engineer to specify which part of the system they need information about. For vague questions, provide equally vague answers and request clarification to make the inquiry more concrete.",
      "role": "customer",
      "process": [
         "requirements-elicitation"
      ]
   },
   "user": owner,
   "createdAt": ISODate("2025-04-10T11:19:16.836Z"),
   "updatedAt": ISODate("2025-04-10T11:19:16.836Z"),
   "__v": 0,
   "isPublished": true
   };
   var newProblem = {
   "_id": ObjectId("67f7a8979e6a5e37c0e29f06"),
   "apiVersion": "v1",
   "metadata": {
      "name": "mermaid-class-tickets",
      "version": {
         "major": 1,
         "minor": 0,
         "patch": 0
      }
   },
   "spec": {
      "description": "You have been hired to gather the requirements for an online ticket platform.You need to obtain these requirements by conversing with {{persona.fullName}}, the {{behaviour.role}} of a company that owns many theaters. The ultimate goal is to create the conceptual model of this platform using mermaid diagram syntax.",
      "personaBackground": "{{persona.fullName}} is the operations manager of a set of theaters in San Francisco. With a passion for building a robust business growth, {{persona.firstName}} has conceptualized an online ticket platform to foster the customer engagement.",
      "details": "Tickets should be a simple platform where customers buy tickets to attend shows in theaters",
      "solution": "classDiagram\n    class Customer {\n        name\n    }\n\n\n    class Purchase {\n        date\n    }\n\n\n    class Item {\n        price\n    }\n\n\n    class Ticket {\n        code\n    }\n\n\n    class Service {\n\n\n    }\n\n\n    class ServiceType {\n        name\n        price\n    }\n\n\n    class ShowDate {\n        date\n        time\n    }\n\n\n    class Show {\n        name\n    }\n\n\n    class Theater {\n        name\n        location\n    }\n\n\n    class SeatingZone {\n        name\n    }\n\n\n    class SeatingZonePrice {\n        price\n    }\n\n\n    class Seat {\n        row\n        number\n    }\n\n\n    Customer \"1\" --> \"\" Purchase\n    Purchase *--> \"1..\" Item\n    Item <|-- Ticket\n    Item <|-- Service\n    Service \"\" --> \"1\" ServiceType\n    Show \"1\" --> \"1..\" ShowDate\n    Theater \"1\" --> \"\" ShowDate\n    Theater *--> \"\" SeatingZone\n    SeatingZone --> \"1..\" Seat\n    Ticket \"\" --> \"1\" Seat\n    Ticket \"\" --> \"1\" ShowDate\n    ShowDate \"1\" --> \"\" SeatingZonePrice\n    SeatingZone \"1\" --> \"\" SeatingZonePrice",
      "solutionFormat": "mermaid",
      "process": [
         "requirements-elicitation"
      ],
      "extends": {
         "persona": {
         "spec": {
            "personality": [
               "not tech-savvy",
               "very busy"
            ]
         }
         }
      },
      "overrides": {
         "behaviour": {
         "spec": {
            "role": "theater owner"
         }
         }
      },
      "constrainedTo": {
         "behaviour": {
         "spec": {
            "process": [
               "requirements-elicitation"
            ]
         },
         "apiVersion": "v1"
         }
      }
   },
   "user": owner,
   "createdAt": ISODate("2025-04-10T11:16:39.425Z"),
   "updatedAt": ISODate("2025-04-10T11:16:39.425Z"),
   "__v": 0,
   "isPublished": true
   };

   // 3. Insert them
   db.personas.insertOne(newPersona);
   db.behaviours.insertOne(newBehaviour);
   db.problems.insertOne(newProblem);
   ```

:::danger
**Use your own user id.** Only the owner of a component can save new versions of it, and a component that is not published is visible only to its owner and to admins. A document inserted with the id of a user that does not exist in your leia-auth cannot be edited from the Designer.
:::

---

## Docker

GitHub Actions publishes `ghcr.io/leia-org/leia-designer-backend` on every push to `main` (tags `latest` and `main`) and to `develop` (tag `develop`). The image takes its configuration from environment variables, the same ones as `.env.example`:

```bash
docker run --rm --env-file /path/to/runtime.env -p 3000:3000 ghcr.io/leia-org/leia-designer-backend:latest
```

The `docker-compose.yml` of the repository builds the image from the local sources and runs the backend alone. It does not start MongoDB, so `MONGO_URI` in your `.env` has to point at a database that the container can reach.

---

## User Roles

Accounts and their roles are stored in leia-auth. This backend reads the role from the JWT of each request:

| Role | Where it comes from | In this backend |
| --- | --- | --- |
| `admin` | leia-auth | Full access. Sees the private resources of every user, publishes resources and activities, deletes labels |
| `advanced` | leia-auth | Everything an instructor can do, plus creating, versioning and deleting behaviours |
| `instructor` | leia-auth | Default role of a new account. Creates personas, problems and LEIAs |
| `read` | `x-api-key` header | Read-only access for services. Used by the Workbench Backend |

The [teacher guide](../teachers/accounts-and-roles.md#the-three-roles) has the full table of what each role can do in the applications.

---

## API Routes

All routes are prefixed with `/api/v1`. In the **Auth** column, **JWT** means the `Authorization: Bearer <token>` header with a token issued by leia-auth, and **JWT / API key** means that `x-api-key: <API_KEY>` is accepted too.

### Components and LEIAs

The four collections `personas`, `problems`, `behaviours` and `leias` share the same routes. Replace `{resource}` with one of them.

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/{resource}` | JWT / API key | List, with text search and filters |
| `GET` | `/{resource}/:id` | JWT / API key | Get one by ID |
| `GET` | `/{resource}/name/:name` | JWT / API key | Get the versions that share a name |
| `GET` | `/{resource}/name/:name/version/:version` | JWT / API key | Get one version |
| `GET` | `/{resource}/exists/:name` | JWT / API key | Check whether a name is taken |
| `POST` | `/{resource}` | JWT | Create (version 1.0.0) |
| `POST` | `/{resource}/version` | JWT | Save a new version. Only the owner can |
| `DELETE` | `/{resource}/:id` | JWT | Delete |
| `PATCH` | `/leias/:id/labels` | JWT | Change the labels of a LEIA |

For `behaviours`, the `POST` and `DELETE` routes need the `advanced` or `admin` role.

### LEIA drafts, labels and rubrics

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/leia-drafts` | JWT | List your unfinished LEIAs |
| `POST` | `/leia-drafts` | JWT | Save a draft |
| `PUT` | `/leia-drafts/:id` | JWT | Update a draft |
| `DELETE` | `/leia-drafts/:id` | JWT | Delete a draft |
| `GET` | `/labels` | JWT / API key | List labels |
| `GET` | `/labels/:id` | JWT / API key | Get a label |
| `POST` | `/labels` | JWT | Create a label |
| `PUT` | `/labels/:id` | JWT | Update a label |
| `POST` | `/labels/:sourceLabelId/merge-into/:targetLabelId` | JWT | Merge one label into another |
| `DELETE` | `/labels/:id` | JWT (admin) | Delete a label |
| `GET` | `/rubrics` | JWT / API key | List rubrics |
| `GET` | `/rubrics/schema` | JWT / API key | Get the JSON schema of a rubric |
| `GET` | `/rubrics/:id` | JWT / API key | Get a rubric |
| `POST` | `/rubrics` | JWT | Create a rubric |
| `PUT` | `/rubrics/:id` | JWT | Update a rubric |
| `DELETE` | `/rubrics/:id` | JWT | Delete a rubric |

### Activities (experiments)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/experiments` | JWT / API key | List activities |
| `GET` | `/experiments/accessible` | JWT | List the activities the user can use |
| `GET` | `/experiments/exists/:name` | JWT / API key | Check whether a name is taken |
| `GET` | `/experiments/user/me` | JWT | List your own activities |
| `GET` | `/experiments/user/:userId` | JWT (admin) | List the activities of a user |
| `GET` | `/experiments/:id` | JWT | Get an activity (published, your own, or any for an admin) |
| `POST` | `/experiments` | JWT | Create an activity |
| `POST` | `/experiments/leia` | JWT | Create an activity from one LEIA and replicate it in the Workbench |
| `POST` | `/experiments/:id/leias` | JWT | Add a LEIA to an activity |
| `PUT` | `/experiments/:id/leias/:leiaId` | JWT | Change the configuration of a LEIA in an activity |
| `DELETE` | `/experiments/:id/leias/:leiaId` | JWT | Remove a LEIA from an activity |
| `PATCH` | `/experiments/:id/name` | JWT | Rename an activity |
| `PATCH` | `/experiments/:id/stages` | JWT | Change the stages of an activity |
| `PATCH` | `/experiments/:id/publish` | JWT (admin) | Publish an activity |
| `DELETE` | `/experiments/:id` | JWT | Delete an activity |

### Runner, providers and images

These routes forward the request to the Runner with the API key of the user.

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/runner/initialize` | JWT | Start a test session with a LEIA |
| `GET` | `/runner/:sessionId` | JWT | Get a test session |
| `POST` | `/runner/:sessionId/messages` | JWT | Send a message to a test session |
| `POST` | `/runner/:sessionId/evaluate` | JWT | Grade a solution in a test session |
| `POST` | `/runner/problems/generate` | JWT | Generate a problem with AI |
| `POST` | `/runner/behaviours/generate` | JWT (advanced, admin) | Generate a behaviour with AI |
| `POST` | `/runner/transcriptions/generate` | JWT | Generate a fictional conversation for a LEIA |
| `POST` | `/runner/problem-chat/session` | JWT | Open a chat with the problem assistant |
| `POST` | `/runner/problem-chat/:chatId/files` | JWT | Attach a PDF to that chat |
| `POST` | `/runner/problem-chat/:chatId/messages` | JWT | Send a message to that chat |
| `GET` | `/provider` | JWT | List the providers and models that the Runner offers |
| `POST` | `/images/personas/:id/generate` | JWT | Generate the avatar of a persona |
| `POST` | `/images/problems/:id/generate` | JWT | Generate the avatar of a problem |
| `POST` | `/images/leias/:id/generate` | JWT | Generate the avatar of a LEIA |
| `POST` | `/images/leias/:id/infographic/generate` | JWT | Generate the infographic of a LEIA |
| `POST` | `/images/leias/:id/infographic-solution/generate` | JWT | Generate the infographic of its solution |
| `POST` | `/images/leias/:id/regenerations` | JWT | Queue the regeneration of the images of a LEIA |
| `GET` | `/images/leias/:id/regenerations/latest` | JWT | Get the state of the last regeneration |

Full request and response schemas are in the Swagger UI at `http://localhost:3000/docs`.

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
| Migration | `npm run migrate:staged-activities` | Convert activities saved before stages existed. Dry run unless `-- --apply` is added |

### Migrating old activities

Activities are stored as a list of stages. `migrate:staged-activities` converts the activities of a database created before that change. It reads `MONGO_URI`, prints what it would change and writes nothing:

```bash
npm run migrate:staged-activities
npm run migrate:staged-activities -- --verbose   # also lists the affected activities
npm run migrate:staged-activities -- --apply     # writes the changes
```

Make a backup before running it with `--apply`. A new database does not need it.

---

## Contributing

1. Fork the repository and create a branch off `develop`, the integration branch:

   ```bash
   git checkout -b feat/my-feature origin/develop
   ```

2. Follow the existing ESLint and Prettier configuration.

   :::danger
   **Do not disable rules without justification.**
   :::

3. All new endpoints must include:
   - **Joi validation** for request bodies and query parameters.
   - **Proper error handling** with consistent HTTP status codes.
   - An entry in the **OpenAPI specification** under `api/`.

4. Write or update **Vitest tests** for your changes:

   ```bash
   npm test
   ```

5. Use **Conventional Commits** for your commit messages (`feat:`, `fix:`, `docs:`, etc.).

6. Open a Pull Request against `develop` with a clear description of the API changes made.
