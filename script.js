// Homepage: the four projects as taped photo prints, in the order they were made.
// Each print has a small, stable tilt; the project's color (colorWorlds) tints its tape.
const grid = document.getElementById("project-grid");
const tilts = ["-2.5deg", "2deg", "1.5deg", "-2deg"];

projects.forEach((p, i) => {
  const card = document.createElement("a");
  card.className = "card";
  card.href = `project.html?p=${p.folder}`;
  card.style.setProperty("--tilt", tilts[i % tilts.length]);
  const world = colorWorlds[p.folder];
  if (world) card.style.setProperty("--accent", world[1]);
  card.innerHTML = `
    <div class="print taped"><img src="images/${p.folder}/${p.images[0]}" alt="${p.title}" loading="lazy"></div>
    <div class="card-text">
      <span class="card-num hand">0${i + 1}</span>
      <h3 class="hand">${p.title}</h3>
      <p class="typed">${p.tag}</p>
    </div>`;
  grid.appendChild(card);
});
