// Drawings for Kasa: the people learners talk to, and the places along the road.
// Classic script, loaded after course.js. Everything is plain SVG so it works offline.

// One person for each conversation, in the same order as TALKS. The first eight are also one for each level.
const PEOPLE = [
  { name: "Grace", role: "Your neighbour", skin: "#7a4a2e", top: "#1f5fa8", wrap: "#ffb627" },
  { name: "Mr Ofori", role: "Sells tomatoes", skin: "#5d3823", top: "#c9402b" },
  { name: "Dr Owusu", role: "The doctor", skin: "#6b4029", top: "#e8eef4", glasses: true },
  { name: "Linda", role: "Hill Clinic", skin: "#8a5636", top: "#ffb627", wrap: "#1f5fa8" },
  { name: "Mr Addo", role: "Hotel manager", skin: "#4e2f1e", top: "#1d2b3a" },
  { name: "Mrs Boateng", role: "The bank", skin: "#6b4029", top: "#2f8f5b", wrap: "#c9402b", glasses: true },
  { name: "Officer Clark", role: "The airport", skin: "#e0b08c", top: "#1d2b3a", hair: "#6a4a2c" },
  { name: "David", role: "Your landlord", skin: "#c98e66", top: "#8a5a34" },
  { name: "Auntie Esi", role: "Passes your shop", skin: "#7a4a2e", top: "#c9402b", wrap: "#2c7a7b" },
  { name: "Kofi", role: "A schoolboy", skin: "#5d3823", top: "#f0b429", child: true },
  { name: "Ama", role: "A schoolgirl", skin: "#7a4a2e", top: "#1f5fa8", child: true, bunches: true },
  { name: "Mr Mensah", role: "A customer", skin: "#4e2f1e", top: "#2c7a7b", hair: "#8d8d8d", glasses: true },
  { name: "Your daughter", role: "Home from school", skin: "#6b4029", top: "#c9402b", child: true, bunches: true },
  { name: "Your son", role: "At home", skin: "#6b4029", top: "#1f5fa8", child: true },
  { name: "Miss Asante", role: "The MP's office", skin: "#8a5636", top: "#1d2b3a", bunches: true, glasses: true },
  { name: "The MP", role: "At a town meeting", skin: "#5d3823", top: "#e8eef4", hair: "#5a5a5a" }
];

const LEVEL_PLACES = ["home", "market", "clinic", "phone", "work", "bank", "bus", "home"];

function personSVG(p) {
  const head = p.wrap
    ? `<path d="M27 47C22 22 38 8 60 8s38 14 33 39C82 34 38 34 27 47z" fill="${p.wrap}"/><path d="M78 14c8-12 24-8 20 4-3 8-14 8-20 4z" fill="${p.wrap}"/>`
    : `<path d="M31 46C27 22 42 14 60 14s33 8 29 32C82 34 38 34 31 46z" fill="${p.hair || "#22160f"}"/>`;
  const bunches = p.bunches ? `<circle cx="29" cy="25" r="12" fill="#22160f"/><circle cx="91" cy="25" r="12" fill="#22160f"/>` : "";
  const glasses = p.glasses ? '<g fill="none" stroke="#1c1512" stroke-width="2.5"><circle cx="49" cy="52" r="8"/><circle cx="71" cy="52" r="8"/><path d="M57 52h6"/></g>' : "";
  return `<svg class="person" viewBox="0 0 120 120" aria-hidden="true"><g${p.child ? ' transform="translate(9 18) scale(.85)"' : ""}>${bunches}<path d="M10 120c2-26 22-36 50-36s48 10 50 36z" fill="${p.top}"/><path d="M50 72h20v16c-4 7-16 7-20 0z" fill="${p.skin}"/><path d="M50 78c6 5 14 5 20 0v4c-6 5-14 5-20 0z" opacity=".18"/><ellipse cx="60" cy="51" rx="29" ry="32" fill="${p.skin}"/><circle cx="49" cy="52" r="3" fill="#1c1512"/><circle cx="71" cy="52" r="3" fill="#1c1512"/><path d="M49 65q11 10 22 0" fill="none" stroke="#1c1512" stroke-width="3" stroke-linecap="round"/>${head}${glasses}</g></svg>`;
}

const PLACES = {
  home: '<path d="M12 46 50 14l38 32v44H12z" fill="#fff3d6"/><path d="M4 50 50 10l46 40-7 7-39-34-39 34z" fill="#b8432f"/><path d="M42 90V62h18v28z" fill="#2c5d8a"/><path d="M20 58h14v14H20zM68 58h14v14H68z" fill="#8cc4d8"/>',
  market: '<path d="M12 40h76v50H12z" fill="#fff3d6"/><path d="M6 20h88l-4 24H10z" fill="#fff"/><path d="M6 20h15l-1 24H10zM36 20h15v24H36zM66 20h14l-1 24H66z" fill="#d8472f"/><path d="M8 62h84v28H8z" fill="#8a5a34"/><g fill="#d8472f"><circle cx="22" cy="58" r="7"/><circle cx="36" cy="58" r="7"/><circle cx="29" cy="49" r="7"/></g><path d="M56 60c4-10 24-10 30 0z" fill="#f0b429"/>',
  clinic: '<path d="M10 26h80v64H10z" fill="#fff"/><path d="M6 20h88v10H6z" fill="#2c7a7b"/><path d="M44 36h12v9h9v12h-9v9H44v-9h-9V45h9z" fill="#c8372d"/><path d="M40 72h20v18H40z" fill="#2c5d8a"/><path d="M16 40h12v14H16zM72 40h12v14H72z" fill="#8cc4d8"/>',
  phone: '<rect x="26" y="4" width="48" height="86" rx="9" fill="#1d2b3a"/><rect x="31" y="13" width="38" height="62" fill="#8cc4d8"/><circle cx="50" cy="82" r="4" fill="#fff"/><path d="M36 26h28v18H48l-7 7v-7h-5z" fill="#fff"/>',
  work: '<path d="M18 10h44v80H18z" fill="#e8d9b8"/><path d="M62 36h24v54H62z" fill="#b99a66"/><path d="M25 18h10v10H25zM45 18h10v10H45zM25 36h10v10H25zM45 36h10v10H45zM25 54h10v10H25zM45 54h10v10H45zM69 46h10v10H69zM69 64h10v10H69zM34 72h12v18H34z" fill="#2c5d8a"/>',
  bank: '<path d="M50 8 94 32H6z" fill="#e8d9b8"/><path d="M10 34h80v8H10zM6 82h88v8H6z" fill="#b99a66"/><path d="M16 42h10v40H16zM36 42h10v40H36zM55 42h10v40H55zM75 42h10v40H75z" fill="#fff3d6"/><circle cx="50" cy="23" r="5" fill="#b8432f"/>',
  bus: '<rect x="6" y="28" width="88" height="46" rx="9" fill="#f0b429"/><path d="M14 36h18v17H14zM37 36h18v17H37zM60 36h26l3 17H60z" fill="#1d4e63"/><path d="M6 60h88v6H6z" fill="#c8372d"/><circle cx="26" cy="76" r="10" fill="#1c1512"/><circle cx="74" cy="76" r="10" fill="#1c1512"/><circle cx="26" cy="76" r="4" fill="#fff"/><circle cx="74" cy="76" r="4" fill="#fff"/>',
  hills: '<circle cx="70" cy="28" r="14" fill="#ffb627"/><path d="M0 90C10 50 34 40 52 62c12-22 38-22 48 28z" fill="#14532f"/><path d="M0 90c14-24 40-26 56-8 14-12 34-8 44 8z" fill="#5f8f3a"/><path d="M40 90c4-10 14-10 14-18s-8-8-6-14c6 4 14 8 12 16s-6 8-6 16z" fill="#e7d5a0"/>',
  jar: '<path d="M34 16h32v10c14 8 20 20 20 34 0 18-12 30-36 30S14 78 14 60c0-14 6-26 20-34z" fill="#b8623a"/><path d="M29 10h42v9H29z" fill="#8a4526"/><path d="M15 52h70v9H15z" fill="#ffb627"/><path d="M30 34c-6 6-8 12-8 18" fill="none" stroke="#e39a6c" stroke-width="4" stroke-linecap="round"/>',
  lion: '<circle cx="50" cy="48" r="40" fill="#8a4526"/><circle cx="24" cy="24" r="9" fill="#e0a040"/><circle cx="76" cy="24" r="9" fill="#e0a040"/><circle cx="50" cy="50" r="28" fill="#f0b429"/><circle cx="40" cy="44" r="3.500" fill="#1c1512"/><circle cx="60" cy="44" r="3.500" fill="#1c1512"/><path d="M43 53h14l-7 8z" fill="#1c1512"/><path d="M50 61v4M41 68c3 3 7 1 9-3 2 4 6 6 9 3" fill="none" stroke="#1c1512" stroke-width="2.500" stroke-linecap="round"/>',
  boat: '<path d="M47 8h5v54h-5z" fill="#8a5a34"/><path d="M55 12c18 10 26 26 28 44H55z" fill="#fff3d6"/><path d="M44 20c-14 8-22 20-24 36h24z" fill="#e7d5a0"/><path d="M8 60h84c-4 16-14 24-24 24H32C20 84 12 76 8 60z" fill="#8a4526"/><path d="M0 80c10-8 16-8 25 0s16 8 25 0 16-8 25 0 16 8 25 0v12H0z" fill="#8cc4d8"/>',
  basket: '<path d="M22 44C22 12 78 12 78 44" fill="none" stroke="#8a5a34" stroke-width="6"/><path d="M14 46c4-16 22-18 28-6 6-14 26-12 28 0 8-6 16-2 16 6z" fill="#d99a4e"/><path d="M24 36l6 8M52 32l4 10M72 40l2 6" stroke="#8a5a34" stroke-width="3" stroke-linecap="round"/><path d="M8 46h84l-9 44H17z" fill="#b9824a"/><path d="M12 58h76M14 72h72" stroke="#8a5a34" stroke-width="4"/>',
  palm: '<path d="M46 90c2-22 2-34 0-52h7c3 18 3 30 1 52z" fill="#8a5a34"/><g fill="#14532f"><path d="M50 40C38 24 20 24 10 38c14-6 26-4 40 2z"/><path d="M50 40c12-16 30-16 40-2-14-6-26-4-40 2z"/><path d="M50 40C46 20 32 10 20 14c12 4 20 12 30 26z"/><path d="M50 40c4-20 18-30 30-26-12 4-20 12-30 26z"/><path d="M50 40c-14 0-24 10-24 24 6-12 12-18 24-24z"/><path d="M50 40c14 0 24 10 24 24-6-12-12-18-24-24z"/></g>',
  bush: '<path d="M8 90c-6-20 10-30 20-24 4-18 30-18 34 0 14-8 34 2 30 24z" fill="#14532f"/><circle cx="30" cy="76" r="3" fill="#ffb627"/><circle cx="56" cy="70" r="3" fill="#ffb627"/><circle cx="76" cy="80" r="3" fill="#ffb627"/>'
};

const placeSVG = (name) => `<svg class="place" viewBox="0 0 100 92" aria-hidden="true">${PLACES[name]}</svg>`;
