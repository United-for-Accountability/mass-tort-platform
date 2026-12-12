# mass-tort-platform
A public-facing platform for the United for Accountability mass tort movement. This site includes the Declaration of Harm, legal evidence, public submissions, AI assistant, and tools for systemic justice.

## Development

This repository uses Node.js 26 (LTS) (see `.nvmrc`) and `npm` as the package manager.

```bash
npm ci
npm run dev
```

## Quality and Security Checks

Run these checks before opening a PR:

```bash
npm test
npm run build
npm audit
```

If a restricted environment prevents Turbopack from starting local workers, run
`npm run build -- --webpack` to verify the production build with webpack.

## Dependency maintenance

Commit `package-lock.json` with dependency changes and use `npm ci` for reproducible installs.

## Firebase

Browsers never talk to Firebase directly. Every form posts to an API route, which verifies
reCAPTCHA and writes with the Firebase Admin SDK (`lib/firebaseAdmin.js`). Public declaration
forms are registered in `lib/declarationForms.mjs`; add new forms there.

Server environment variables:

- `FIREBASE_SERVICE_ACCOUNT` — the service account key JSON (raw or base64-encoded).
- `RECAPTCHA_SECRET_KEY`, `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` — reCAPTCHA v2 keys.
- `CASE_ADMIN_TOKEN` — bearer token for the People's Last Resort admin routes.

`firestore.rules` and `storage.rules` deny all browser access. Deploy them only after the
server code and `FIREBASE_SERVICE_ACCOUNT` are live: `firebase deploy --only firestore:rules`.

The regression tests cover admin token comparison, CSV formula injection, strict consent,
CAPTCHA verification, and submission validation, including the declaration form registry.
