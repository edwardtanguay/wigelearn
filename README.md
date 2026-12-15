# Wirtschaft und Gesellschaft (`wigelearn`)

A German-language exam preparation web app for vocational school (*Berufsschule*) students preparing for their **Wirtschaft und Gesellschaft** exam — covering the five pillars of German social insurance (*Sozialversicherungen*) and *Bürgergeld* (Stand 2025).

## Features

- **Lernübersichten** – Structured study sheets for *Krankenversicherung (GKV)*, *Pflegeversicherung (SPV)*, *Unfallversicherung (GUV)*, *Rentenversicherung (GRV)*, and *Arbeitslosenversicherung & Bürgergeld*, plus original worksheets with inline figures and PDF previews.
- **Karteikarten** – Interactive flashcards with self-rating and review queue.
- **Quiz & Klausur-Simulation** – Topic quizzes and timed/untimed mock exams.
- **Rechnen & Fälle-Trainer** – Interactive calculation exercises (contributions, 48 % pension, 60/67 % ALG I, 2025 Bürgergeld rates, hospital copays), real-world case assignments (*Fallzuordnung*), and cloze (*Lückentext*) exercises.
- **Suche & Glossar** – Full-text search across all worksheets and WuG terms (*Fachbegriffe*).
- **Lernfortschritt** – Local progress tracking via `localStorage` and shareable hash permalinks.

## Architecture

- **Zero-build static site:** Single `/index.html` in root (vanilla HTML/CSS/JS) deployed on **Vercel**.
- **Data pipeline (`npm run pd`):** Raw worksheets (`.docx`, `.doc`, `.pdf`) live in `/data/resources/`. Running `npm run pd` parses them into `/js/data-resources.js` (`window.WIGE_RESOURCES`), extracts inline images into `/assets/resource-images/`, and converts worksheets to PDFs in `/assets/pdfs/`.
- **Curated learning content:** Stored separately in `/js/learning-content.js` (`window.WIGE_LEARNING`) so re-running `npm run pd` after adding new worksheets never overwrites quizzes, flashcards, or exercises.
- **Design:** Calm, dark-mode economics & society editorial aesthetic with custom dropdowns/modals, skeleton image loaders, responsive desktop/tablet/mobile layout, and Open Graph link previews.

## Updating Study Materials

1. Add or update `.docx`, `.doc`, or `.pdf` files in `/data/resources/`.
2. Run:
   ```bash
   npm run pd
   ```
3. Commit the updated `/js/data-resources.js`, `/assets/pdfs/`, and `/assets/resource-images/`, then deploy to Vercel.

For full development guidelines and design rules, see [AGENTS.md](./AGENTS.md).
