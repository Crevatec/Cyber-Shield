/**
 * phishing.js
 * -----------------------------------------------------------------------
 * Interactive phishing simulator. All emails in data.js are entirely
 * fictional — no real links, no credential collection, nothing that
 * could actually harm a user. The user classifies each message as
 * Legitimate / Suspicious / Phishing, then sees why that classification
 * is correct.
 * -----------------------------------------------------------------------
 */

const Phishing = (() => {
  let index = 0;
  let correct = 0;
  let answered = false;

  const VERDICT_LABEL = {
    legitimate: "Legitimate",
    suspicious: "Suspicious",
    phishing: "Phishing"
  };
  const VERDICT_PILL_CLASS = {
    legitimate: "pill-safe",
    suspicious: "pill-caution",
    phishing: "pill-danger"
  };

  function reset() {
    index = 0;
    correct = 0;
    answered = false;
    render();
  }

  function render() {
    document.getElementById("simFinal").classList.add("hidden");
    document.getElementById("simActive").classList.remove("hidden");

    const scenario = PHISHING_SCENARIOS[index];
    document.getElementById("simProgressText").textContent =
      `Email ${index + 1} of ${PHISHING_SCENARIOS.length}`;
    document.getElementById("simScoreText").textContent = `Correct so far: ${correct}`;

    document.getElementById("simFrom").textContent = scenario.from;
    document.getElementById("simSubject").textContent = scenario.subject;
    document.getElementById("simBody").textContent = scenario.body;

    document.getElementById("simFeedback").classList.add("hidden");
    document.getElementById("simFeedback").innerHTML = "";

    const choiceWrap = document.getElementById("simChoices");
    choiceWrap.classList.remove("hidden");
    answered = false;
  }

  function submitVerdict(choice) {
    if (answered) return;
    answered = true;

    const scenario = PHISHING_SCENARIOS[index];
    const isCorrect = choice === scenario.verdict;
    if (isCorrect) correct++;

    document.getElementById("simChoices").classList.add("hidden");

    const feedback = document.getElementById("simFeedback");
    feedback.classList.remove("hidden");
    feedback.className = `sim-feedback ${isCorrect ? "result-correct" : "result-incorrect"}`;
    feedback.innerHTML = `
      <div class="feedback-heading">
        ${icon(isCorrect ? "check-circle" : "x-circle")}
        <h4>${isCorrect ? "Correct!" : "Not quite."}</h4>
        <span class="pill ${VERDICT_PILL_CLASS[scenario.verdict]}">${VERDICT_LABEL[scenario.verdict]}</span>
      </div>
      <p style="margin-bottom:14px; color:var(--text-secondary); font-size:0.9rem;">
        This message is actually <strong>${VERDICT_LABEL[scenario.verdict].toLowerCase()}</strong>.
        ${!isCorrect ? `You classified it as ${VERDICT_LABEL[choice].toLowerCase()}.` : ""}
      </p>
      <h4 style="font-size:0.85rem; text-transform:uppercase; letter-spacing:0.05em; color:var(--brand); margin-bottom:8px;">What to look for</h4>
      <ul>${scenario.signs.map(s => `<li>${s}</li>`).join("")}</ul>
      <h4 style="font-size:0.85rem; text-transform:uppercase; letter-spacing:0.05em; color:var(--brand); margin-bottom:8px;">Why it matters</h4>
      <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:20px;">${scenario.danger}</p>
      <button class="btn btn-primary" id="simNextBtn">
        ${index === PHISHING_SCENARIOS.length - 1 ? "See Results" : "Next Email"} ${icon("chevron-right")}
      </button>
    `;

    document.getElementById("simNextBtn").addEventListener("click", () => {
      if (index === PHISHING_SCENARIOS.length - 1) {
        finish();
      } else {
        index++;
        render();
      }
    });
  }

  function finish() {
    const total = PHISHING_SCENARIOS.length;
    const pct = Math.round((correct / total) * 100);

    Store.set(STORAGE_KEYS.PHISHING_STATS, { correct, total, pct, date: new Date().toISOString() });

    document.getElementById("simActive").classList.add("hidden");
    const final = document.getElementById("simFinal");
    final.classList.remove("hidden");
    final.innerHTML = `
      <div class="sim-result-final">
        ${icon("shield-check", "")}
        <h3 style="margin-top:14px;">Simulation Complete</h3>
        <div class="big-score">${correct}/${total}</div>
        <p style="color:var(--text-secondary); margin-bottom:26px;">You correctly identified ${pct}% of the sample messages.</p>
        <button class="btn btn-primary" id="simRestartBtn">${icon("refresh-cw")} Run Simulation Again</button>
      </div>
    `;
    document.getElementById("simRestartBtn").addEventListener("click", reset);
  }

  function init() {
    document.querySelectorAll(".verdict-choices button").forEach(btn => {
      btn.addEventListener("click", () => submitVerdict(btn.dataset.verdict));
    });
    render();
  }

  return { init, reset };
})();
