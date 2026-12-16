# AlgoSequence

React/Vite and Firestore demonstration of adaptive question sequencing for a
YAKSH research prototype. This is a separate demo, not the production YAKSH
platform or the Python sequencing backend.

## Run locally

Requires Node.js and npm. Run `npm ci`, then `npm run dev`.
Use `npm run lint` for TypeScript checks and `npm run build` for a production build.
Firebase login and database features require the configured Firebase project
and its access rules.

## Hint behavior and credentials

Hints now use local debugging rules. They make no model request and require no
OpenRouter or Gemini key. The guide is labeled accordingly in the interface.
Earlier revisions included an unsafe browser-side provider integration; it has
been removed. Provider keys must never be embedded in browser code or Vite
environment definitions.

Restoring remote AI hints requires a server that holds credentials, authenticates
users, validates inputs, and enforces per-user quotas and provider spending limits.

## Recovery after credential exposure

Revoke the previously committed OpenRouter key in the provider dashboard and
review usage. A Git history cleanup does not revoke a credential or remove old
deployments, cached files, or other clones. Rebuild and redeploy any hosted demo
from the sanitized source. Collaborators should obtain a fresh clone after the
history cleanup rather than merge old history back in.

Firebase web configuration identifies the client application and is not a
provider secret. Database protection depends on Firebase Authentication and
deployed Firestore rules. This cleanup is scoped to provider credentials and
the browser hint integration; it is not a production security certification.
