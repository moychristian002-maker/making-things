// Project page: project.html?p=<folder>. Data comes from projects.js.
// Sketchbook look: photos are white prints, each with a small, stable tilt (--tilt) and
// some with a strip of tape; the project's color is only an accent (tape, underlines).
const slug = new URLSearchParams(location.search).get("p");
const pos = Math.max(0, projects.findIndex((p) => p.folder === slug));
const p = projects[pos];
const accent = (colorWorlds[p.folder] || [])[1] || "#8a5a2b";
const src = (file) => `images/${p.folder}/${file}`;
const caption = (file) => (p.captions || {})[file] || "";
const tileLabel = (file) => (p.labels || {})[file] || "";
// Videos (.mp4) play silently on a loop in the gallery, like moving photos; each has a
// matching "-poster.jpg" still that shows while it loads.
const isVideo = (file) => /\.mp4$/i.test(file);
const poster = (file) => src(file.replace(/\.mp4$/i, "-poster.jpg"));
// A small tilt between -1.5° and 1.5°, always the same for the same photo.
const tiltFor = (n, scale = 1) => `${((((n * 37) % 7) - 3) * 0.5 * scale).toFixed(2)}deg`;

document.title = `${p.title} · Making Things · Christian Moy`;
document.body.style.setProperty("--accent", accent);

const hero = document.getElementById("hero-img");
hero.src = src(p.pageCover || p.images[0]);
hero.alt = p.title;
document.getElementById("title").textContent = p.title;
document.getElementById("subtitle").textContent = p.tag;

const body = document.getElementById("body");
(descriptions[p.folder] || "").split("\n\n").filter(Boolean).forEach((para) => {
  const el = document.createElement("p");
  el.textContent = para;
  body.appendChild(el);
});

// Title, date, materials and tools, typed on an index card beside the cover.
const details = document.getElementById("details");
(p.details || []).forEach(([term, value]) => {
  const dt = document.createElement("dt");
  const dd = document.createElement("dd");
  dt.textContent = term;
  dd.textContent = value;
  details.append(dt, dd);
});
if (p.details) details.closest(".index-card").hidden = false;

// Sections: a typed "step 01" and a handwritten label, then words and/or photos.
const sections = document.getElementById("sections");
const groups = p.sections || [["process & details", p.images.slice(1)]];
let sideCount = 0;
let step = 0;
let tileCount = 0;
const makeHeading = (label) => {
  const h = document.createElement("h2");
  h.className = "article-label";
  step += 1;
  h.innerHTML = `<span class="step typed">step ${String(step).padStart(2, "0")}</span><span class="label hand scribble"></span>`;
  h.querySelector(".label").textContent = label;
  return h;
};

groups.forEach(([label, files, text, style]) => {
  if (!files.length && !text) return;
  const heading = makeHeading(label);
  // A "side" section puts its words (as a note) beside its photos; the sides swap from one
  // such section to the next, and stack again on narrow screens.
  const side = style === "side" && text && files.length;
  let textHost = sections;
  let target = sections;
  if (side) {
    const wrap = document.createElement("div");
    wrap.className = sideCount++ % 2 ? "side-by-side flip" : "side-by-side";
    textHost = document.createElement("div");
    textHost.className = "side-text";
    target = document.createElement("div");
    target.className = "side-media";
    wrap.append(heading, textHost, target);
    sections.appendChild(wrap);
  } else {
    sections.appendChild(heading);
  }
  if (text) {
    const words = document.createElement("div");
    words.className = style && !side ? `section-text ${style}` : "section-text";
    if (side) words.style.setProperty("--tilt", tiltFor(step, 0.6));
    text.split("\n\n").forEach((para) => {
      const el = document.createElement("p");
      el.textContent = para;
      words.appendChild(el);
    });
    textHost.appendChild(words);
  }

  // Two columns; with an odd count, the last photo sits centered on its own row below.
  // Pairs of cropped photos share the square grid. A pair that includes an uncropped
  // image (a drawing, board or video) becomes one row of equal height instead.
  const isWhole = (file) => p.fit === "natural" || (p.crop || {})[file] === "whole";
  const paired = files.length % 2 ? files.slice(0, -1) : files;
  const last = files.length % 2 ? files.slice(-1) : [];
  const rows = [];
  for (let k = 0; k < paired.length; k += 2) {
    const pair = paired.slice(k, k + 2);
    const row = pair.some(isWhole);
    const prev = rows[rows.length - 1];
    if (!row && prev && !prev.row) prev.files.push(...pair); // keep square pairs in one grid
    else rows.push({ files: pair, row });
  }
  if (last.length) rows.push({ files: last, single: true });
  // A "line" section puts everything in one equal-height row.
  if (style === "line") rows.splice(0, rows.length, { files, row: true });
  rows.forEach(({ files: group, row, single }) => {
    const natural = row || (single && p.fit === "natural");
    const gallery = document.createElement("div");
    gallery.className = single ? "article-gallery single" : "article-gallery";
    if (natural) gallery.classList.add("natural", single ? "natural-single" : "natural-row");
    if (style === "small") gallery.classList.add("small");
    if (style === "line") gallery.classList.add("line");
    group.forEach((file) => {
      const i = p.images.indexOf(file);
      // Long videos with sound (`play: { "file.mp4": "click" }`) show their poster with
      // player controls and play in place, with sound, when clicked.
      const clickToPlay = isVideo(file) && (p.play || {})[file] === "click";
      // `open: { "file.jpg": "doc.pdf#page=2" }` makes a tile a link that opens a document.
      const openUrl = (p.open || {})[file];
      const b = document.createElement(openUrl ? "a" : clickToPlay ? "div" : "button");
      b.className = "print";
      if (clickToPlay) b.classList.add("tile");
      if (openUrl) { b.classList.add("doc-page"); b.href = src(openUrl); b.target = "_blank"; b.rel = "noopener"; }
      tileCount += 1;
      b.style.setProperty("--tilt", tiltFor(tileCount, isVideo(file) ? 0.3 : 1));
      if (tileCount % 3 === 1 && !isVideo(file)) b.classList.add("taped");
      const crop = (p.crop || {})[file];
      if (isWhole(file)) b.classList.add("whole");
      const media = clickToPlay
        ? `<video src="${src(file)}" poster="${poster(file)}" controls playsinline preload="none" aria-label="${p.title}, video ${i + 1}"></video>`
        : isVideo(file)
        ? `<video src="${src(file)}" poster="${poster(file)}" muted loop autoplay playsinline preload="metadata" aria-label="${p.title}, video ${i + 1}"></video>`
        : `<img src="${src(file)}" alt="${p.title}, image ${i + 1}" loading="lazy">`;
      b.innerHTML = `${media}${tileLabel(file) ? `<span class="tile-label hand">${tileLabel(file)}</span>` : ""}${caption(file) ? `<span class="caption hand">${caption(file)}</span>` : ""}`;
      if (crop && crop !== "whole") b.firstElementChild.style.objectPosition = crop;
      if (natural) {
        // Width in the row is proportional to the photo's shape, so heights match.
        const el = b.firstElementChild;
        const fit = (w, h) => { if (w && h) { b.style.flexGrow = w / h; el.style.aspectRatio = `${w} / ${h}`; } };
        if (clickToPlay) { const img = new Image(); img.onload = () => fit(img.naturalWidth, img.naturalHeight); img.src = poster(file); }
        else if (isVideo(file)) el.addEventListener("loadedmetadata", () => fit(el.videoWidth, el.videoHeight));
        else if (el.complete) fit(el.naturalWidth, el.naturalHeight);
        else el.addEventListener("load", () => fit(el.naturalWidth, el.naturalHeight));
      }
      if (!clickToPlay && !openUrl) b.addEventListener("click", () => openAt(i));
      gallery.appendChild(b);
    });
    target.appendChild(gallery);
  });

  // Books placed right after this section (e.g. the Loose Ends essay).
  (p.booklets || []).filter((bk) => bk.after === label).forEach((bk) => sections.appendChild(makeBooklet(bk)));
});
document.querySelector(".article-hero").addEventListener("click", () => openAt(0));

// The end-of-page booklet (e.g. the Flânerie journal).
if (p.booklet) sections.appendChild(makeBooklet({ label: p.bookletLabel || "the booklet", pages: p.booklet }));

// Booklet: an open book you can page through. Each image is a two-page spread, or, with
// `pair: true`, a single page that is paired with the next into a spread (the first page
// sits alone on the right, like a front cover). A portrait image without `pair` is a
// single page on the right. Turning flips one page over the spine: the right page going
// forward, the left page going back. Turn with the arrows, by clicking the left or right
// page, with the arrow keys, or by swiping.
function makeBooklet({ label, pages, pair = false, pdf, pdfLabel = "read the full essay (PDF)", note }) {
  const wrap = document.createElement("section");
  wrap.className = pair ? "booklet book" : "booklet";
  const touch = matchMedia("(hover: none)").matches;
  const hint = touch
    ? "Tap the right page to turn forward and the left page to go back, or swipe."
    : "Click the right page to turn forward and the left page to go back, or use the arrows below.";
  wrap.innerHTML = `
    ${label ? `<h3 class="booklet-title hand">${label}</h3>` : ""}
    ${note ? `<p class="booklet-note hand">${note}</p>` : ""}
    <p class="booklet-hint typed">${hint}</p>
    <div class="booklet-stage" tabindex="0" role="region" aria-label="Booklet: use the arrow keys to turn pages">
      <div class="booklet-half l"></div>
      <div class="booklet-half r"></div>
    </div>
    <div class="booklet-controls typed">
      <button class="booklet-prev" aria-label="Previous page">&larr;</button>
      <span class="booklet-count"></span>
      <button class="booklet-next" aria-label="Next page">&rarr;</button>
    </div>
    ${pdf ? `<p class="booklet-pdf typed"><a href="${src(pdf)}" target="_blank" rel="noopener">${pdfLabel} &nearr;</a></p>` : ""}`;

  const stage = wrap.querySelector(".booklet-stage");
  const left = wrap.querySelector(".booklet-half.l");
  const right = wrap.querySelector(".booklet-half.r");
  const count = wrap.querySelector(".booklet-count");
  const prevBtn = wrap.querySelector(".booklet-prev");
  const nextBtn = wrap.querySelector(".booklet-next");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let spreads = []; // [{ l: half | null, r: half | null }], half = { file, size, pos }
  let at = 0;
  let busy = false;

  const paint = (el, half) => {
    el.classList.toggle("filled", !!half);
    el.style.backgroundImage = half ? `url("${src(half.file)}")` : "";
    el.style.backgroundSize = half ? half.size : "";
    el.style.backgroundPosition = half ? half.pos : "";
  };
  const show = (i) => { paint(left, spreads[i].l); paint(right, spreads[i].r); };
  const status = () => {
    count.textContent = spreads.length ? `${at + 1} / ${spreads.length}` : "";
    prevBtn.disabled = at === 0;
    nextBtn.disabled = at >= spreads.length - 1;
  };
  const turn = (dir) => {
    const to = at + dir;
    if (busy || to < 0 || to >= spreads.length) return;
    const from = at;
    at = to;
    status();
    if (still) { show(to); return; }
    busy = true;
    // The page that turns: its front shows where we are, its back where we land.
    const leaf = document.createElement("div");
    leaf.className = `booklet-leaf ${dir > 0 ? "forward" : "back"}`;
    leaf.innerHTML = `<div class="front"></div><div class="back"></div>`;
    if (dir > 0) {
      paint(leaf.firstChild, spreads[from].r);
      paint(leaf.lastChild, spreads[to].l);
      paint(right, spreads[to].r); // revealed under the turning page
    } else {
      paint(leaf.firstChild, spreads[from].l);
      paint(leaf.lastChild, spreads[to].r);
      paint(left, spreads[to].l);
    }
    stage.appendChild(leaf);
    leaf.addEventListener("animationend", () => { show(to); leaf.remove(); busy = false; }, { once: true });
  };

  prevBtn.addEventListener("click", () => turn(-1));
  nextBtn.addEventListener("click", () => turn(1));
  stage.addEventListener("click", (e) => {
    const r = stage.getBoundingClientRect();
    turn(e.clientX - r.left < r.width / 2 ? -1 : 1);
  });
  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); turn(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); turn(-1); }
  });
  let touchX = null;
  stage.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) turn(dx < 0 ? 1 : -1);
    touchX = null;
  });

  // Load every page first to learn its shape, then build the spreads and give the open
  // book the shape of one spread.
  const sizes = [];
  Promise.all(pages.map((f, i) => new Promise((done) => {
    const img = new Image();
    img.onload = () => { sizes[i] = [img.naturalWidth, img.naturalHeight]; done(); };
    img.onerror = done;
    img.src = src(f);
  }))).then(() => {
    const page = (file) => ({ file, size: "100% 100%", pos: "center" });
    if (pair) {
      spreads.push({ l: null, r: page(pages[0]) });
      for (let k = 1; k < pages.length; k += 2) spreads.push({ l: page(pages[k]), r: pages[k + 1] ? page(pages[k + 1]) : null });
      const s = sizes[0];
      if (s) stage.style.aspectRatio = `${s[0] * 2} / ${s[1]}`;
    } else {
      spreads = pages.map((file, i) => {
        const s = sizes[i];
        const single = s && s[0] < s[1];
        return single
          ? { l: null, r: page(file) }
          : { l: { file, size: "200% 100%", pos: "left center" }, r: { file, size: "200% 100%", pos: "right center" } };
      });
      const spread = sizes.find((s) => s && s[0] >= s[1]);
      if (spread) stage.style.aspectRatio = `${spread[0]} / ${spread[1]}`;
    }
    show(at);
    status();
  });
  status();
  return wrap;
}

// Previous / next project links.
const prev = projects[(pos - 1 + projects.length) % projects.length];
const next = projects[(pos + 1) % projects.length];
const prevLink = document.getElementById("prev-link");
const nextLink = document.getElementById("next-link");
prevLink.href = `project.html?p=${prev.folder}`;
prevLink.innerHTML = `<span class="typed">previous</span><span class="hand">&larr; ${prev.title}</span>`;
nextLink.href = `project.html?p=${next.folder}`;
nextLink.innerHTML = `<span class="typed">next</span><span class="hand">${next.title} &rarr;</span>`;

// Lightbox
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbVideo = document.getElementById("lb-video");
const lbCount = document.getElementById("lb-count");
const lbCaption = document.getElementById("lb-caption");
let index = 0;

function openAt(i) {
  index = i;
  show();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function close() {
  lightbox.hidden = true;
  lbVideo.pause();
  document.body.style.overflow = "";
}

function show() {
  const file = index === 0 && p.pageCover ? p.pageCover : p.images[index];
  const video = isVideo(file);
  lbImg.hidden = video;
  lbVideo.hidden = !video;
  if (video) {
    lbVideo.poster = poster(file);
    lbVideo.src = src(file);
    lbVideo.play().catch(() => {});
  } else {
    lbVideo.pause();
    lbVideo.removeAttribute("src");
    lbImg.src = src(file);
    lbImg.alt = `${p.title}, image ${index + 1}`;
  }
  lbCount.textContent = `${index + 1} / ${p.images.length}`;
  lbCaption.textContent = tileLabel(p.images[index]) || caption(p.images[index]);
}

function step1(n) {
  index = (index + n + p.images.length) % p.images.length;
  show();
}

lightbox.querySelector(".lb-close").addEventListener("click", close);
lightbox.querySelector(".lb-prev").addEventListener("click", () => step1(-1));
lightbox.querySelector(".lb-next").addEventListener("click", () => step1(1));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });

document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") close();
  if (e.key === "ArrowLeft") step1(-1);
  if (e.key === "ArrowRight") step1(1);
});
