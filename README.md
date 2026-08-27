# CyberShield — Cybersecurity Awareness & Education Platform

## 1. Project Overview

CyberShield is a self-contained, browser-based platform that teaches practical
cybersecurity awareness to ordinary users. It combines structured lessons, an
interactive phishing simulator, a local password strength analyzer, a scored
knowledge quiz, a searchable glossary, an action checklist, and a personal
progress dashboard — all in a single page, with no server, account, or
internet connection required after the first load.

## 2. Problem Being Solved

Most real-world security breaches don't come from advanced hacking — they
come from ordinary human mistakes: reused passwords, clicked phishing links,
and ignored software updates. Traditional security training is often a
static slideshow or PDF that people skim once and forget. CyberShield
addresses this by making awareness **interactive and measurable**: users
practice spotting real attack patterns (in a safe, fictional simulator),
get instant feedback, and can see their own progress accumulate over time.

## 3. Features

| Feature | Description |
|---|---|
| **Landing Page** | Overview, live stats pulled from the app's actual content, and quick links into every tool. |
| **Learning Center** | 12 lessons (Intro, Phishing, Social Engineering, Passwords, Malware, Ransomware, 2FA, Safe Browsing, Public Wi-Fi, Data Privacy, Software Updates, Social Media) — each with an explanation, a real-world example, warning signs, protection methods, and a key takeaway. |
| **Phishing Simulator** | 8 entirely fictional email scenarios. The user classifies each as Legitimate / Suspicious / Phishing and receives an explanation either way. No real links or credential collection of any kind. |
| **Password Analyzer** | Analyzes length, character variety, estimated entropy, and common weaknesses (common passwords, sequences, repeated characters) entirely in the browser. The password is never transmitted or saved anywhere. |
| **Knowledge Quiz** | 15 multiple-choice questions, shuffled per attempt, with instant feedback, explanations, a final score, and a performance tier (Excellent / Good / Needs Improvement / Beginner). |
| **Security Dashboard** | Aggregates lesson completion, best quiz score, phishing simulation accuracy, and checklist completion into one overall "Security Awareness Score." |
| **Glossary** | Searchable definitions for 16 core security terms (Firewall, Encryption, VPN, Zero-Day, CIA Triad, etc). |
| **Security Checklist** | 10 actionable, checkable recommendations that persist between visits. |

## 4. Technologies Used

- **HTML5** — a single `index.html` shell containing one `<section>` per feature.
- **CSS3** — one stylesheet (`css/style.css`) using CSS custom properties for a consistent dark "security console" theme, plus responsive layout via CSS Grid/Flexbox and media queries. No CSS framework.
- **Vanilla JavaScript (ES6)** — no frameworks or build tools. Each feature is its own module using the [Module (IIFE) pattern](https://developer.mozilla.org/en-US/docs/Glossary/IIFE) to avoid polluting the global scope.
- **Browser `localStorage`** — the only persistence layer; there is no backend or database.
- **Google Fonts** (Space Grotesk, Inter, IBM Plex Mono) — loaded via CDN link for typography. Everything else works fully offline.

## 5. Project Structure

```
/cybershield
  index.html            # Single-page app shell — one <section> per feature view
  /css
    style.css           # All styling: design tokens, layout, components, responsive rules
  /js
    icons.js            # Small dependency-free inline-SVG icon set
    data.js             # All static content: lessons, quiz questions, phishing emails, glossary, checklist
    app.js              # Storage helper, view router/navigation, startup wiring
    lessons.js          # Learning Center: lesson grid + detail rendering, completion tracking
    phishing.js         # Phishing Simulator: scenario flow, scoring, feedback
    password.js         # Password Analyzer: local strength/entropy analysis
    quiz.js             # Quiz: question flow, scoring, classification, review
    glossary.js         # Glossary: search/filter rendering
    checklist.js        # Checklist: toggle state, persistence
    dashboard.js         # Dashboard: aggregates all progress into one score
  /assets               # Reserved for any future static assets
  README.md
```

## 6. How to Run the Project

No installation or build step is required.

1. Download/copy the `cybershield` folder to your computer.
2. Open `index.html` directly in any modern browser (Chrome, Firefox, Edge, Safari) — either by double-clicking it or via **File → Open**.
3. That's it. All functionality (navigation, quiz, simulator, analyzer, dashboard) runs client-side.

Optional — running via a local server (only needed if your browser blocks
`file://` access for some reason, which is uncommon for this project since it
uses no `fetch`/AJAX calls to local files):

```bash
cd cybershield
python3 -m http.server 8000
# then open http://localhost:8000 in a browser
```

## 7. How the Application Works

CyberShield is a **single-page application (SPA)** without any framework:

- `index.html` contains every "page" as a `<section class="view" id="view-...">`, all present in the DOM at once but hidden with CSS (`display: none`) except the active one.
- `app.js` defines `showView(viewId)`, which toggles the `.active` class on the target section, updates which nav button is highlighted, and calls a per-view "refresh" hook if one is registered (used so the Dashboard and Learning Center always show up-to-date data when opened).
- Every button with a `data-view="..."` attribute (in the nav bar or on landing-page feature cards) is wired to call `showView()`.
- Each feature (`lessons.js`, `phishing.js`, `password.js`, `quiz.js`, `glossary.js`, `checklist.js`, `dashboard.js`) is a self-contained module that renders its own section of the DOM and manages its own state, communicating with the rest of the app only through the shared `Store` (localStorage wrapper) defined in `app.js`.
- `data.js` holds all lesson text, quiz questions, phishing scenarios, glossary terms, and checklist items as plain JavaScript arrays/objects — completely separate from rendering logic, so content can be edited without touching any DOM code.

### Data flow example: Security Dashboard

1. Opening a lesson (`lessons.js`) calls `Store.set(STORAGE_KEYS.COMPLETED_LESSONS, [...])`.
2. Finishing the quiz (`quiz.js`) calls `Store.set(STORAGE_KEYS.QUIZ_BEST, {...})`.
3. Finishing the phishing simulation (`phishing.js`) calls `Store.set(STORAGE_KEYS.PHISHING_STATS, {...})`.
4. Checking off a checklist item (`checklist.js`) calls `Store.set(STORAGE_KEYS.CHECKLIST_DONE, [...])`.
5. When the Dashboard view is opened, `Dashboard.render()` reads all four keys back out of `localStorage`, converts each into a percentage, and averages them into the single "Overall Security Awareness Score."

## 8. Most Important Files

- **`index.html`** — defines every view's markup; if you need to change what's *on* a page, start here.
- **`js/data.js`** — all editable content (lesson text, quiz questions, phishing emails, glossary, checklist). This is the file to change to update *what the app teaches* without touching any logic.
- **`js/app.js`** — the router (`showView`) and the shared `Store` object every other module relies on.
- **`js/dashboard.js`** — shows how the app combines state from every other module; a good file to walk through when explaining the overall architecture.

## 9. Most Important Functions

- `showView(viewId)` (`app.js`) — the entire navigation system in one function.
- `Store.get(key, fallback)` / `Store.set(key, value)` (`app.js`) — the single point of contact with `localStorage`, used by every feature module.
- `Phishing.submitVerdict(choice)` (`phishing.js`) — compares the user's classification against the scenario's real verdict and renders feedback.
- `PasswordAnalyzer.analyze(pw)` (`password.js`) — pure function that takes a password string and returns length, character variety, an entropy estimate, detected weaknesses, and a 0–4 strength score. Kept pure (no DOM access) so it's easy to test or explain independently of rendering.
- `Quiz.finish()` (`quiz.js`) — computes the percentage score, classifies it into a performance tier, and saves both the last and best attempt.
- `Dashboard.computeAwarenessScore(...)` (`dashboard.js`) — averages the four progress percentages into the headline score shown on the dashboard.

## 10. Limitations & Things to Understand Before Presenting

- **No backend, no accounts.** Progress is stored per-browser via `localStorage`. Clearing browser data, using a different browser, or using incognito/private mode will reset progress. This is intentional for a lightweight educational demo, not a limitation to apologize for — but be ready to explain it if asked "where does the data live?"
- **The phishing simulator uses a fixed set of 8 fictional scenarios.** It is a teaching tool, not a live threat-detection system, and none of the "links" in the sample emails are real or clickable.
- **The password analyzer's strength estimate is a simplified heuristic** (Shannon-entropy-style estimate plus pattern checks against a small common-password list) — it is meant to teach *principles* of password strength, not to serve as a production-grade password auditor.
- **The quiz question order is shuffled**, but the same 15 questions are reused each attempt (no randomized question bank beyond ordering).
- **Google Fonts are loaded from a CDN.** If there is truly no internet connection at all, the fonts will fall back to system fonts automatically (via the CSS `font-family` fallback stack), but everything else — including all interactivity — works fully offline regardless.
- **Browser support:** built and tested against modern evergreen browsers. It uses standard ES6 features (arrow functions, template literals, `const`/`let`) with no transpilation, so very old browsers (e.g. Internet Explorer) are not supported.

## 11. Future Improvements

- Export/import progress as a JSON file, so a user isn't locked to one browser.
- A larger, randomized question bank for the quiz and more phishing scenarios.
- An admin/content-editing view so non-developers could add lessons or quiz questions without touching `data.js` directly.
- Optional backend sync (e.g. a lightweight API) for multi-device progress tracking, if this ever needs to scale beyond a single-browser demo.
