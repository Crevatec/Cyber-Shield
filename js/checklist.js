/**
 * checklist.js
 * -----------------------------------------------------------------------
 * Interactive checklist of practical security recommendations. State
 * (which items are checked) persists in localStorage so it survives a
 * page reload, and feeds the Dashboard's overall awareness score.
 * -----------------------------------------------------------------------
 */

const Checklist = (() => {
  function getDone() {
    return Store.get(STORAGE_KEYS.CHECKLIST_DONE, []);
  }

  function toggle(id) {
    let done = getDone();
    if (done.includes(id)) {
      done = done.filter(x => x !== id);
    } else {
      done.push(id);
    }
    Store.set(STORAGE_KEYS.CHECKLIST_DONE, done);
    render();
  }

  function render() {
    const done = getDone();
    const list = document.getElementById("checklistItems");
    list.innerHTML = CHECKLIST_ITEMS.map(item => {
      const isDone = done.includes(item.id);
      return `
        <div class="checklist-item ${isDone ? "done" : ""}" data-id="${item.id}" role="checkbox" aria-checked="${isDone}" tabindex="0">
          <span class="check-box">${icon("check")}</span>
          <span class="label">${item.label}</span>
        </div>
      `;
    }).join("");

    document.getElementById("checklistFraction").textContent = `${done.length} / ${CHECKLIST_ITEMS.length} completed`;

    list.querySelectorAll(".checklist-item").forEach(el => {
      const handler = () => toggle(el.dataset.id);
      el.addEventListener("click", handler);
      el.addEventListener("keypress", e => { if (e.key === "Enter") handler(); });
    });
  }

  function init() {
    render();
  }

  return { init, render, getDone };
})();
