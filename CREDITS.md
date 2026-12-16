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

The seed question bank's exact source and reuse permissions remain unverified.
Do not claim that all examples are independently authored or redistribute this
content under a new license without establishing its provenance. Existing
questions are demonstration content, including visible solutions; this app does
not provide secure exams, execution-based grading or certified mastery.

Original project code remains private under [LICENSE](LICENSE). External
libraries, provider services and any supplied content retain their own terms.
