const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".tab-panel");
const toast = document.getElementById("toast");
let toastTimer;

function showTab(id) {
  tabs.forEach((tab) => tab.classList.toggle("on", tab.dataset.tab === id));
  panels.forEach((panel) => panel.classList.toggle("hidden", panel.id !== id));
  history.replaceState(null, "", `#${id}`);
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => showTab(tab.dataset.tab));
});

const start = (location.hash || "#pravilo").slice(1);
if (document.getElementById(start)) showTab(start);

function flash(text) {
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 1400);
}

document.querySelectorAll(".phrase").forEach((btn) => {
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
