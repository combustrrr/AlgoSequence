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

The optional OpenRouter key field is empty by default. With no key, hints use
local debugging rules and make no model request. Users can enter their own key
in the AI hints settings to request Claude Sonnet 4.5 hints directly from
OpenRouter. The question and code are sent to that provider and use the user's
own account credits. Configure spending limits in your provider account.

The key is held in React memory only, never saved to browser storage, Firestore,
logs, source code, or build configuration. Clear it with **Clear key**, sign out,
or reload. An in-flight request may finish after clearing the key. Browser code
and extensions can access values entered into the page, so use BYOK only on a
deployment you trust. No shared project key is included.

Earlier revisions included a hard-coded provider key; it has been removed.
Do not put provider secrets in Vite environment definitions. A future shared-key
service needs an authenticated server with per-user quotas and spending limits.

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
