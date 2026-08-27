/**
 * lessons.js
 * -----------------------------------------------------------------------
 * Renders the Learning Center: a grid of lesson cards and a detail view
 * for a single lesson. Opening a lesson marks it complete in
 * localStorage, which the Dashboard module later reads to show progress.
 * -----------------------------------------------------------------------
 */

const Lessons = (() => {
  let currentIndex = 0;

  function getCompleted() {
    return Store.get(STORAGE_KEYS.COMPLETED_LESSONS, []);
  }

  function markComplete(lessonId) {
    const done = getCompleted();
    if (!done.includes(lessonId)) {
      done.push(lessonId);
      Store.set(STORAGE_KEYS.COMPLETED_LESSONS, done);
    }
  }

  function renderList() {
    const completed = getCompleted();
    const grid = document.getElementById("lessonGrid");
    grid.innerHTML = LESSONS.map((lesson, i) => `
      <div class="card lesson-card" data-index="${i}" tabindex="0" role="button" aria-label="Open lesson: ${lesson.title}">
        ${completed.includes(lesson.id) ? `<span class="lesson-done-badge" title="Completed">${icon("check-circle")}</span>` : ""}
        <span class="lesson-num">${String(i + 1).padStart(2, "0")} / ${String(LESSONS.length).padStart(2, "0")}</span>
        <h3>${lesson.title}</h3>
        <p>${lesson.summary}</p>
      </div>
    `).join("");

    grid.querySelectorAll(".lesson-card").forEach(card => {
      const open = () => openLesson(parseInt(card.dataset.index, 10));
      card.addEventListener("click", open);
      card.addEventListener("keypress", e => { if (e.key === "Enter") open(); });
    });
  }

  function openLesson(index) {
    currentIndex = index;
    const lesson = LESSONS[index];
    markComplete(lesson.id);

    document.getElementById("lessonGridWrap").classList.add("hidden");
    const detailWrap = document.getElementById("lessonDetailWrap");
    detailWrap.classList.remove("hidden");

    detailWrap.querySelector(".lesson-detail").innerHTML = `
      <span class="eyebrow">${icon(lesson.icon)} Lesson ${index + 1} of ${LESSONS.length}</span>
      <h2>${lesson.title}</h2>
      <p class="lesson-summary">${lesson.summary}</p>

      <div class="lesson-block">
        <h4>${icon("book-open")} Explanation</h4>
        <p>${lesson.explanation}</p>
      </div>

      <div class="lesson-block">
        <h4>${icon("target")} Real-World Example</h4>
        <p>${lesson.example}</p>
      </div>

      <div class="lesson-block warning">
        <h4>${icon("alert-triangle")} Warning Signs</h4>
        <ul>${lesson.warningSigns.map(s => `<li>${s}</li>`).join("")}</ul>
      </div>

      <div class="lesson-block protect">
        <h4>${icon("shield-check")} Protection Methods</h4>
        <ul>${lesson.protection.map(s => `<li>${s}</li>`).join("")}</ul>
      </div>

      <div class="takeaway-box">
        <strong>${icon("award")} Key Takeaway</strong>
        ${lesson.takeaway}
      </div>

      <div class="lesson-nav">
        <button class="btn btn-ghost" id="lessonBack">${icon("chevron-left")} All Lessons</button>
        <div style="display:flex; gap:10px;">
          <button class="btn btn-ghost" id="lessonPrev" ${index === 0 ? "disabled" : ""}>${icon("chevron-left")} Previous</button>
          <button class="btn btn-primary" id="lessonNext" ${index === LESSONS.length - 1 ? "disabled" : ""}>Next ${icon("chevron-right")}</button>
        </div>
      </div>
    `;

    document.getElementById("lessonBack").addEventListener("click", closeLesson);
    document.getElementById("lessonPrev").addEventListener("click", () => openLesson(index - 1));
    document.getElementById("lessonNext").addEventListener("click", () => openLesson(index + 1));

    detailWrap.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function closeLesson() {
    document.getElementById("lessonDetailWrap").classList.add("hidden");
    document.getElementById("lessonGridWrap").classList.remove("hidden");
    renderList(); // refresh completed badges
  }

  function init() {
    renderList();
  }

  return { init, renderList, openLesson };
})();
