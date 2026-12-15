// ARTF1111 Making Things (Fall 2026): the four semester projects, in the order they were made.
// To add or change a project: images live in images/<folder>/; each project also needs a
// color world and a description at the bottom of this file.
// `details` covers what the portfolio brief asks to accompany the work: title, date,
// materials and tools/labs. The process write-up is the description plus the sections.
const projects = [
  {
    title: "The Art of Flânerie",
    tag: "Project 1 · Flânerie · Photo Journal",
    folder: "flanerie",
    details: [
      ["project", "01 · Flânerie"],
      ["date", "September – October 2026"],
      ["materials", "Canon Rebel camera, my own handwriting made into a font"],
      ["tools", "Adobe Photoshop, Adobe InDesign"],
    ],
    crop: { "sketchbook-1.jpg": "whole", "sketchbook-2.jpg": "whole" },
    images: ["flanerie-06.jpg"],
    sections: [
      ["sketch", ["sketchbook-1.jpg", "sketchbook-2.jpg"], "Before the walks, I planned in my sketchbook: the photographers I was looking at (Vivian Maier's ordinary street life, Henri Cartier-Bresson's urban motion, Robert Doisneau's Parisian street life and children playing), a theme for each day's walk (street life, architecture, motion, liveliness and color) and a first sketch of how a spread could be laid out.", "side"],
    ],
    captions: {
      "sketchbook-1.jpg": "artist inspirations and a theme for each day",
      "sketchbook-2.jpg": "open-ended questions and a first layout sketch",
    },
    bookletLabel: "the journal",
    booklet: [
      "booklet/page-01.jpg", "booklet/page-02.jpg", "booklet/page-03.jpg", "booklet/page-04.jpg",
      "booklet/page-05.jpg", "booklet/page-06.jpg", "booklet/page-07.jpg",
    ],
  },
  {
    title: "Husky Jerseys",
    tag: "Project 2 · Objects · Woodworking",
    folder: "objects-husky-jerseys",
    details: [
      ["project", "02 · Objects"],
      ["date", "October 2026"],
      ["made for", "the Northeastern Women's Volleyball coaches"],
      ["materials", "wood, glue; paper and cardboard for the prototypes"],
      ["tools", "Adobe Illustrator, laser cutter (vector cutting and engraving)"],
    ],
    crop: {
      "proposal-sketches.jpg": "whole",
      "first-sketch-iteration.jpg": "whole",
      "huskyheadsketch.jpg": "whole",
      "finalmcgournsketch.jpg": "whole",
      "finalparkhurstsketch.jpg": "whole",
      "finalsnydersketch.jpg": "whole",
      "snyderjersey.jpg": "whole",
      "final-finalparkhurstjersey.jpg": "whole",
      "snyderfinalfinaljersey.jpg": "whole",
      "final-curation-idea.jpg": "whole",
      "final-presentation.mp4": "whole",
    },
    images: ["finalwoodmcgournjersey.jpg"],
    sections: [
      ["proposal", ["proposal-sketches.jpg"], "Three directions for the Objects project: a wall fixture, a functional shelf and a decorative gift. I chose the gift and combined the Husky with volleyball, in layered wood.", "side"],
      ["first sketches", ["first-sketch-iteration.jpg", "huskyheadsketch.jpg"]],
      ["prototype & test", ["paper-prototype.jpg", "img-4007.jpg", "img-4002.jpg", "img-4004.jpg", "cardboard-prototype.jpg", "firstwoodprototype.jpg"], "I tested the idea in paper first, then cardboard, then a first version in wood, checking how the layers stacked before cutting the final pieces."],
      ["digital sketches & redesigns", ["finalmcgournsketch.jpg", "finalparkhurstsketch.jpg", "finalsnydersketch.jpg", "final-finalparkhurstjersey.jpg", "snyderjersey.jpg", "snyderfinalfinaljersey.jpg"], "I drew each jersey in Illustrator, then went back and redesigned Parkhurst once and Snyder twice."],
      ["laser-cut templates", ["mcgourntemplate.jpg", "parkhursttemplate.jpg", "snydertemplate.jpg"]],
      ["final images", ["finalwoodmcgournjersey.jpg", "finalwoodparkhurstjersey.jpg", "finalwoodsnyderjersey.jpg"]],
      ["concept mockups", ["ai-developed-image-based-on-sketch.jpg", "img-1668.jpg", "final-curation-idea.jpg"]],
      ["the process", ["final-presentation.mp4"]],
    ],
    labels: {
      "finalmcgournsketch.jpg": "McGourn",
      "finalparkhurstsketch.jpg": "Parkhurst",
      "finalsnydersketch.jpg": "Snyder",
      "final-finalparkhurstjersey.jpg": "Parkhurst, redesigned",
      "snyderjersey.jpg": "Snyder, redesign 1",
      "snyderfinalfinaljersey.jpg": "Snyder, redesign 2",
    },
    captions: {
      "paper-prototype.jpg": "paper prototype",
      "img-4007.jpg": "first cardboard version",
      "img-4002.jpg": "building the cardboard prototype",
      "img-4004.jpg": "building the cardboard prototype",
      "cardboard-prototype.jpg": "cardboard prototype",
      "firstwoodprototype.jpg": "first wood prototype",
      "finalwoodmcgournjersey.jpg": "McGourn",
      "finalwoodparkhurstjersey.jpg": "Parkhurst",
      "finalwoodsnyderjersey.jpg": "Snyder",
      "ai-developed-image-based-on-sketch.jpg": "AI-generated mockup, made from my sketch",
      "img-1668.jpg": "AI-generated mockup",
      "final-curation-idea.jpg": "AI-generated mockup of the final curation idea",
      "final-presentation.mp4": "my final presentation video: sketching, template making, laser cutting and gluing",
    },
    play: { "final-presentation.mp4": "click" },
  },
  {
    title: "Place",
    tag: "Project 3 · Place · A Fall Park in VR",
    folder: "place",
    details: [
      ["project", "03 · Place"],
      ["date", "October 28 – November 23, 2026"],
      ["materials", "3D scans of leaves, leaf piles, trees, rocks, a bench and a trash can"],
      ["tools / labs", "3D scanning (photogrammetry), Gravity Sketch, Meta Quest headset, XR Lab"],
    ],
    crop: { "notebook.jpg": "whole", "walkthrough.mp4": "whole" },
    images: ["cover.jpg"],
    sections: [
      ["brainstorm", ["notebook.jpg"], "My first notes: a park's nature garden. Immersive, calming and relaxing, outdoors, with trees, colorful leaves and grass, maybe some kind of meditation or relaxation. Natural, organic forms, in fall colors or nature's usual vibrant greens and blues. And the question I kept coming back to: what ties a place together?", "side"],
      ["collecting assets", ["scanning-1.jpg", "scanning-2.jpg", "tree-footage.mp4"], "I hung leaves from my ceiling on thread so I could scan them from every side, and filmed the fall trees outside. Along with the leaves and trees, I scanned what a park usually has: a bench, a trash can, rocks and piles of leaves."],
      ["stitching it together", ["gravity-sketch-laptop.mp4", "gravity-sketch.mp4"], "After cleaning up the scans, I brought them into Gravity Sketch and arranged them in the headset: islands of ground, each with its own tree, with the bench and trash can set into the scene and scanned leaves floating between them."],
      ["final images", ["scene-6.jpg", "scene-1.jpg", "scene-2.jpg", "scene-5.jpg", "scene-4.jpg"]],
      ["site walkthrough", ["walkthrough.mp4"]],
      ["reflection", [], "Never have I ever been so confused on a project before. I never thought I would be working in VR for a project, and the task seemed really daunting.\n\nI wish I had tested Gravity Sketch a bit more before my final iteration. I copied too many leaves, and my footage was really shaky because it couldn't handle that many. I maybe should have scanned some grass or a path for the ground, but I didn't think that far ahead.\n\nOverall, I'm happy with how clear my scans were: the leaves came out clear and flat, and my bench and trash can were pretty intact."],
    ],
    captions: {
      "scanning-1.jpg": "scanning",
      "scanning-2.jpg": "scanning leaves hung from the ceiling on thread",
      "tree-footage.mp4": "footage of the trees",
      "gravity-sketch-laptop.mp4": "the scans laid out in Gravity Sketch",
      "gravity-sketch.mp4": "walking through it in the headset",
      "walkthrough.mp4": "the site walkthrough, recorded in the headset",
    },
    play: { "walkthrough.mp4": "click" },
  },
  {
    title: "ReWear",
    tag: "Project 4 · Speculate · Reworked Denim",
    folder: "speculate-rewear",
    details: [
      ["project", "04 · Speculate"],
      ["date", "December 2 – 15, 2026"],
      ["materials", "thrifted jeans, paint (black, white, red and blue)"],
      ["method", "drawn and painted by hand"],
    ],
    crop: { "final.jpg": "whole", "before-front.jpg": "whole", "before-back.jpg": "whole" },
    images: ["final.jpg"],
    sections: [
      ["brainstorm", [], "I started from things I already like making (zines, custom and reworked clothes, photography) and gave each a \"what if\" that turns it into a thought experiment about the present, then placed each on the cone of plausibility:\n\nReWear: fashion stops making anything new, and every drop is reworked from thrifted clothes (preferable).\nCalm-Wear: employers issue lavender-infused shirts to keep workers calm and productive (probable).\nAn underground AR zine: print is surveilled, so zines hide their real message in AR layers (possible).\nA museum catalog from 2126: future archaeologists photograph 2026 objects and misread what they were for (possible)."],
      ["research", [], "Helen Storey & Tony Ryan, Wonderland: dresses that dissolve in water, the way disposable packaging should. The garment itself performs the argument.\n\nSuzanne Lee, BioCouture: garments grown from bacterial cellulose, real wearable pieces as evidence that a different fashion system could exist.\n\nNear Future Laboratory, TBD Catalog: near-future products written with real product copy and prices, so the fiction reads as real.\n\nDunne & Raby, Speculative Everything: designed objects as props for thought experiments rather than products to sell.\n\nFrom my professor's feedback: the MIT Trashion Show, where Boston-area students make runway pieces from trash and recycled materials, and designers like EILEEN FISHER and Gabriela Hearst, who already remake old garments or work with deadstock."],
      ["how the idea changed", [], "My first narrowed idea was Calm-Wear. I switched to ReWear because it builds on the custom clothing I already make, connects to my earlier research on textile waste and imagines a future I'd actually want.\n\nThe first version, ReWear Express, critiqued thrift turning into fast fashion, with a new bleached line every 7 days. After feedback, I dropped the weekly cycle, which felt unrealistic, and shifted from only critiquing to imagining a better future for fashion, including the people who make our clothes."],
      ["the jeans, before", ["before-front.jpg", "before-back.jpg"]],
      ["sketch", ["sketch-1.jpg", "sketch-2.jpg"], "I drew the branches straight onto the denim in black, growing them out of the rips that were already there, so the damage becomes part of the design.", "side"],
      ["paint", ["painting-1.jpg", "painting-2.jpg", "painting-3.jpg"], "Then I painted over the lines in white, filling out each branch."],
      ["details", ["detail-branches.jpg", "detail-rip.jpg", "detail-knee.jpg", "detail-star.jpg", "detail-waist-1.jpg", "detail-waist-2.jpg", "detail-leg.jpg"], "Red roots spread along the waistband and down one leg, with blue strokes and a black star by the pocket."],
      ["final image", ["final.jpg"]],
    ],
    captions: {
      "before-front.jpg": "front",
      "before-back.jpg": "back",
      "sketch-1.jpg": "branches drawn out from the rip",
      "sketch-2.jpg": "branches drawn out from the rip",
    },
  },
];

// Projects with `sections` list only their cover in `images`; the rest is filled in
// from the sections, in order, so the lightbox follows the page.
projects.forEach((p) => {
  if (p.sections) p.images = [p.images[0], ...p.sections.flatMap(([, files]) => files)];
});

// Each project's "color world" (page background, text color), taken from its own photos.
const colorWorlds = {
  "flanerie": ["#eceee6", "#3d4a1f"],
  "objects-husky-jerseys": ["#e8d9c0", "#4a3222"],
  "place": ["#efe7da", "#6b3a1a"],
  "speculate-rewear": ["#dfe5ee", "#22385c"],
};

// Process write-up shown on each project's page. Separate paragraphs with a blank line ("\n\n").
const descriptions = {
  "flanerie":
    "A photo journal built around the idea of the flâneur: someone who wanders the city streets with no specific destination, purely to observe and experience modern urban life.\n\nEach day we walked and then journaled about the walk: what we saw and what we did with the camera. Because of that journaling, I wanted the piece to feel as journal-like as possible, so I turned my own handwriting into a font, set the whole journal in it and laid it out in Adobe InDesign.\n\nI shot it on a Canon Rebel, my first time using a \"real\" camera. I photographed everyday scenes around Boston, then layered black-and-white and color within single images to guide where the eye lands. The finished journal is at the end of the page; turn its pages to read it.",
  "objects-husky-jerseys":
    "Three layered wood jerseys made for the Northeastern Women's Volleyball coaches: McGourn, Parkhurst and Snyder. Each one carries a name and the Husky, built up in layers so the stripes and lettering stand out from the jersey.\n\nI started with proposal sketches for a wall fixture, a shelf and a decorative gift, and chose the gift. From there I sketched the jerseys by hand and digitally, tested the idea in paper and cardboard, then drew the final pieces in Illustrator, laser cut and engraved them, and layered and glued them together. The video at the end walks through the whole process.",
  "place":
    "A park in fall, rebuilt in virtual reality from 3D scans. The prompt asked whether a \"place\" can exist in virtual space, and to recreate the essence of one by collaging scanned objects together in VR.\n\nTwo questions from the brief got me started: which places I had experienced directly and personally, and what physical features exist in them. I was also thinking about what in my surroundings could actually be scanned well. I wanted a place with distinct features, colors and an overall feel, which led me to fall as my starting point: I could scan leaves, trees and more. To make it a place and not just a season, I made it a park, scanning the things a park usually has, like benches and trash cans.",
  "speculate-rewear":
    "ReWear is a clothing drop from a speculative future where fashion stops making anything new. Every piece is one of a kind, reworked from thrifted clothes that would otherwise be thrown out, and each one names the person who reworked it.\n\nThe prompt asked us to use speculative design to dream up an alternative to how things work now. What I'm critiquing is fast fashion: its constant new production, the waste it creates and the way it makes everyone dress the same. Less than 1% of used clothing is recycled back into new clothing, and thrifting alone only resells clothes without reimagining them. Reworking whole garments skips those losses.\n\nThe pathway to reality already exists in thrift flips, custom resellers and makers who rework secondhand clothes; ReWear imagines that becoming the main way fashion works. What I want viewers to understand: a drop can feel new and exciting while being built entirely from what already exists.",
};
