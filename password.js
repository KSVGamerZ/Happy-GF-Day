const correctPassword = "2026-05-24";

function checkPassword() {
  const input = document.getElementById("passwordInput").value.trim();
  const error = document.getElementById("errorMsg");

  if (input === correctPassword) {
    window.location.href = "entry.html";
  } else {
    error.textContent = " oh mein gott bruh 💔";
  }
}
