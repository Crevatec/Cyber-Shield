/**
 * password.js
 * -----------------------------------------------------------------------
 * Analyzes a password entered by the user entirely in the browser.
 * Nothing here ever calls fetch/XHR or writes the password to
 * localStorage — it exists only in memory for as long as the input
 * field holds it, and is discarded the moment the user navigates away
 * or clears the field.
 * -----------------------------------------------------------------------
 */

const PasswordAnalyzer = (() => {
  // A small sample of extremely common passwords, used only to flag
  // obviously weak choices — this is not an exhaustive breach database.
  const COMMON_PASSWORDS = [
    "password", "123456", "123456789", "qwerty", "12345678", "111111",
    "1234567", "letmein", "welcome", "admin", "abc123", "password1",
    "iloveyou", "monkey", "dragon", "football", "sunshine", "princess"
  ];

  function analyze(pw) {
    const length = pw.length;
    const hasLower = /[a-z]/.test(pw);
    const hasUpper = /[A-Z]/.test(pw);
    const hasNumber = /[0-9]/.test(pw);
    const hasSymbol = /[^a-zA-Z0-9]/.test(pw);

    const varietyCount = [hasLower, hasUpper, hasNumber, hasSymbol].filter(Boolean).length;

    // Rough charset size for an entropy estimate (bits = length * log2(charset))
    let charset = 0;
    if (hasLower) charset += 26;
    if (hasUpper) charset += 26;
    if (hasNumber) charset += 10;
    if (hasSymbol) charset += 32;
    const entropy = length > 0 ? Math.round(length * Math.log2(Math.max(charset, 1))) : 0;

    const weaknesses = [];
    const lower = pw.toLowerCase();

    if (length > 0 && length < 8) weaknesses.push("Very short — under 8 characters is easy to brute-force.");
    if (length >= 8 && length < 12) weaknesses.push("Somewhat short — aim for 12+ characters for stronger protection.");
    if (COMMON_PASSWORDS.some(p => lower === p || lower.includes(p))) {
      weaknesses.push("Contains or matches an extremely common password found in leaked password lists.");
    }
    if (/^[a-zA-Z]+$/.test(pw) && length > 0) weaknesses.push("Uses letters only — adding numbers and symbols increases strength significantly.");
    if (/(.)\1{2,}/.test(pw)) weaknesses.push("Contains a repeated character run (e.g. 'aaa').");
    if (/0123|1234|2345|3456|4567|5678|6789|abcd|bcde|cdef|qwerty/i.test(pw)) {
      weaknesses.push("Contains a predictable sequence (like '1234' or 'qwerty').");
    }
    if (/(19|20)\d{2}$/.test(pw)) weaknesses.push("Ends in what looks like a year — a common and guessable pattern.");
    if (varietyCount <= 1 && length > 0) weaknesses.push("Uses only one character type — mixing types increases the search space attackers must try.");

    // Overall score 0–4 combining entropy and pattern penalties
    let score = 0;
    if (length === 0) {
      score = 0;
    } else {
      if (entropy >= 80) score = 4;
      else if (entropy >= 60) score = 3;
      else if (entropy >= 40) score = 2;
      else if (entropy >= 20) score = 1;
      else score = 0;

      // Heavy penalty for being a known common password regardless of entropy math
      if (COMMON_PASSWORDS.some(p => lower === p)) score = 0;
      if (weaknesses.length >= 3 && score > 1) score -= 1;
    }

    const LEVELS = [
      { label: "Very Weak", color: "var(--danger)" },
      { label: "Weak", color: "var(--danger)" },
      { label: "Fair", color: "var(--caution)" },
      { label: "Strong", color: "var(--safe)" },
      { label: "Excellent", color: "var(--safe)" }
    ];

    const suggestions = [];
    if (length < 12) suggestions.push("Use at least 12 characters — length is the single biggest factor in password strength.");
    if (!hasUpper) suggestions.push("Add at least one uppercase letter.");
    if (!hasLower) suggestions.push("Add at least one lowercase letter.");
    if (!hasNumber) suggestions.push("Add at least one number.");
    if (!hasSymbol) suggestions.push("Add at least one symbol (e.g. ! @ # $ %).");
    if (weaknesses.some(w => w.includes("sequence") || w.includes("common"))) {
      suggestions.push("Avoid dictionary words, names, and predictable sequences — consider a random passphrase of 4-5 unrelated words instead.");
    }
    suggestions.push("Store this password in a reputable password manager rather than memorizing or reusing it.");

    return { length, hasLower, hasUpper, hasNumber, hasSymbol, entropy, weaknesses, score, level: LEVELS[score], suggestions };
  }

  function render(pw) {
    const result = analyze(pw);
    const pct = pw.length === 0 ? 0 : (result.score / 4) * 100;

    const fill = document.getElementById("strengthFill");
    fill.style.width = `${pct}%`;
    fill.style.background = result.level.color;

    document.getElementById("strengthText").textContent = pw.length === 0 ? "No password entered" : result.level.label;
    document.getElementById("strengthText").style.color = pw.length === 0 ? "var(--text-muted)" : result.level.color;
    document.getElementById("entropyText").textContent = pw.length === 0 ? "" : `~${result.entropy} bits of estimated entropy`;

    const checks = [
      { ok: result.length >= 12, label: "At least 12 characters" },
      { ok: result.hasUpper, label: "Contains an uppercase letter" },
      { ok: result.hasLower, label: "Contains a lowercase letter" },
      { ok: result.hasNumber, label: "Contains a number" },
      { ok: result.hasSymbol, label: "Contains a symbol" }
    ];
    document.getElementById("checkList").innerHTML = checks.map(c => `
      <div class="check-item ${c.ok ? "met" : ""}">${icon(c.ok ? "check" : "x")} ${c.label}</div>
    `).join("");

    const weaknessBox = document.getElementById("weaknessBox");
    if (pw.length === 0) {
      weaknessBox.innerHTML = "";
    } else if (result.weaknesses.length === 0) {
      weaknessBox.innerHTML = `<div class="check-item met">${icon("check-circle")} No common weaknesses detected.</div>`;
    } else {
      weaknessBox.innerHTML = `<h4 style="font-size:0.8rem; text-transform:uppercase; letter-spacing:0.05em; color:var(--caution); margin-bottom:10px;">Weaknesses Found</h4>
        <ul>${result.weaknesses.map(w => `<li>${w}</li>`).join("")}</ul>`;
    }

    document.getElementById("suggestionsBox").innerHTML = pw.length === 0 ? "" : `
      <h4 style="font-size:0.8rem; text-transform:uppercase; letter-spacing:0.05em; color:var(--brand); margin-bottom:10px;">Suggestions</h4>
      <ul>${result.suggestions.map(s => `<li>${s}</li>`).join("")}</ul>
    `;
  }

  function init() {
    const input = document.getElementById("passwordInput");
    const toggle = document.getElementById("togglePasswordVisibility");

    input.addEventListener("input", () => render(input.value));

    toggle.addEventListener("click", () => {
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      toggle.innerHTML = icon(showing ? "eye" : "eye-off");
      input.focus();
    });

    render("");
  }

  return { init };
})();
