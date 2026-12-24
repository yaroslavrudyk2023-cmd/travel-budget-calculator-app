# Project memory

## Product intent & audience

- Educational React lab project ("student-card"): a single styled student card component built with Vite + React.
- Audience: student completing a coursework assignment; deliverable is a project archive (no `node_modules`) or repo link for Moodle submission.
- Scope is static display only — no buttons or interactivity required by the assignment.

## Brand personality & voice

- Simple, clean, academic tone; Ukrainian-language content (student name, group name, description, hobbies).

## Visual design & UX direction

- Card design: white background, inner padding, rounded corners, subtle shadow.
- Card background and heading color set via CSS classes (`className`), styles live in `src/App.css`.
- Page uses a neutral background distinct from the white card for contrast.
- Current sample content: name "Олена Коваль", group "ІПЗ-21"; description and hobbies list (books, travel, photography, board games) are placeholder-like personal data.

## Decisions, constraints & rationale

- Stack: Vite + React (vite-react template), run locally via `npm run dev`.
- Structure: `StudentCard.jsx` in `src/` exports a function component (PascalCase) rendered inside `App`; demo content was removed from `App.jsx`, and starter styles cleared from `App.css`/`index.css`.
- Component data (name, group) stored in local `const` variables and injected into JSX via curly braces — mirrors the assignment's teaching goal.
- No routing, state, or interactivity by design.
- Assignment requires heading with name, group paragraph, self-description paragraph, and a `<ul>`/`<li>` hobbies list, all wrapped in a single root tag.

## Open questions & assumptions

- Real student data (actual name, group, bio, hobbies) may need to be replaced before submission; current values are sample content.
- Exact card styling (colors beyond white bg / heading color, fonts, page background) is left to the implementer within the assignment's stated requirements.