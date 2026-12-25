# Project memory

## Product intent & audience

- Educational Ukrainian-language React lab project (Vite + React) for coursework submission via Moodle (archive without `node_modules` or repo link).
- Trip budget tracker: budget summary panel, expenses table with name, category, unit price, quantity, total cost; category filtering of expenses.
- Dual report exports:
  - PDF via jsPDF ("Експортувати звіт у PDF"): title, date, trip name, total budget, summary, expenses table.
  - Excel via ExcelJS ("Експортувати звіт у Excel"): same structure as PDF — centered title/date, trip settings, budget summary, expenses table — with real number formats (hryvnia) so values stay usable in Excel formulas.

## Brand personality & voice

- Simple, clean, academic tone; all UI content and report text in Ukrainian.

## Visual design & UX direction

- Card/panel design: white background, inner padding, rounded corners, subtle shadow on neutral contrasting page background.
- Export buttons are secondary actions placed side by side under the budget summary panel.
- PDF report: styled header row, alternating row shading, totals row; over-budget amount and warning line in red.
- Excel report: teal header row, thin borders, alternating row shading, bold totals row; over-budget amount in bold red.
- Styles live in `src/App.css`/`index.css`.

## Decisions, constraints & rationale

- Stack: Vite + React template, run via `npm run dev`.
- PDF uses jsPDF with native text (not image snapshots); `html2canvas` removed as unused.
- Excel export uses ExcelJS (chosen over CSV/plain formats to support cell formatting, number formats, and styling).
- Both exports respect the active category filter: filtered table includes an explanatory note, while budget summary always reflects all expenses.
- Export filenames derived from trip name (e.g. `zvit-...-.pdf` / `.xlsx`).
- Budget field may be a number or a placeholder string; settings row types handle both (formatted as number when numeric).
- Earlier structure: `StudentCard.jsx` rendered in `App`; demo starter content removed; component data in local `const`s injected into JSX.

## Open questions & assumptions

- Sample personal data (name "Олена Коваль", group "ІПЗ-21") and trip/expenses data may need replacing before submission.
- Exact colors, fonts, page background left to implementer's discretion per assignment requirements.
- Neither export button has been clicked interactively (build-verified only); user should confirm PDF and Excel output formatting in preview.