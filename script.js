// Homepage: builds the project grid (Projects 1–4, in the order they were made).
// Project data lives in projects.js.
const grid = document.getElementById("project-grid");

const src = (p, file) => `images/${p.folder}/${file}`;

projects.forEach((p) => {
  const card = document.createElement("a");
  card.className = "card";
  card.href = `project.html?p=${p.folder}`;
  card.dataset.folder = p.folder;
  const world = colorWorlds[p.folder];
  if (world) card.style.setProperty("--accent", world[1] === "#ffffff" ? world[0] : world[1]);
  card.innerHTML = `
    <div class="card-img"><img src="${src(p, p.images[0])}" alt="${p.title}" loading="lazy"></div>
    <h3>${p.title}</h3>
    <p>${p.tag}</p>`;
  grid.appendChild(card);
});
