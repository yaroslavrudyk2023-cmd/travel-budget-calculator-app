# Project memory

## Product intent & audience

- Educational lab assignment ("лабораторна робота №2"): interactive Vite + React app with three tasks shown as tabs, replacing the earlier student-card project.
- Audience: student submitting coursework (archive without `node_modules` or repo link, e.g. Moodle).
- Tasks: (1) medical check-up — BMI, weight assessment, pulse evaluation; (2) count divisors of a number for values 1–100; (3) Kyiv enterprises — search, average production volume, count of enterprises above a threshold.
- Editable input data with results and formulas updating immediately.

## Brand personality & voice

- Simple, clean, academic tone; Ukrainian-language UI labels and content.

## Visual design & UX direction

- Spreadsheet-like styling for the educational screen; tab-based navigation between the three tasks.
- Responsive layout for both desktop and mobile.
- Empty pulse field styled neutrally so it doesn't trigger a false warning.

## Decisions, constraints & rationale

- Stack: Vite + React (`vite-react` template); run locally via `npm run dev`.
- Previous budget-calculator scaffold was replaced; old student-card component/content removed.
- Each task lives on its own tab; results computed reactively from editable inputs — no backend.
- Verification workflow: type check, lint/style check, and production build all pass before considering work done.
- Page title updated to reflect the lab assignment.

## Open questions & assumptions

- Exact grading requirements of the lab are assumed to be satisfied by the three tasks as implemented; no formal spec was provided.
- Whether the instructor expects separate files per task or a single screen is unresolved.
- Content values (medical metrics, enterprises data) are sample inputs, editable by the user.