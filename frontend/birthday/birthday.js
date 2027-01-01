// A birthday greeting, shown each time Kasa is opened on one day only. Safe to delete afterwards:
// this folder, its <script> in index.html and its two lines in sw.js.
(() => {
  const now = new Date();
  if (now.getFullYear() !== 2027 || now.getMonth() !== 0 || now.getDate() !== 1) return;
  try {
    if (sessionStorage.getItem("kasa_birthday")) return; // already seen since Kasa was opened
  } catch {}

  const CONFETTI = ["#ffb627", "#c9402b", "#fff8e7", "#1f5fa8", "#e7d5a0"];
  const hat = (colour) => `<svg class="bd-hat" viewBox="0 0 40 44" aria-hidden="true"><path d="M20 4 36 42H4z" fill="${colour}"/><path d="M14 19h12l3 7H11z" fill="#fff8e7"/><circle cx="20" cy="5" r="5" fill="#fff8e7"/></svg>`;
  const guests = ["Auntie Esi", "Kofi", "Grace", "Ama", "Mr Mensah"]
    .map((name, i) => `<span class="bd-guest">${hat(["#1f5fa8", "#c9402b", "#c9402b", "#ffb627", "#ffb627"][i])}${personSVG(PEOPLE.find((p) => p.name === name))}</span>`).join("");
  const candle = (x) => `<path d="M${x - 5} 44h10v36h-10z" fill="#fff8e7"/><path d="M${x - 5} 52l10-5v8l-10 5zM${x - 5} 67l10-5v8l-10 5z" fill="#c9402b"/><path class="bd-flame" d="M${x} 16c9 12 9 24 0 25-9-1-9-13 0-25z" fill="#ffb627"/><path class="bd-smoke" d="M${x} 40c-6-8 6-12 0-22" fill="none" stroke="#e7d5a0" stroke-width="3" stroke-linecap="round"/>`;
  const cake = `<svg class="bd-cake" viewBox="0 0 240 210" aria-hidden="true">${[80, 120, 160].map(candle).join("")}
    <path d="M52 92c0-10 6-14 14-14h108c8 0 14 4 14 14v40H52z" fill="#c9402b"/><path d="M52 94c0-12 6-16 14-16h108c8 0 14 4 14 16v6c-9 14-20 14-28 0-8 16-20 16-27 0-8 14-20 14-27 0-8 16-20 16-27 0-8 14-19 14-27 0z" fill="#fff8e7"/>
    <path d="M28 134h184v56H28z" fill="#ffb627"/><path d="M28 134h184v10c-10 14-21 14-31 0-10 16-21 16-31 0-10 14-20 14-30 0-10 16-20 16-30 0-10 14-21 14-31 0-10 14-21 14-31 0z" fill="#fff8e7"/>
    <g fill="#c9402b"><circle cx="58" cy="172" r="6"/><circle cx="99" cy="172" r="6"/><circle cx="141" cy="172" r="6"/><circle cx="182" cy="172" r="6"/></g><path d="M10 190h220l-10 14H20z" fill="#e7d5a0"/></svg>`;

  const screen = document.createElement("div");
  screen.className = "birthday";
  screen.setAttribute("role", "dialog");
  screen.setAttribute("aria-modal", "true");
  screen.setAttribute("aria-labelledby", "bdTitle");
  screen.innerHTML = `
    <style>
      .birthday { position: fixed; inset: 0; z-index: 200; display: flex; flex-direction: column; align-items: center; overflow: hidden auto; overflow-x: clip; background: var(--field); color: var(--white); text-align: center; }
      .birthday.going { opacity: 0; transition: opacity .3s ease-out; }
      .bd-close { position: absolute; top: calc(12px + var(--safe-t)); right: 14px; z-index: 2; background: var(--deep); color: var(--white); }
      .birthday :focus-visible { outline-color: var(--white); }
      .bd-words { padding: calc(64px + var(--safe-t)) 24px 0; }
      .bd-words h1 { font-size: clamp(34px, 11.5vw, 68px); line-height: 1; font-weight: 800; }
      .bd-words p { max-width: 20em; margin: 12px auto 0; font-size: 21px; line-height: 1.35; }
      .bd-cake { flex: 0 1 auto; width: min(66vw, 290px); min-height: 130px; max-height: 38vh; margin: auto 0 0; }
      .bd-flame { transform-box: fill-box; transform-origin: 50% 100%; animation: bd-flicker .5s ease-in-out infinite alternate; }
      .bd-smoke { opacity: 0; }
      .blown .bd-flame { display: none; }
      .blown .bd-smoke { animation: bd-smoke 1.8s ease-out; }
      .bd-guests { display: flex; justify-content: center; width: 100%; max-width: 620px; margin-top: 8px; padding: 26px 6px 0; }
      .bd-guest { position: relative; flex: 1; min-width: 0; margin: 0 -7px; }
      .bd-guest .person { display: block; width: 100%; height: auto; }
      .bd-hat { position: absolute; left: 31%; top: -23%; z-index: 1; width: 38%; }
      .bd-guest:nth-child(even) .bd-hat { top: -4%; }
      .blown .bd-guest { animation: bd-jump .45s ease-in-out 6 alternate; }
      .blown .bd-guest:nth-child(even) { animation-delay: .2s; }
      .bd-foot { position: relative; z-index: 1; flex: none; display: grid; gap: 10px; width: 100%; padding: 16px 18px calc(18px + var(--safe-b)); background: var(--cream); }
      .bd-foot .btn { width: 100%; max-width: 480px; margin: 0 auto; }
      .bd-bit { position: fixed; top: -24px; z-index: 1; width: 10px; height: 16px; border-radius: 2px; pointer-events: none; animation: bd-fall linear both; }
      @keyframes bd-flicker { to { transform: scale(.88, 1.1); } }
      @keyframes bd-smoke { 20% { opacity: .9; } to { opacity: 0; transform: translateY(-14px); } }
      @keyframes bd-jump { to { transform: translateY(-12px); } }
      @keyframes bd-fall { to { transform: translate(var(--drift), 110vh) rotate(var(--turn)); } }
      @media (max-height: 700px) { .bd-words { padding-top: calc(58px + var(--safe-t)); } .bd-words h1 { font-size: 32px; } .bd-words p { margin-top: 6px; font-size: 18px; } .bd-cake { min-height: 100px; } .bd-guests { max-width: 340px; } .blown .bd-foot { grid-template-columns: 1fr 1fr; } .blown .bd-foot .btn { padding-inline: 8px; font-size: 18px; } }
      @media (prefers-reduced-motion: reduce) { .birthday *, .bd-bit { animation: none !important; } .bd-bit { display: none; } }
    </style>
    <button type="button" class="round-btn bd-close" aria-label="Close"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg></button>
    <div class="bd-words" aria-live="polite"><h1 id="bdTitle">Happy birthday<br>Mummy!</h1><p id="bdText">Today is your day. Make a wish, then blow out the candles.</p></div>
    ${cake}
    <div class="bd-guests">${guests}</div>
    <div class="bd-foot"><button type="button" class="btn btn-primary" id="bdMain">Blow out the candles</button><button type="button" class="btn" id="bdAgain" hidden>Hear it again</button></div>`;

  const song = new Audio("birthday/birthday.mp3");
  song.preload = "auto";
  const main = screen.querySelector("#bdMain");
  const again = screen.querySelector("#bdAgain");
  const play = () => { song.currentTime = 0; song.play().catch(() => {}); };

  function throwConfetti() {
    for (let i = 0; i < 70; i++) {
      const bit = document.createElement("i");
      bit.className = "bd-bit";
      bit.style.cssText = `left:${Math.random() * 100}%;background:${CONFETTI[i % CONFETTI.length]};--drift:${Math.random() * 120 - 60}px;--turn:${Math.random() * 1400 - 700}deg;animation-duration:${3 + Math.random() * 3}s;animation-delay:${Math.random() * 2.5}s`;
      bit.addEventListener("animationend", () => bit.remove());
      screen.append(bit);
    }
  }

  function close() {
    try { sessionStorage.setItem("kasa_birthday", "1"); } catch {}
    song.pause();
    document.removeEventListener("keydown", onKey);
    document.querySelector(".app-shell").inert = false;
    screen.classList.add("going");
    setTimeout(() => screen.remove(), 300);
  }
  const onKey = (e) => { if (e.key === "Escape") close(); };

  main.addEventListener("click", () => {
    if (screen.classList.contains("blown")) { close(); return; }
    screen.classList.add("blown");
    screen.querySelector("#bdText").textContent = "Hooray! We are all so happy for you. Have a wonderful day!";
    main.textContent = "Open Kasa";
    again.hidden = false;
    play();
    throwConfetti();
  });
  again.addEventListener("click", () => { play(); throwConfetti(); });
  screen.querySelector(".bd-close").addEventListener("click", close);
  document.addEventListener("keydown", onKey);
  document.querySelector(".app-shell").inert = true;
  document.body.append(screen);
  main.focus({ preventScroll: true });
})();
