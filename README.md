# LittleBloom v0.5 — English & Bangla versions

- The child **Learn** and **Practice** pages start with two versions: **English Version** and **বাংলা ভার্সন**. Each has its own topics and only its own language.
- English: capital letters A–Z, small letters a–z, numbers 1–100 (digits + names), tables 1–5, add & subtract, animals & their names, colors & shapes.
- Bangla: স্বরবর্ণ, ব্যঞ্জনবর্ণ, সংখ্যা ১–১০০ (অঙ্ক + নাম), নামতা ১–৫, যোগ বিয়োগ গুণ ভাগ, পশু-পাখির নাম, রং ও আকৃতি.
- 66 lessons, 832 practice questions, stars/levels/streak/badges, finger tracing, a Back button on every learn/practice page.
- Compact premium layout (`src/theme.css`): the child lesson and practice pages are designed to fit one screen, with no scrolling to read, answer and press Next.
- Progress from older versions is mapped onto the new topics where possible (practice results are kept; old lesson progress restarts).

## Easy deployment on GitHub Pages (this repository)

This project is configured for the repository `mohammad-soyeb/LittleBloom`.

1. Extract this ZIP.
2. Open the extracted `LittleBloom_GitHubPages_Ready` folder.
3. Upload the **contents inside this folder** to the root of your GitHub repository (the files `package.json`, `index.html`, `src/`, `public/`, and `.github/` must be at the repository root). Do not upload the ZIP itself.
4. Commit the changes to the `main` branch.
5. In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
6. Open the repository's **Actions** tab. Wait for **Deploy LittleBloom to GitHub Pages** to finish successfully.
7. Visit https://mohammad-soyeb.github.io/LittleBloom/

If GitHub Pages is already set to **GitHub Actions**, you do not need to change it again. Every new push to `main` will automatically test, build, and deploy the site.

### Local test (optional)

Install Node.js 22 or newer, then run `npm ci`, `npm test`, and `npm run build` from the folder containing `package.json`.

- Mobile-friendly: parent pages get a bottom tab bar (Home · Progress · Insights · Activity · Child); child pages keep the Next / answer buttons pinned at the bottom of the screen, with large touch targets, safe-area support for notches, bottom-sheet dialogs and a landscape mode (`src/mobile.css`).

---
# LittleBloom · CSE 412

React + CSS preschool learning app, with Node.js/Express API scaffold and Supabase configuration reserved for a later stage. Parent login is intentionally last. No separate child profile page: name and age are edited on the parent dashboard. Every feature uses its own route; scrolling stays inside the selected page.

## Run

Use Node.js 22 or newer. Extract this ZIP into a NEW folder, open the folder containing package.json, and run:

```
npm install
npm run dev
```

Open the exact Local URL printed by Vite. Stop any older development server first. Optional Express health-check scaffold: `npm run server`. Validation: `npm test`. Production bundle: `npm run build`.

## Implemented scope

- 77 illustrated cards: alphabet A–Z, numbers 1–20 (with number words), 6 colors, 5 shapes, 20 animals (picture, name, sound, fun fact).
- 23 complete lessons: 9 alphabet, 5 counting, 4 colors & shapes, 5 animals.
- NEW (v0.4) subject **Bangla অক্ষর ও ১২৩**: 20 Bangla letters with pictures and digits ১–১০, spoken with a Bangla browser voice when the device has one.
- NEW finger **tracing board** on letter and number cards (canvas, nothing is scored or saved).
- NEW **rewards**: stars, levels, day streak and 11 badges, derived from saved progress (child home + star counter in the top bar).
- NEW **Back button** on every learn and practice page.
- NEW premium design layer `src/theme.css` (loaded last) with Baloo 2 / Nunito fonts from Google Fonts.
- NEW subject **Animals & their names** with its own lessons and practice games (animal names from pictures, animal sounds).
- UPGRADED letters: big/small letter matching. UPGRADED numbers: number words (Three) and simple picture addition (2 + 3).
- Ordered card visits, persisted resume position, explicit completion and duplicate-completion protection.
- Child home offers a Continue lesson link for the last unfinished lesson.
- Browser speech reads every learning card and game question after a user click. Audio requires a working device/browser speech voice; text fallback and errors are visible. Object illustrations use standard emoji and inline SVG; emoji appearance varies by device.
- 163 question bank items, many game families and three challenges per subject. Games sample 5–8 unique questions from the selected challenge and shuffle both question order and answer positions.
- First-answer locking, correct-answer feedback, duplicate-submit protection and completed-game scoring against the canonical question bank.
- Every first answer is stored immediately, including partial games: topic, question ID, selected answer, correct answer, response time, options, level, game ID, order and date.
- Completed game history has its own answer-details page. Parent insights include topic-level accuracy, response times and evidence-aware practice suggestions. Parent progress and lesson counts use actual completed lessons.
- All data persists in browser localStorage. No Supabase connection, login, cross-device syncing or hosted Express API is claimed.

## Data and assessment rules

The browser storage key is retained for migration. Version-1 child details and real practice sessions are preserved. Old sample sessions are archived separately, excluded from live reports; invented sample lesson IDs are removed. Existing version-2 real records are preserved, answer correctness is rechecked and duplicate first answers are ignored during loading. No migration discards an entire valid journal merely because one attempt is invalid.

Subject accuracy uses completed games in the selected report period, weighted by question count. At least 10 answers across 2 completed games are required before assessing a subject. Topic details use first answers from both completed and partial games, and require 3 answers across at least 2 games. Below 70% suggests additional practice. These are learning signals, not developmental or clinical assessments. Session and response durations are elapsed wall-clock time, including pauses; rounded-up practice minutes are not an attention measure.

Lesson completion history on Activity shows the latest 10 completions within 30 days, independent of the practice-period filter. Lesson totals are all-time. Practice filters use the selected 7/14/30-day period. Reset requires confirmation in Settings and preserves the child's name and age.

## Routes and source

- `#/`: parent overview and child information.
- `#/progress`, `#/progress/:skillId`: all-time lesson totals and period practice charts.
- `#/insights`: subject and individual-topic results.
- `#/activity`, `#/activity/:sessionId`: game history and per-question answers.
- `#/learn`: child home with resume.
- `#/learn/:skillId`: lesson list.
- `#/learn/:skillId/:lessonId`: learning cards and completion.
- `#/practice`, `#/practice/:skillId`: choose a subject, challenge and play.
- `#/settings`, `#/help`: settings and calculation explanations.

Pages are in src/pages; shared UI is in src/components. src/data/curriculum.js owns canonical cards, question bank, randomized game generation, scoring, topic aggregation and lesson advancement. src/lib/store.js validates/migrates saved data. src/context/LearningContext.jsx owns shared state. src/playful.css supplies the updated child and parent design. API health scaffold remains in server/index.js.

Tests cover curriculum completeness, question uniqueness, option validity, incomplete/duplicate/invalid scoring, ordered/idempotent lesson completion, resume, real-data migration, duplicate-answer protection and evidence thresholds.
