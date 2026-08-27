/**
 * dashboard.js
 * -----------------------------------------------------------------------
 * Reads progress data written by the other modules (lessons, quiz,
 * phishing simulator, checklist) out of localStorage and combines it
 * into a single overall "security awareness score". This module never
 * writes progress itself — it only aggregates and displays it.
 * -----------------------------------------------------------------------
 */

const Dashboard = (() => {
  function computeAwarenessScore({ lessonsPct, quizPct, phishingPct, checklistPct }) {
    return Math.round((lessonsPct + quizPct + phishingPct + checklistPct) / 4);
  }

  function awarenessDescription(score) {
    if (score >= 85) return "Outstanding awareness. You're applying security best practices consistently across every area covered.";
    if (score >= 60) return "Solid progress. Keep working through the remaining lessons, quiz questions, and checklist items to sharpen your awareness further.";
    if (score >= 30) return "You're getting started. Complete more lessons and the quiz to build a stronger security foundation.";
    return "Just getting started — explore the Learning Center, take the quiz, and try the phishing simulator to build your score.";
  }

  function render() {
    const completedLessons = Store.get(STORAGE_KEYS.COMPLETED_LESSONS, []);
    const quizBest = Store.get(STORAGE_KEYS.QUIZ_BEST, null);
    const phishingStats = Store.get(STORAGE_KEYS.PHISHING_STATS, null);
    const checklistDone = Store.get(STORAGE_KEYS.CHECKLIST_DONE, []);

    const lessonsPct = Math.round((completedLessons.length / LESSONS.length) * 100);
    const quizPct = quizBest ? quizBest.pct : 0;
    const phishingPct = phishingStats ? phishingStats.pct : 0;
    const checklistPct = Math.round((checklistDone.length / CHECKLIST_ITEMS.length) * 100);

    const overall = computeAwarenessScore({ lessonsPct, quizPct, phishingPct, checklistPct });

    document.getElementById("dashLessonsNum").textContent = `${completedLessons.length}/${LESSONS.length}`;
    document.getElementById("dashLessonsBar").style.width = `${lessonsPct}%`;

    document.getElementById("dashQuizNum").textContent = quizBest ? `${quizBest.pct}%` : "—";
    document.getElementById("dashQuizSub").textContent = quizBest
      ? `Best: ${quizBest.score}/${quizBest.total} (${quizBest.classification})`
      : "Not attempted yet";

    document.getElementById("dashPhishingNum").textContent = phishingStats ? `${phishingStats.pct}%` : "—";
    document.getElementById("dashPhishingSub").textContent = phishingStats
      ? `${phishingStats.correct}/${phishingStats.total} identified correctly`
      : "Not attempted yet";

    document.getElementById("dashChecklistNum").textContent = `${checklistDone.length}/${CHECKLIST_ITEMS.length}`;
    document.getElementById("dashChecklistBar").style.width = `${checklistPct}%`;

    document.getElementById("awarenessScoreNum").textContent = `${overall}%`;
    document.getElementById("awarenessScoreDesc").textContent = awarenessDescription(overall);
  }

  function resetProgress() {
    if (!confirm("This will clear all lesson progress, quiz history, phishing results, and checklist items. Continue?")) return;
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
    render();
    Lessons.renderList();
    Checklist.render();
    Phishing.reset();
    alert("Progress has been reset.");
  }

  function init() {
    document.getElementById("resetProgressBtn").addEventListener("click", resetProgress);
    render();
  }

  return { init, render };
})();
