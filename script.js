const form = document.getElementById("pwdForm");
const pwdInput = document.getElementById("pwd");
const statusEl = document.getElementById("status");
const transitionEl = document.getElementById("transition");

// Mot de passe attendu (tolérant : casse + espaces)
function normalize(str) {
  return (str || "").trim().toLowerCase();
}

const EXPECTED = "disney";

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const value = normalize(pwdInput.value);

  if (value !== EXPECTED) {
    statusEl.textContent = "Non 🙂 essaie encore.";
    pwdInput.focus();
    pwdInput.select();
    return;
  }

  statusEl.textContent = "Oui. ♥";
  transitionEl.classList.add("show");

  // Petite pause pour laisser la transition visible
  setTimeout(() => {
    window.location.href = "./page2.html";
  }, 900);
});
