/**
 * quiz.js
 * -----------------------------------------------------------------------
 * Drives the multiple-choice quiz: one question at a time, immediate
 * feedback with an explanation, then a final results screen with a
 * performance classification and a full review of every answer.
 * -----------------------------------------------------------------------
 */

const Quiz = (() => {
  let order = [];
  let current = 0;
  let score = 0;
  let answered = false;
  let responses = []; // { questionIndex, chosen, isCorrect }

  function shuffledIndexes(n) {
    const arr = Array.from({ length: n }, (_, i) => i);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function start() {
    order = shuffledIndexes(QUIZ_QUESTIONS.length);
    current = 0;
    score = 0;
    responses = [];
    document.getElementById("quizResults").classList.add("hidden");
    document.getElementById("quizActive").classList.remove("hidden");
    renderQuestion();
  }

  function renderQuestion() {
    answered = false;
    const qIndex = order[current];
    const q = QUIZ_QUESTIONS[qIndex];

    document.getElementById("quizProgressText").textContent = `Question ${current + 1} of ${QUIZ_QUESTIONS.length}`;
    document.getElementById("quizScoreText").textContent = `Score: ${score}`;
    document.getElementById("quizProgressFill").style.width = `${(current / QUIZ_QUESTIONS.length) * 100}%`;

    const card = document.getElementById("quizQuestionCard");
    const letters = ["A", "B", "C", "D"];
    card.innerHTML = `
      <h3>${q.question}</h3>
      <div class="quiz-options">
        ${q.options.map((opt, i) => `
          <button class="quiz-option" data-i="${i}">
            <span class="opt-letter">${letters[i]}</span>
            <span>${opt}</span>
          </button>
        `).join("")}
      </div>
      <div class="quiz-explain hidden" id="quizExplain"></div>
      <button class="btn btn-primary hidden" id="quizNextBtn">
        ${current === QUIZ_QUESTIONS.length - 1 ? "See Results" : "Next Question"} ${icon("chevron-right")}
      </button>
    `;

    card.querySelectorAll(".quiz-option").forEach(btn => {
      btn.addEventListener("click", () => selectAnswer(qIndex, parseInt(btn.dataset.i, 10)));
    });
  }

  function selectAnswer(qIndex, chosenIndex) {
    if (answered) return;
    answered = true;

    const q = QUIZ_QUESTIONS[qIndex];
    const isCorrect = chosenIndex === q.correct;
    if (isCorrect) score++;
    responses.push({ qIndex, chosen: chosenIndex, isCorrect });

    document.querySelectorAll(".quiz-option").forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.correct) btn.classList.add("correct");
      else if (i === chosenIndex) btn.classList.add("incorrect");
    });

    const explain = document.getElementById("quizExplain");
    explain.classList.remove("hidden");
    explain.innerHTML = `<strong>${isCorrect ? "Correct — " : "Incorrect — "}</strong>${q.explanation}`;

    document.getElementById("quizNextBtn").classList.remove("hidden");
    document.getElementById("quizNextBtn").addEventListener("click", next);
  }

  function next() {
    if (current === QUIZ_QUESTIONS.length - 1) {
      finish();
    } else {
      current++;
      renderQuestion();
    }
  }

  function classify(pct) {
    if (pct >= 90) return { label: "Excellent", color: "var(--safe)" };
    if (pct >= 70) return { label: "Good", color: "var(--safe)" };
    if (pct >= 50) return { label: "Needs Improvement", color: "var(--caution)" };
    return { label: "Beginner", color: "var(--danger)" };
  }

  function finish() {
    const total = QUIZ_QUESTIONS.length;
    const pct = Math.round((score / total) * 100);
    const classification = classify(pct);

    const prevBest = Store.get(STORAGE_KEYS.QUIZ_BEST, null);
    const result = { score, total, pct, classification: classification.label, date: new Date().toISOString() };
    Store.set(STORAGE_KEYS.QUIZ_LAST, result);
    if (!prevBest || pct > prevBest.pct) Store.set(STORAGE_KEYS.QUIZ_BEST, result);

    document.getElementById("quizActive").classList.add("hidden");
    const results = document.getElementById("quizResults");
    results.classList.remove("hidden");

    results.innerHTML = `
      <div class="quiz-results">
        ${icon("award")}
        <h2 style="margin:14px 0 4px;">Quiz Complete</h2>
        <div class="classification" style="color:${classification.color};">${classification.label}</div>
        <div class="score-fraction">${score} / ${total} correct (${pct}%)</div>
        <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
          <button class="btn btn-primary" id="quizRetakeBtn">${icon("refresh-cw")} Retake Quiz</button>
          <button class="btn btn-ghost" id="quizReviewToggle">Review Answers</button>
        </div>
        <div class="quiz-review hidden" id="quizReviewList"></div>
      </div>
    `;

    document.getElementById("quizRetakeBtn").addEventListener("click", start);
    document.getElementById("quizReviewToggle").addEventListener("click", () => {
      const list = document.getElementById("quizReviewList");
      list.classList.toggle("hidden");
      if (!list.dataset.rendered) {
        list.innerHTML = responses.map(r => {
          const q = QUIZ_QUESTIONS[r.qIndex];
          return `
            <div class="quiz-review-item">
              <div class="q-text">${r.isCorrect ? icon("check-circle") : icon("x-circle")} ${q.question}</div>
              <div class="a-text">Correct answer: ${q.options[q.correct]}</div>
              <div class="a-text" style="margin-top:6px;">${q.explanation}</div>
            </div>
          `;
        }).join("");
        list.dataset.rendered = "true";
      }
    });
  }

  function init() {
    document.getElementById("quizStartBtn").addEventListener("click", start);
    document.getElementById("quizRestartTopBtn").addEventListener("click", start);
  }

  return { init };
})();
