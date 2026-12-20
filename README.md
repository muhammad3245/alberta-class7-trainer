# Alberta Class 7 Trainer (iOS Edition)

> A native-feeling iOS 17 study & exam simulator built to take Alberta learner's licence candidates from unsure to exam-ready — with zero frameworks, zero external dependencies, and 100% offline-ready local persistence.

---

## Key Features

- **Class Mode (Interactive Teacher)** — 9 guided topic lessons mixing concept cards, 16 animated SVG traffic scenarios, 18 interactive "You-Try-It" exercises, and checkpoints that re-explain instead of bouncing you back.
- **Exact Exam Simulation** — 30-question Alberta registry test format (25/30 to pass), auto-stopping at 25 correct or 6 wrong, flag-and-return navigation, and keyboard shortcuts (`1–4`, `Enter`, `←/→`, `F`, `?`).
- **Smart Mode (Adaptive)** — Prioritizes your mistakes, weak topics, and unseen questions, and re-sorts live if you miss two questions in a row on the same topic.
- **260-Question Handbook Bank** — Unique multiple-choice questions across all 9 Alberta Basic Licence Driver's Handbook topics, complete with plain-language explanations, "Explain simply" toggles, trap-option callouts, and memory hooks.
- **24+ Inline SVG Road Signs** — Crisp vector road signs rendered locally in questions, the Sign Gallery, and 3D-flip Flashcards.
- **Progress & Streaks** — 5-week activity calendar with streak freezes, expandable exam history, milestones, shareable PNG summary cards, and JSON export/import.
- **Apple iOS Design System** — Collapsing large-title headers, grouped inset cards, light/dark/auto themes, adjustable text sizes, WebAudio synth feedback, haptics, Zen Mode, and Web Speech read-aloud.

---

## Screenshots

| Home & Readiness | Class Mode | Exam & Practice |
| :---: | :---: | :---: |
| ![Home Screen Placeholder](docs/screenshots/home.png) | ![Class Mode Placeholder](docs/screenshots/class.png) | ![Quiz Engine Placeholder](docs/screenshots/quiz.png) |

---

## Quick Start

No build step, no `npm install`, and no backend required.

```bash
git clone https://github.com/muhammad3245/alberta-class7-trainer.git
cd alberta-class7-trainer
npx serve .
```

Or simply open `index.html` directly in any modern browser. All progress persists locally in `localStorage` under `c7state_v1`.

---

## How Exam Readiness Is Calculated

Your readiness score combines three weighted signals:

```text
readiness = 0.40 × avgTopicMastery + 0.25 × coverage + 0.35 × bestLast3ExamScore
```

- **Topic Mastery**: Laplace-smoothed per-question reliability `r = (correct + 1) / (seen + 2)` where answers from the last 7 days are weighted `2×`, and "Guessed" correct answers count `0.5×`.
- **Coverage**: Scales linearly up to `100%` once `90%` of the 260-question bank has been seen.
- **Exam Score**: Your best percentage across your last 3 Exam Mode attempts (`0` if none yet).

---

## Disclaimer

This project is an independent practice tool for the Alberta Class 7 learner's knowledge test. **It is not affiliated with, endorsed by, or connected to the Government of Alberta or any Alberta registry agent.** Always refer to the official *Alberta Basic Licence Driver's Handbook* for authoritative rules.
