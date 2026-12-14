/* Point d'entrée : charge les données puis branche tout */
let PROJECTS = [], SKILLS = {};
// Panneau projet
const P = $("#panel"), PC = $("#pc"); let last = null;
const list = (t, a) => a && a.length ? `<h4>${t}</h4><ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
const txt = (t, s) => s ? `<h4>${t}</h4><p>${esc(s)}</p>` : "";
// Couleur et pictogramme de chaque technologie du panneau de détail.
const technologyIcons = new Map([
  ["HTML", ["#ff9369", "M3 2h18l-2 18-7 2-7-2z M16 6H8l.5 5h7l-.5 5-3 1-3-1"]],
  ["CSS", ["#69bbff", "M3 2h18l-2 18-7 2-7-2z M8 6h8l-1 10-3 1-3-1 M9 11h6"]],
  ["JavaScript", ["#f7df65", "M3 3h18v18H3z M10 10v6a2 2 0 0 1-4 0 M18 11c-2-3-6 0-3 2l2 1c3 2-1 5-4 2"]],
  ["SVG", ["#ffbd60", "M3 18Q12-8 21 18 M3 5h18 M10 3h4v4h-4z M1 18h4v4H1z M19 18h4v4h-4z"]],
  ["JSON", ["#9be6c6", "M9 3Q6 3 6 6v3q0 3-3 3 3 0 3 3v3q0 3 3 3 M15 3q3 0 3 3v3q0 3 3 3-3 0-3 3v3q0 3-3 3"]],
  ["API MangaUpdates", ["#52dbef", "M9 5H3v6h6z M21 13h-6v6h6z M9 8h6l-2-2m2 2-2 2 M15 16H9l2-2m-2 2 2 2"]],
  ["Laravel", ["#ff7777", "M3 6l5-3 5 3-5 3z M3 6v12l5 3 13-7V8l-5 3v6 M8 9v12 M13 6v7l-5 3 8-5"]],
  ["PHP", ["#abaeff", "M7 8l-5 4 5 4 M17 8l5 4-5 4 M14 5l-4 14"]],
  ["MySQL", ["#60d4ff", "M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0 M3 6v12a9 4 0 0 0 18 0V6 M3 12a9 4 0 0 0 18 0"]],
  ["Bootstrap", ["#c59bff", "M6 3h12q2 0 2 4t2 5q-2 1-2 5t-2 4H6q-2 0-2-4t-2-5q2-1 2-5t2-4z M9 7v10h4a2.5 2.5 0 0 0 0-5H9h3a2.5 2.5 0 0 0 0-5z"]],
  ["HTML/CSS", ["#7dbaff", "M7 6l-6 6 6 6 M17 6l6 6-6 6 M14 3l-4 18"]],
  ["Java", ["#ffa473", "M4 10h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z M17 11h2a3 3 0 0 1 0 6h-2 M9 7c-4-3 4-3 0-6 M14 7q-2-1 0-4"]],
  ["libGDX", ["#ff848c", "M7 6h10q4 0 5 11 0 4-6-2H8q-6 6-6 2Q3 6 7 6z M6 11h4m-2-2v4 M15 12h.2 M18 10h.2"]],
  ["Box2D", ["#70e1bf", "M12 2l10 5v10l-10 5-10-5V7z M2 7l10 5 10-5 M12 12v10"]],
  ["Tiled", ["#78ccff", "M12 2l10 5-10 5L2 7z M2 12l10 5 10-5 M2 17l10 5 10-5"]],
  ["JUnit", ["#88df91", "M9 12l3 3 9-10 M20 12v8H4V4h11"]]
]);

function renderTechnologies(items) {
  if (!items?.length) return "";
  const cards = items.map(name => {
    const [color, path] = technologyIcons.get(name) ?? ["var(--p)", "M12 2v20 M2 12h20 M5 5l14 14 M5 19 19 5"];
    return `<li style="--accent: ${color}">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>
      <span>${esc(name)}</span>
    </li>`;
  });
  return `<h4>Technologies</h4><ul class="project-tech">${cards.join("")}</ul>`;
}

function openP(p, src) {
  document.querySelectorAll(".planet.sel").forEach(e => e.classList.remove("sel"));
  
  last = src || document.activeElement; src && src.classList.add("sel"); 
  // paused = true; (pour stop la rotation quand panel ouvert)

  PC.innerHTML = `<h3 id="pt">${esc(p.title)}</h3><h3><small>${esc(p.category || "")}</small></h3>` +
    (p.github?.startsWith("https://github.com/") ? `<a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">Voir le projet sur GitHub</a>` : "") +
    renderTechnologies(p.technologies) +
    txt("Description", p.description) + txt("Objectifs", p.objectives) + list("Fonctionnalités", p.features) +
    (p.images ?? []).map((path, index) => {
      const label = esc(`${p.title} — image ${index + 1} sur ${p.images.length}`);
      return `<button type="button" class="zoom" aria-haspopup="dialog" aria-label="Agrandir ${label}"><img src="${esc(path)}" alt="${label}"></button>`;
    }).join("");

  P.classList.add("open"); $("#close").focus();
}
function closeP() { P.classList.remove("open"); document.querySelectorAll(".planet.sel").forEach(e => e.classList.remove("sel")); last && last.focus && last.focus() }
const preview = $("#preview");
PC.addEventListener("click", e => {
  const button = e.target.closest(".zoom");
  if (!button) return;
  const image = $("#preview img");
  const thumbnail = button.querySelector("img");
  image.src = thumbnail.src;
  image.alt = thumbnail.alt;
  preview.showModal();
});
preview.addEventListener("click", e => {
  if (e.target === preview || e.target.closest("button")) preview.close();
});

$("#close").onclick = closeP;
addEventListener("keydown", e => {
  if (e.key === "Escape" && !preview.open && P.classList.contains("open")) closeP();
});

// ferme le panel quand on clique a l'exterieur
document.addEventListener("click", e => {
    if (!P.classList.contains("open")) return;
    if (e.target.closest("#panel, #preview, .planet, #plist button")) return;
    closeP();
});


const skillGroups = {
  "Front-end": ["front", "M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18"],
  "Back-end": ["back", "M3 3h18v7H3zM3 14h18v7H3zM6 6.5h1M6 17.5h1"],
  "Bases": ["database", "M3 5a9 3.5 0 1 0 18 0 9 3.5 0 1 0-18 0M3 5v14a9 3.5 0 0 0 18 0V5M3 12a9 3.5 0 0 0 18 0", "Bases de données"],
  "Outils": ["tools", "M6 3v13M6 16a3 3 0 1 0 0 6 3 3 0 1 0 0-6M18 2a3 3 0 1 0 0 6 3 3 0 1 0 0-6M18 8q0 6-12 8"],
  "Autres compétences": ["other", "M12 2l9 5v10l-9 5-9-5V7zM12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8", "Automatisation"]
};

function renderSkills() {
  const skills = $("#skills");
  skills.querySelectorAll(".skill-group").forEach(group => group.remove());
  for (const [name, items] of Object.entries(SKILLS)) {
    if (!items.length) continue;
    const [area, icon, title = name] = skillGroups[name] || ["", "M12 2l10 10-10 10L2 12z"];
    skills.insertAdjacentHTML("beforeend", `
      <div class="skill-group ${area}">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icon}"/></svg>
        <h3>${esc(title)}</h3>
        <ul>${items.map(item => `<li>${esc(item)}</li>`).join("")}</ul>
      </div>`);
  }
}

function renderContent() {
  renderSkills();

  // Liste + filtres
  const cats = ["Tous", ...new Set(PROJECTS.map(p => p.category).filter(Boolean))]; let cur = "Tous";
  function draw() {
    $("#filters").innerHTML = cats.map(c => `<button aria-pressed="${c === cur}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
    $("#plist").innerHTML = PROJECTS.map((p, i) => ({ p, i })).filter(({ p }) => cur === "Tous" || p.category === cur).map(({ p, i }) => `<button data-i="${i}"><span>${esc(p.title)}</span><small>${esc(p.category || "")}</small></button>`).join("");
  }
  document.addEventListener("click", e => {
    const f = e.target.closest("#filters button"); if (f) { cur = f.dataset.c; draw(); return }
    const b = e.target.closest("#plist button"); if (b) openP(PROJECTS[b.dataset.i], null)
  });
  draw();

}
// Lien actif dans la nav
const links = [...document.querySelectorAll("nav a")];
document.querySelectorAll("main section").forEach(s => new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && s.id) links.forEach(l => l.classList.toggle("on", l.hash === "#" + s.id)) }), { rootMargin: "-40% 0px -55% 0px" }).observe(s));

async function init() {
  try {
    const r = await fetch("data/projects.json");
    if (!r.ok) throw new Error(r.status);
    const data = await r.json();
    PROJECTS = data.projects; SKILLS = data.skills;
    initGalaxy(PROJECTS, openP); renderContent();
  } catch (e) {
    $("#galaxy").insertAdjacentHTML("afterend", '<p class="demo" style="position:relative;z-index:2">Impossible de charger data/projects.json — lance le site avec un serveur local (pas file://).</p>');
    console.error(e);
  }
}

// Menu hamburger
const burger = $("#burger"), menu = $("#menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
}
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
init();
