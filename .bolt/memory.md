# Project memory

## Product intent & audience

- Educational Ukrainian-language React lab project (Vite + React) for coursework submission via Moodle (archive without `node_modules` or repo link).
- App evolved from a simple student card into a trip budget tracker: budget summary panel, expenses table with name, category, unit price, quantity, total cost; category filtering of expenses.
- Added PDF export of lab results: button "Експортувати звіт у PDF" generates a formatted report (title, generation date, trip name, total budget, budget summary, expenses table) via jsPDF.

## Brand personality & voice

- Simple, clean, academic tone; all UI content and report text in Ukrainian.

## Visual design & UX direction

- Card/panel design: white background, inner padding, rounded corners, subtle shadow on a neutral contrasting page background.
- Export button styled as a secondary action, placed under the budget summary panel.
- PDF report: styled header row, alternating row shading, totals row; over-budget amount and warning line shown in red.
- Styles live in `src/App.css`/`index.css`; background and heading colors applied via `className`.

## Decisions, constraints & rationale

- Stack: Vite + React template, run via `npm run dev`.
- PDF generation uses jsPDF with native text (not image snapshots); `html2canvas` was removed as unused — it's only bundled indirectly by jsPDF.
- Export respects the active category filter: filtered table includes an explanatory note, while budget summary always reflects all expenses.
- PDF filename derived from trip name (e.g. `zvit-...-.pdf`).
- Earlier structure: `StudentCard.jsx` function component rendered in `App`; demo starter content removed; component data held in local `const`s injected into JSX.

## Open questions & assumptions

- Sample personal data (name "Олена Коваль", group "ІПЗ-21") and trip/expenses data may need replacing with real values before submission.
- Exact colors, fonts, and page background remain within implementer's discretion per assignment requirements.
- PDF export button is untested interactively (only build-verified); user should confirm output formatting in preview.