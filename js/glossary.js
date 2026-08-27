/**
 * glossary.js
 * -----------------------------------------------------------------------
 * Renders a searchable list of security terms from data.js. Filtering
 * happens entirely client-side against the term name and definition.
 * -----------------------------------------------------------------------
 */

const Glossary = (() => {
  function render(filter = "") {
    const q = filter.trim().toLowerCase();
    const results = GLOSSARY_TERMS.filter(t =>
      t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q)
    );

    const grid = document.getElementById("glossaryGrid");
    if (results.length === 0) {
      grid.innerHTML = `<div class="glossary-empty">No terms match "${filter}".</div>`;
      return;
    }

    grid.innerHTML = results.map(t => `
      <div class="card glossary-card">
        <h4>${t.term}</h4>
        <p>${t.definition}</p>
      </div>
    `).join("");
  }

  function init() {
    const input = document.getElementById("glossarySearch");
    input.addEventListener("input", () => render(input.value));
    render("");
  }

  return { init, render };
})();
