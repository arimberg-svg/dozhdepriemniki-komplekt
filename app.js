const toast = document.getElementById("toast");
let toastTimer;

function flash(text) {
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 1400);
}

document.querySelectorAll(".phrase, .sku").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const text = btn.dataset.copy || btn.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      flash("Скопировано");
    } catch {
      flash("Не скопировалось — выделите текст");
    }
  });
});
