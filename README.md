# Ki.CL-kinetic-light

The Kinetic Light experiment on [ki-cl.com](https://ki-cl.com): open a MIDI or MusicXML file, or a photo or PDF of sheet music, and it plays on a piano while its score lies on a dark floor and a ball of light lands on every note.

It is a GraphQL service behind Ki.CL's api, a federated remote that Ki.CL places on the site, and a sheet reader in `Omr/` that only this service calls. It never knows where it is placed: the service answers at its own root, and the client reaches its files relative to its own code. When an account is deleted, an event from Ki.CL-identity removes that account's songs. How the experiment works is in `Client/src/README.md`, and how the sheet reader reads a file in `Omr/README.md`.

## Running it

```bash
make start         # first run: copies .env.template to .env and stops; fill in every value, then run it again
make run.server    # the service on KINETIC_LIGHT_SERVER_PORT
make omr.install   # once: the sheet reader's Python 3.12 venv
make omr.run       # the sheet reader on 3400
```

`make start` runs the page on `PORT` once `.env` is filled in. `.env.template` lists every name, and `CLAUDE.md` says what each one is. The service needs a MongoDB database, the bucket with the samples and the model keys in `.env`. Without the sheet reader running, a photo or PDF still plays its chords.

## Release

A merge into `develop` runs `cloudbuild.yaml` on the `ki-cl-kinetic-light-develop` trigger, which deploys `ki-cl-kinetic-light-dev`. The Release workflow fast-forwards `main` to `develop`, and `ki-cl-kinetic-light-main` deploys `ki-cl-kinetic-light`. Each build sends its English (`Words`), then deploys. The sheet reader builds from `Omr/cloudbuild.yaml` on its own triggers, `ki-cl-omr-develop` and `ki-cl-omr-main`, only when a file under `Omr/` changes.

The `Words` step runs `scripts/words.mjs`, which sends `Client/src/locales` to Ki.CL-i18n before the deploy. Dev's Ki.CL-i18n translates what's new at once, and production's copies dev's translations, so a change reaches dev first. A failed send doesn't stop the deploy, and the nightly run fills in what's missing. Locally, `make words` sends the same files to `KICL_I18N_URL` in `.env`, and `make words.prune` removes keys a release after the code stops reading them.

## License

MIT. The sheet reader runs [homr](https://github.com/liebharc/homr), which is AGPL-3.0, unmodified and as its own program; see `Omr/README.md`.
