# Credits, licences and third-party material

## Images used in the deployed prototype

The two photographs on the public home page are public domain stock images, used as illustrative material only and labelled on the page as "Illustrative stock photos (public domain). Not Sonbol farms." The deployed page carries this credit line:

> Photo credits: USDA / NRCS · Drip tubes-GAP (Wikimedia Commons, public domain)

| File | Subject | Source | Licence |
|---|---|---|---|
| `public/img/soil-check.jpg` | Soil inspection by hand | USDA / NRCS (public domain) | Public domain |
| `public/img/field-drip.jpg` | Drip irrigation tubes | "Drip tubes-GAP", Wikimedia Commons | Public domain |

## Brand assets

`public/logo.png` and `public/mark.png` are the team's own SONBOL marks. The Ministry of Communications and Information Technology logo and the Digital Egypt Pioneers Initiative logo are used on the graduation project presentation and belong to their respective owners; they are used for identification of the programme only.

## Software

Next.js, React, TypeScript and the npm dependencies listed in `package-lock.json`, each under its own licence. Postgres is used through PGlite locally and Neon in production.

## Fonts

The presentation uses Inter and Space Grotesk (SIL Open Font License, Google Fonts).

## Note on the `ALLOW_SELF_APPROVAL` environment flag

`.env.example` and `DEPLOY.md` expose `ALLOW_SELF_APPROVAL`. It is a **demonstration-only switch**, default `false`, that exists so the team can show the blocked self-approval screen during a live demo without editing code. It must never be enabled for the pilot: the project's central control is that the engineer who prepared a recommendation cannot approve it (gate G3, REQ-005). When the flag is `true`, that control is disabled. This is recorded here so that no reader mistakes the flag for an approved operating mode.
