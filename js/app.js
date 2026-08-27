/**
 * app.js
 * -----------------------------------------------------------------------
 * Application shell: navigation between views, shared localStorage
 * helpers, and startup wiring. This is a single-page app — every "page"
 * is a <section class="view"> inside index.html, and this file just
 * toggles which one is visible. There is no build step, no framework,
 * and no backend: everything runs from the files on disk, which is what
 * lets it work fully offline after the first load.
 * -----------------------------------------------------------------------
 */

// ---------------------------------------------------------------------
// STORAGE — a thin wrapper so every module reads/writes the same way
// ---------------------------------------------------------------------
const STORAGE_KEYS = {
  COMPLETED_LESSONS: "cybershield_completed_lessons",
  QUIZ_BEST: "cybershield_quiz_best",
  QUIZ_LAST: "cybershield_quiz_last",
  PHISHING_STATS: "cybershield_phishing_stats",
  CHECKLIST_DONE: "cybershield_checklist_done"
};

const Store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (err) {
      console.warn("CyberShield: could not read", key, err);
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn("CyberShield: could not save", key, err);
    }
  }
};

// ---------------------------------------------------------------------
// NAVIGATION / ROUTER
// ---------------------------------------------------------------------
const VIEW_REFRESH_HOOKS = {}; // viewId -> function to call whenever that view is shown

function registerViewRefresh(viewId, fn) {
  VIEW_REFRESH_HOOKS[viewId] = fn;
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  const target = document.getElementById(viewId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-links button").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === viewId);
  });

  // Close mobile nav after choosing a page
  document.querySelector(".nav-links").classList.remove("open");

  // Let the responsible module re-render fresh data (e.g. updated scores)
  if (typeof VIEW_REFRESH_HOOKS[viewId] === "function") {
    VIEW_REFRESH_HOOKS[viewId]();
  }

  window.scrollTo(0, 0);
  history.replaceState(null, "", `#${viewId}`);
}

function initNav() {
  document.querySelectorAll("[data-view]").forEach(el => {
    el.addEventListener("click", () => showView(el.dataset.view));
  });

  document.getElementById("navToggle").addEventListener("click", () => {
    document.querySelector(".nav-links").classList.toggle("open");
  });

  // Support deep-linking / back-forward via the URL hash
  window.addEventListener("hashchange", () => {
    const id = location.hash.replace("#", "") || "view-home";
    if (document.getElementById(id)) showView(id);
  });

  const initial = location.hash.replace("#", "");
  showView(document.getElementById(initial) ? initial : "view-home");
}

// ---------------------------------------------------------------------
// LANDING PAGE STATS (real counts pulled from data.js, not hard-coded)
// ---------------------------------------------------------------------
function renderLandingStats() {
  document.getElementById("statLessons").textContent = LESSONS.length;
  document.getElementById("statQuiz").textContent = QUIZ_QUESTIONS.length;
  document.getElementById("statPhishing").textContent = PHISHING_SCENARIOS.length;
  document.getElementById("statGlossary").textContent = GLOSSARY_TERMS.length;
}

// ---------------------------------------------------------------------
// STARTUP
// ---------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  renderLandingStats();
  initNav();

  // Each feature module exposes an init() that wires its own DOM once.
  Lessons.init();
  Phishing.init();
  PasswordAnalyzer.init();
  Quiz.init();
  Glossary.init();
  Checklist.init();
  Dashboard.init();

  // Dashboard numbers should always reflect the latest activity when opened
  registerViewRefresh("view-dashboard", Dashboard.render);
  registerViewRefresh("view-lessons", Lessons.renderList);
});
