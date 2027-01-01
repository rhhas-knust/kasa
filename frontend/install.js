// Putting Kasa on the phone's home screen, like any other app.
(() => {
  const DISMISSED = "kasa_install_later";
  const installed = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const strip = document.getElementById("installStrip");
  const box = document.getElementById("installBox");
  const steps = document.getElementById("installSteps");
  const button = document.getElementById("installBtn");
  let prompt = null; // Chrome, Edge and Samsung Internet give us this when Kasa can be installed

  const later = () => { try { return localStorage.getItem(DISMISSED); } catch { return null; } };

  function show() {
    const done = installed();
    box.hidden = done;
    button.hidden = !prompt;
    steps.hidden = Boolean(prompt);
    strip.hidden = done || Boolean(later()) || !(prompt || apple);
    document.getElementById("stripInstallBtn").textContent = prompt ? "Install" : "Show me";
  }

  steps.innerHTML = apple
    ? `<p>To put Kasa on your iPhone or iPad:</p>
       <ol><li>Sign in with Google here first, so your progress is backed up.</li><li>Tap the <strong>Share</strong> button in your browser.</li><li>Tap <strong>Add to Home Screen</strong>, then <strong>Add</strong>.</li><li>Open Kasa from your Home Screen and sign in again.</li></ol>`
    : `<p>To put Kasa on your phone, open your browser's menu and tap <strong>Install app</strong> or <strong>Add to Home screen</strong>. If you do not see it, open Kasa in Chrome.</p>`;

  async function install() {
    if (!prompt) { document.getElementById("openSettingsBtn").click(); box.scrollIntoView({ block: "nearest" }); return; }
    const asked = prompt;
    prompt = null; // the browser lets us ask only once
    asked.prompt();
    await asked.userChoice.catch(() => {});
    show();
  }

  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); prompt = e; show(); });
  addEventListener("appinstalled", () => { prompt = null; strip.hidden = true; box.hidden = true; showToast("Kasa is on your phone now."); });
  button.addEventListener("click", install);
  document.getElementById("stripInstallBtn").addEventListener("click", install);
  document.getElementById("stripLaterBtn").addEventListener("click", () => {
    try { localStorage.setItem(DISMISSED, "1"); } catch {}
    strip.hidden = true;
  });
  show();
})();
