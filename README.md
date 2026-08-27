# CyberShield

A browser-based cybersecurity awareness and education platform for helping users understand, identify, and respond to common digital security threats through interactive learning, simulations, assessments, and personal progress tracking.

## Overview

CyberShield transforms cybersecurity awareness training from static documentation into an interactive learning experience. The platform combines structured cybersecurity lessons, a safe phishing simulation, password strength analysis, security quizzes, a searchable glossary, an actionable security checklist, and a personal security-awareness dashboard.

The application runs entirely in the browser. It requires no user account, backend server, database, or application installation. User progress is persisted locally through browser `localStorage`, allowing the platform to continue working offline after the initial page load.

The phishing simulator uses fictional scenarios exclusively and does not collect credentials or interact with real malicious links. The password analyzer also performs its analysis locally, ensuring that passwords entered by users are not transmitted to or stored on a remote server.

## Features

* **Learning Center** — 12 structured cybersecurity lessons covering phishing, social engineering, passwords, malware, ransomware, two-factor authentication, safe browsing, public Wi-Fi, data privacy, software updates, and social media security
* **Phishing Simulator** — 8 fictional email scenarios that allow users to classify messages as Legitimate, Suspicious, or Phishing and receive immediate explanations
* **Password Analyzer** — evaluates password length, character variety, estimated entropy, repeated characters, sequences, and common-password weaknesses entirely in the browser
* **Security Quiz** — 15 multiple-choice cybersecurity questions with shuffled attempts, instant feedback, explanations, scoring, and performance classification
* **Security Dashboard** — combines learning progress, quiz performance, phishing-simulation accuracy, and checklist completion into an overall Security Awareness Score
* **Cybersecurity Glossary** — searchable definitions for 16 core cybersecurity concepts including Firewall, Encryption, VPN, Zero-Day, and the CIA Triad
* **Security Checklist** — 10 practical security recommendations that users can mark as completed and retain between visits
* **Progress Tracking** — automatically records completed lessons, best quiz results, phishing-simulation statistics, and checklist progress
* **Responsive Interface** — security-console-inspired interface designed to work across desktop and mobile browsers
* **Offline-Friendly** — core application functionality runs client-side without requiring a backend or continuous internet connection

## Technology Stack

| Layer             | Technology                                         |
| ----------------- | -------------------------------------------------- |
| Frontend          | HTML5, CSS3                                        |
| Application Logic | Vanilla JavaScript (ES6)                           |
| State/Persistence | Browser `localStorage`                             |
| UI Layout         | CSS Grid, Flexbox, Responsive Media Queries        |
| Icons             | Dependency-free Inline SVG                         |
| Typography        | Google Fonts — Space Grotesk, Inter, IBM Plex Mono |
| Architecture      | Single-Page Application (SPA)                      |
| Backend           | None                                               |
| Database          | None                                               |
| Build Tools       | None                                               |

## Getting Started

### Prerequisites

* A modern web browser such as Chrome, Firefox, Edge, or Safari
* Git (optional, if cloning the repository)
* Python 3 (optional, for running a local development server)

### 1. Clone the Repository

```bash
git clone https://github.com/Crevatec/Cyber-Shield.git
cd Cyber-Shield
```

### 2. Run the Application

No package installation, dependency installation, or build process is required.

Simply open:

```text
index.html
```

in a modern web browser.

The complete application runs client-side, including navigation, lessons, phishing simulation, password analysis, quizzes, glossary, checklist, and dashboard functionality.

### 3. Optional Local Server

If you prefer to run the project through a local HTTP server:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

The local-server approach is optional because CyberShield does not depend on API requests or a backend service for its core functionality.

## How It Works

CyberShield is implemented as a lightweight Single-Page Application without a JavaScript framework.

The application uses a section-based navigation model:

```text
index.html
    │
    ├── Landing Page
    ├── Learning Center
    ├── Phishing Simulator
    ├── Password Analyzer
    ├── Knowledge Quiz
    ├── Glossary
    ├── Security Checklist
    └── Security Dashboard
```

All feature views are contained within `index.html`. JavaScript controls which view is active while the remaining views are hidden through CSS.

Each major feature is implemented as an independent JavaScript module. Shared application state is handled through the `Store` abstraction in `app.js`, which provides a consistent interface for reading and writing data to `localStorage`.

## Data Flow

CyberShield uses browser-local storage to maintain user progress.

For example:

```text
Learning Center
      │
      ▼
Completed Lessons
      │
      └──────────────┐
                     │
Quiz ───────────────►│
                     │
Phishing Simulator ─►│──► localStorage ──► Security Dashboard
                     │
Checklist ──────────►│
                     │
                     ▼
             Overall Security
             Awareness Score
```

The dashboard retrieves four major progress indicators:

1. Lesson completion
2. Best quiz performance
3. Phishing-simulation accuracy
4. Security checklist completion

Each indicator is converted into a percentage and combined to produce the overall Security Awareness Score.

## Project Structure

```text
Cyber-Shield/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── icons.js
│   ├── data.js
│   ├── app.js
│   ├── lessons.js
│   ├── phishing.js
│   ├── password.js
│   ├── quiz.js
│   ├── glossary.js
│   ├── checklist.js
│   └── dashboard.js
│
├── assets/
│   └── # Reserved for future static assets
│
└── README.md
```

## Core Modules

### `index.html`

Contains the application's complete page structure and defines the individual feature views.

### `css/style.css`

Contains the visual design system, layout rules, responsive behaviour, components, and security-console-inspired interface styling.

### `js/data.js`

Contains the application's educational content, including:

* Cybersecurity lessons
* Quiz questions
* Phishing scenarios
* Glossary definitions
* Security checklist recommendations

Separating content from application logic makes it possible to update the educational material without changing the rendering architecture.

### `js/app.js`

Provides the application's shared infrastructure, including:

* View navigation
* `showView()` routing logic
* `localStorage` storage abstraction
* Application startup
* Shared state management

### `js/lessons.js`

Controls the Learning Center, including lesson rendering, lesson details, and completion tracking.

### `js/phishing.js`

Controls the phishing simulation, scenario progression, answer validation, scoring, and feedback.

### `js/password.js`

Performs local password analysis, including:

* Password length
* Character diversity
* Entropy estimation
* Repeated-character detection
* Sequence detection
* Common-password checks
* Overall strength score

### `js/quiz.js`

Controls quiz questions, randomization, scoring, performance classification, explanations, and result persistence.

### `js/glossary.js`

Provides searchable and filterable cybersecurity terminology and definitions.

### `js/checklist.js`

Manages the actionable security checklist and persists completion status between sessions.

### `js/dashboard.js`

Aggregates information from the other modules and calculates the user's overall Security Awareness Score.

## Security & Privacy Model

CyberShield is intentionally designed around a **client-side privacy model**.

There is:

* No backend server
* No user authentication
* No remote database
* No credential collection
* No server-side password processing
* No real phishing links
* No transmission of passwords entered into the analyzer

Password analysis is performed locally in the browser, while progress information is stored in the browser's `localStorage`.

The phishing simulator contains fictional scenarios designed exclusively for cybersecurity education and awareness.

## Educational Coverage

CyberShield currently provides lessons covering:

1. Introduction to Cybersecurity
2. Phishing
3. Social Engineering
4. Password Security
5. Malware
6. Ransomware
7. Two-Factor Authentication
8. Safe Browsing
9. Public Wi-Fi
10. Data Privacy
11. Software Updates
12. Social Media Security

The platform complements these lessons with practical simulation, assessment, terminology reference, and security-hygiene activities.

## Application Workflow

```text
                 ┌──────────────────────┐
                 │    CyberShield       │
                 │    Landing Page      │
                 └──────────┬───────────┘
                            │
          ┌─────────────────┼─────────────────┐
          ▼                 ▼                 ▼
   Learning Center   Phishing Simulator   Password Analyzer
          │                 │                 │
          ▼                 ▼                 ▼
     Lesson Progress    Accuracy Stats     Strength Score
          │                 │                 │
          └─────────────────┼─────────────────┘
                            ▼
                    Knowledge Quiz
                            │
                            ▼
                    Security Checklist
                            │
                            ▼
                 ┌──────────────────────┐
                 │ Security Dashboard   │
                 │ Awareness Score      │
                 └──────────────────────┘
```

## Important Functions

* `showView(viewId)` — controls SPA navigation and activates the selected application view
* `Store.get(key, fallback)` — retrieves locally stored application data
* `Store.set(key, value)` — persists application state to `localStorage`
* `Phishing.submitVerdict(choice)` — evaluates the user's classification against the expected phishing scenario verdict
* `PasswordAnalyzer.analyze(pw)` — performs password-strength and weakness analysis
* `Quiz.finish()` — calculates quiz performance and stores the user's best result
* `Dashboard.computeAwarenessScore(...)` — calculates the overall Security Awareness Score from the user's four progress categories

## Limitations

* **No user accounts** — progress belongs to the browser rather than an authenticated user
* **Browser-local storage** — clearing browser data resets the user's progress
* **No cross-device synchronization** — progress does not automatically transfer between browsers or devices
* **Fixed phishing scenarios** — the simulator currently uses eight fictional scenarios
* **Educational password analysis** — the password-strength calculation is a simplified heuristic intended for awareness training rather than production-grade password auditing
* **Not a live security-monitoring platform** — CyberShield does not perform real-time network monitoring, malware detection, vulnerability scanning, or live phishing detection
* **Static educational content** — lessons, questions, scenarios, glossary entries, and checklist items are currently maintained within the application source

## Roadmap

Potential future improvements include:

* Progressive Web App (PWA) support for installation and improved offline use
* User accounts and cloud-based progress synchronization
* Expanded cybersecurity lesson library
* More phishing scenarios and difficulty levels
* Gamification, badges, achievements, and learning streaks
* More advanced password-security education
* Cybersecurity awareness certificates
* Administrator/instructor dashboard
* Learning analytics and reporting
* Internationalization and multilingual cybersecurity content
* Accessibility improvements
* Automated unit and component testing
* Content management capabilities for updating lessons without modifying source code

## Academic & Educational Use

CyberShield is designed as an educational cybersecurity-awareness project that demonstrates how interactive web technologies can be used to improve security literacy and promote safer digital behaviour.

It is particularly suitable for:

* Students
* Academic institutions
* Staff cybersecurity awareness programmes
* Beginner cybersecurity learners
* Digital-safety campaigns
* Security-awareness demonstrations
* Introductory cybersecurity training

## License

Built as an academic and cybersecurity-awareness project by **CREVATEC**.

The project is currently intended primarily for educational, demonstration, and academic evaluation purposes. Licensing terms for commercial redistribution or reuse should be established separately.
