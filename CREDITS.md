# Contributors, dependencies and content provenance

AlgoSequence is a separate React/Vite presentation demo of the adaptive sequencing
work undertaken during the FOSSEE internship. It is not the production YAKSH
platform or the Python backend, and its random selection is not identical to
the backend's deterministic seeded implementation.

Credit FOSSEE and the original [YAKSH platform](https://github.com/FOSSEE/online_test).
Sarthak Kulkarni worked on the algorithm, architecture/database contracts,
integration and demo; Abhishek Chavan collaborated on the backend/API work.
Guidance came from Prof. Kushal Shah and Prof. Prabhu Ramachandran. The repository
history and project records establish individual changes; no sole authorship
of the whole platform is claimed.

External services/software:

- [React](https://react.dev/), [Vite](https://vite.dev/), [TypeScript](https://www.typescriptlang.org/),
  [Tailwind CSS](https://tailwindcss.com/), [Motion](https://motion.dev/),
  [Lucide](https://lucide.dev/) and React Confetti: UI/build dependencies.
- [Firebase Authentication](https://firebase.google.com/docs/auth) and
  [Cloud Firestore](https://firebase.google.com/docs/firestore): sign-in and shared question-bank reads.
- [OpenRouter](https://openrouter.ai/docs) and the externally developed
  [Anthropic Claude model](https://www.anthropic.com/claude): optional BYOK hints.
  No model was trained or authored by this project.

The full seed CSV in `src/seed.ts` matches the private internship archive
`combustrrr/fosseeinternshipreport/all_codebase.txt` (checked 2026-12-16).
Its work chronicles record Sarthak's concepts C1/C3/C5 and Abhishek's C2/C4/C6.
The existing curriculum is retained; no replacement bank was introduced.
On 2026-12-16, Sarthak Kulkarni confirmed authority to publish the complete
project and curriculum as open source. Original project code, documentation and
curriculum are released under the MIT License. This does not relicense external
works or imply independent verification of ownership. The unused seed module is not
distributed in the production bundle; the existing bank is read after sign-in.
Questions/solutions are demonstration content, not secure exams or certified mastery.

The hosted [credits page](https://algorithm-fa2e.web.app/credits.html) and
[third-party notices](https://algorithm-fa2e.web.app/THIRD_PARTY_NOTICES.txt)
credit the software actually installed for the build. No insurer PDFs, medical
records, satellite imagery or external image datasets are shipped with the demo.

Original project material is available under the [MIT License](LICENSE). External
libraries, provider services and any supplied content retain their own terms.
