# CLAUDE.md

Ki.CL-kinetic-light is the Kinetic Light experiment, moved out of the host and core: a GraphQL subgraph behind [Ki.CL-api](https://github.com/kenilam/Ki.CL-api), the `kinetic-light` remote that Ki.CL places on the site, and the sheet reader in `Omr/`, a second service only this unit calls. Nothing here knows where it sits: the service answers at its own root (`/api`, `/files`, `/client`, `/internal/runs`, `/internal/accounts/deleted`), and Ki.CL strips its own prefix before forwarding. The rules in `Ki.CL/CLAUDE.md` apply here too. The plan is step 8 in `federation-plan.md` at the root of the workspace, with this unit's decisions in `.rederive/map.md` (D431 to D433); how the experiment itself works is in `Client/src/README.md`.

## Commands

```bash
make start            # first run: copies .env.template to .env and stops for you to fill it in; then installs and runs the page
make run              # the page on PORT, with this service (`yarn serve`) and the remote's watch build (`yarn build:watch`)
make run.server       # the service on KINETIC_LIGHT_SERVER_PORT
make omr.install      # the sheet reader's Python 3.12 venv in Omr/.venv, with homr's models
make omr.run          # the sheet reader on 3400
make test             # the client's tests, node:test through tsx
make words            # this repo's English to Ki.CL-i18n at KICL_I18N_URL; words.prune a release later
make migrate          # brings every song in MONGODB_DATABASE to the current shape
make examples IDS="<id> <id>"   # makes those songs examples every visitor can play
make typecheck        # both workspaces
make lint
yarn workspace client run codegen   # the client's typed documents, from the service's schema
```

## Environment

Every value that changes between machines or deployments comes from `.env`, and `.env.template` lists the names, each to be filled in or, where it's optional below, left empty. The dev server and the build (`Client/vite.config.ts`), the service and its script (`Server/environment.ts`) and `scripts/words.mjs` each read what they need, and stop at startup with `<NAME> is not set in .env` when one is missing. A build needs only `KICL_HOST_URL`. On Cloud Run the service's values are set on the service.

- `PORT` is the page's port. `KINETIC_LIGHT_SERVER_PORT` is this service's, since the page holds `PORT` locally. Cloud Run sets only `PORT`, and the service takes it there.
- `KICL_IDENTITY_URL` is Ki.CL-identity's root, dev's by default, which the page's api composes and asks for sessions.
- `KICL_CLIENT_KEY` is the key every service checks first, this one and the sheet reader included, and the one the service sends to the sheet reader, to its Cloud Tasks and, locally, to notifications. The deploy's `Words` step reads it from the secret named in the `_CLIENT_KEY_SECRET` substitution. The page's proxy and its own api send it as `x-client-key` on everything they forward or call, so a browser never sees it. It is the key of the environment the URLs point at.
- `KICL_HOST_URL` is the host the build reads the types of the api, the design system, i18n and the bell through, at `/api/client/@mf-types.zip`, `/design/client/@mf-types.zip`, `/i18n/client/@mf-types.zip` and `/notification/client/@mf-types.zip`, since the host adds the client key and the build never holds it. Locally it's dev's, `https://dev.ki-cl.com`; the deploy passes the `_HOST_URL` substitution as a build argument, dev's or production's. The image stops when the build made no `@mf-types.zip` of its own, because the federation plugin only logs a failed type build.
- `KICL_API_URL`, `KICL_DESIGN_URL`, `KICL_I18N_URL` and `KICL_NOTIFICATION_URL` are the roots of the units the page places at `/api/client`, `/design`, `/i18n` and `/notification`, the last for the bell, whose service the page's api composes too. `KICL_CORE_URL` is core, for `/assets`. `KICL_KINETIC_LIGHT_URL` is this repo's own service, for `/kinetic-light` and `/files`. `make words` sends this repo's English to `KICL_I18N_URL`.
- `KINETIC_LIGHT_OMR_URL` is the sheet reader's root: `make omr.run` locally, its own Cloud Run service when deployed.
- `MONGODB_ATLAS_URI` and `MONGODB_DATABASE` hold the `kinetic_light_readings` collection; locally it's the same database as core. `GOOGLE_STORAGE_BUCKET_ID` is the bucket with the samples under `kinetic-light/` and a sheet under `private/kinetic-light/` while it's read. Locally the service reads it with your own gcloud credentials (`gcloud auth application-default login`).
- Optional: `PUSH_SERVICE_ACCOUNT` is the account Pub/Sub signs its pushes as; empty, as locally, a push needs the client key like any other request. `NOTIFICATIONS_TOPIC` is the topic each step is told on; without it a step is posted to `NOTIFICATIONS_URL`, a local notifications service, and without either it isn't told. `RUNS_QUEUE` and `RUNS_URL` are the Cloud Tasks queue that runs a read after its request answers, and the service's own URL it calls, with the client key as a header; left empty, as locally, the read runs in this process. `GRAPHQL_INTROSPECTION=true` opens the schema.
- Optional: the model keys, `GEMINI_API_KEY`, `OPENAI_API_KEY` and `GROQ_API_KEY` with `GROQ_TEXT_MODEL`. A provider without its key is skipped. The model lists (`GEMINI_TEXT_MODEL`, `GEMINI_TEXT_MODELS`, `GEMINI_VISION_MODELS`, `OPENAI_VISION_MODEL`) keep the defaults in code when they're empty.

## Server

- `Server/kinetic-light/schema.graphql`: every root field starts with `kineticLight`, so none clashes with another service's in the api's graph. `Server/federation.ts` adds Apollo Federation's `_service` field: `{ _service { sdl } }` on `/api` answers this schema, behind the client key, and an api composes Kinetic Light from it. The api checks the session, so the service reads the visitor from the access token cookie without verifying it (`Server/visitor.ts`). The service checks one thing first: every request and WebSocket upgrade must carry `x-client-key` matching `KICL_CLIENT_KEY` (`Server/client-key.ts`). Cloud Run lets anyone reach it, so the key is what keeps it closed.
- A song is a record in `kinetic_light_readings`: a sheet the service read (`source` SHEET) or a MIDI or MusicXML file the browser read and sent with `kineticLightSave` (FILE). A TTL index removes each one at its `expiresAt`, 30 days after it was made, or 99 years for an example. Examples have no owner, count against no one's quota, and `kineticLightExamples` lists them for every visitor.
- `kineticLightRead` takes the file as base64 (up to 8 MB, which is why `/api` accepts 12 MB bodies), stores the record as READING and answers at once. The read is a background run (`run.ts`, `task.ts`): a Cloud Tasks request to `POST /internal/runs/kinetic-light` (`Server/tasks`), on this service's own queue with one attempt, since Cloud Run only gives a CPU while a request is open. A task carries at most 1 MB, so the sheet is kept under `private/kinetic-light/` in the bucket while it's read and deleted when the read ends; `/files` never serves that prefix. Without `RUNS_QUEUE`, as locally, the read runs in this process and the sheet stays in memory.
- The notes come from the sheet reader (`omr.ts`, at `KINETIC_LIGHT_OMR_URL`), which also says how many bars each line has. The chords, title and tempo come from the vision chain (`read.ts`), told each line's bar count, and the repeats and octave lines from a second question to the same chain (`marks.ts`). Either reader can fail on its own: the song is then READY without `musicxml`, or without chords, title and tempo. Both failing is FAILED `UNAVAILABLE`, and nothing found is FAILED `NO_MUSIC`.
- `kineticLightArrange` asks the text chain to arrange a song, once (`arrange.ts`), from the outline the browser sends. Only the owner can ask, and a song that already has an arrangement comes back as it is.
- Sheet quotas (`quota.ts`) are counted from the SHEET records: one read at a time per caller, a pause between reads, reads per caller and overall per rolling day, and different people per hour. One at a time is also a unique index on `ownerGUID` over READING records. `recover.ts` fails a READING record after 10 minutes, since a restart ends a read halfway.
- The service runs one instance, so `kineticLightReadingUpdated` publishes in-process (`Server/kinetic-light/pubsub.ts`). Every subscription starts with the caller's readings as they are now, which makes up for an update missed during a deploy or while a phone's socket was down.
- The samples the player loads are in the bucket under `kinetic-light/<folder>/` and served by `GET /files/<folder>/<name>` (`Server/storage`), with ranges. The client turns a folder into an address relative to its own code (`Client/src/files.ts`).
- When an account is deleted, Ki.CL-identity publishes `{ userGUID, email, at }` with the attribute `event: account-deleted` to the `accounts` topic (`accounts-dev` for dev), which pushes it to `POST /internal/accounts/deleted` (`Server/accounts.ts`). Pub/Sub can't send the client key, so that route also takes a push token signed as `PUSH_SERVICE_ACCOUNT` for the service's own address (`Server/push.ts`). That account's songs are deleted, so a repeated event finds nothing. Locally, identity posts the same JSON there without the Pub/Sub envelope. An event that can't be read is acknowledged and logged, so Pub/Sub doesn't retry it forever.
- No sentence a person reads is written here. A refusal is a GraphQL error with `code` and `reason` (`busy`, `too_soon`, `limit`, `empty`, `too_large` with `size`, `type`, `song`, `arrange`), a failed song says why as `NO_MUSIC` or `UNAVAILABLE`, and the remote shows the words.
- Each step is told to Ki.CL-notifications through the `NOTIFICATIONS_TOPIC` Pub/Sub topic (`Server/notify.ts`), with its words as `notification_*` keys in this experiment's `kinetic-light` namespace and a link relative to this unit's root, `/<id>`, which Ki.CL resolves.
- The image bundles the server with esbuild (`yarn build:server`, into `Server/dist/index.js`) and starts it with `node` alone. Every server script runs from the repo root, and the server opens its files by paths from there (`Server/kinetic-light/schema.graphql`, `Client/dist`, `.env`), because inside the bundle every module's `import.meta.url` is the bundle's own.

## Omr

`Omr/` is the sheet reader, a separate Python service around homr (AGPL-3.0, so it stays its own program with its own image). `Omr/README.md` says how it reads a file. It deploys from `Omr/cloudbuild.yaml` on its own triggers, `ki-cl-omr-develop` and `ki-cl-omr-main`, which run only when a file under `Omr/` changes; this repo's other triggers leave that folder out, and so does the service's image (`.dockerignore`). It has no minimum instances, so it costs only while a sheet is read. Only this unit's service calls it, with the client key, and Cloud Run lets anyone reach it, so the key is what keeps it closed.

## Client

- `Client/src/client`, exposed as `./client`: `KineticLight`, with routes relative to wherever the host places it: the index is the home page and `:id` is a song. The back link is what the nearest parent route's `handle.back` returns, the way React Router builds breadcrumbs.
- `Client/src/preview`, exposed as `./preview`: `Preview`, the backdrop with no sound, for wherever the host shows one. Ki.CL loads both by these names.
- `Client/src/context` is what both share: the readers, the stage and the song lists, in `KineticLightProvider`. Its path slice works out where the unit is placed from the route, and every link between its pages builds on it.
- `Client/src/three` is a copy of the host's canvas. three, fiber and postprocessing are bundled here, since the host shares none of them.
- Its documents are in `Client/src/operations.graphql`, typed by codegen from the service's own schema, so a change here never needs a Ki.CL-api release. Queries run through the consumer's Apollo client.
- Words: `Client/src/locales/en-US/kinetic-light.json`, sent to Ki.CL-i18n by the `Words` step before each deploy, and by `make words` locally. Every part names the namespace, `useTranslation('kinetic-light')`, because inside Ki.CL the default namespace is the host's. `experiment`, `description` and `summary` are read by Ki.CL for its cards, link previews and the page it writes for a reader that can't run the script, so those three are part of this unit's public contract, like its exposed modules.

## The page

`Client` is a Vite app: `index.html` loads `src/index.tsx`, and `src` holds the page (`app.tsx`, `header/`, `session/`, `i18n.ts`) beside the remote's own parts, which are all the federation config exposes. The page imports the remote's own source, so it updates as it's edited.

`vite.config.ts` places the other units the way Ki.CL does, with Vite's own proxy: `/api/client`, `/design`, `/i18n` and `/notification` go to `KICL_API_URL`, `KICL_DESIGN_URL`, `KICL_I18N_URL` and `KICL_NOTIFICATION_URL`, `/kinetic-light` and `/files` to this repo's service at `KICL_KINETIC_LIGHT_URL`, and `/assets` to core at `KICL_CORE_URL`. Every proxy sends `KICL_CLIENT_KEY`, so a browser never sees it.

`/api` is the page's own api, `api.ts`, a Vite plugin beside the config. It composes this service, identity, i18n and notifications from their `KICL_<NAME>_URL`, dev's or this machine's, through Apollo Federation's `{ _service { sdl } }`.

`/api/session` verifies the access token and asks identity for what the browser's session lacks: its `aud`, a renewal, or a new anonymous session, with no Turnstile check here. Identity writes the cookies, and the page's api passes on `Set-Cookie` from identity alone. Beyond that token, the page's api runs none of Ki.CL-api's checks, since nothing outside this machine reaches it.

The page's route is guarded by `checkSession` (`src/session`), which asks `/api/session` before the page shows. When the browser still has no session, the page shows a 401 with a Try again button. `Session` around the page repairs the session when the page's api refuses it, and tells the visitor in the bell when their signed-in session ended.
