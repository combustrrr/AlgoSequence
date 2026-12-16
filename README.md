# AlgoSequence

React/Vite and Firestore demonstration of adaptive question sequencing for a
YAKSH research prototype. This is a separate demo, not the production YAKSH
platform or the Python sequencing backend.

Live demo: <https://algorithm-fa2e.web.app/>. This deployment preserves the existing
sequencing and curriculum; answers are self-reported. Public contributor/source
credits are available at <https://algorithm-fa2e.web.app/credits.html>.

## Run locally

Requires Node.js and npm. Run `npm ci`, then `npm run dev`.
Use `npm run lint` for TypeScript checks and `npm run build` for a production build.
The build also generates upstream license/NOTICE text under `public/`.
Firebase login and database features require the configured Firebase project
and its access rules.

## Practice state and question-bank administration

This is a self-reported practice demonstration, not a graded assessment.
Progress now stays in this tab's memory and clears on reload/sign-out; it is
never written as an authoritative Firestore grade. The question bank remains
readable to signed-in users. Only a trusted Firebase custom claim `admin=true`
allows question-bank writes, including seeding. Student login no longer seeds data.
`seedQuestions` checks that claim before any write; set admin claims only through
an owner-controlled Admin SDK environment, never from a browser input.

The checked-in rules deny all client writes to `userProgress` and `submissions`.
Deploy them to the configured named database with
`firebase deploy --only firestore:rules --project gen-lang-client-0878460169`.
Deployment requires the project owner's CLI sign-in. Source changes alone do
not change live Firebase rules. A production grader must compute results in a
trusted server and administer assessment records separately.

See [CREDITS.md](CREDITS.md) for collaborators, external dependencies, providers
and question-content provenance. Original project code, documentation and curriculum
are available under the [MIT License](LICENSE); third-party works retain their own terms.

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

Status on 2026-12-16: the historical shared OpenRouter credential returns HTTP
401 from the provider's key-metadata endpoint. It is not used by the current
BYOK implementation. The tested Firestore rules were deployed to the configured
named database and read back with an exact source match. A hosted copy of this
demo must be rebuilt from the current source to use local practice progress.

The current frontend has been deployed to the existing `algorithm-fa2e` Hosting
site. Its origin is authorized for Firebase sign-in on the original authentication
project. Deployment command: `firebase deploy --only hosting --project algorithm-fa2e`.
The Firestore deployment remains a separate explicit command against its own
project; do not deploy all targets to the hosting project indiscriminately.

Revoke the previously committed OpenRouter key in the provider dashboard and
review usage. A Git history cleanup does not revoke a credential or remove old
deployments, cached files, or other clones. Rebuild and redeploy any hosted demo
from the sanitized source. Collaborators should obtain a fresh clone after the
history cleanup rather than merge old history back in.

Firebase web configuration identifies the client application and is not a
provider secret. Database protection depends on Firebase Authentication and
deployed Firestore rules. This cleanup is scoped to provider credentials and
the browser hint integration; it is not a production security certification.
