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
    title: "Loose Ends",
    tag: "Project 4 · Speculate · Reworked Denim",
    folder: "speculate-loose-ends",
    details: [
      ["project", "04 · Speculate"],
      ["date", "December 2 – 15, 2026"],
      ["made with", "a friend, who added the red, blue and black layer"],
      ["materials", "thrifted ripped jeans from 2nd Street, a resale store; puffy fabric paint in white, red, blue and black"],
      ["tools", "Pinterest board, digital mockups over a photo of the jeans, phone camera"],
    ],
    images: ["final.jpg"],
    sections: [
      ["starting point", [], "The prompt asked for a speculative design project: an object from a possible future that makes people question something about the present. My first ideas were really just things I like making: an AR zine, lavender-oil printed shirts, bubble-letter phrase paintings, bleached clothing and a photo book of objects. None of them were speculative yet, because none had a \"what if\" behind it.\n\nI worked each one into a thought experiment. The zine became a censored future where real messages hide in AR layers. The shirts became Calm-Wear, a lavender uniform employers issue to keep workers calm and productive. The photo book became a museum catalog from 2126, where future archaeologists misread everyday 2026 objects. Working through these taught me that speculative design isn't about the medium. It's about pushing something real one step further so people see it differently."],
      ["brainstorm: four ideas", [], "I started from things I already like making (zines, custom and reworked clothes, photography) and gave each a \"what if\" that turns it into a thought experiment about the present, then used the cone of plausibility to place each one:\n\n1. ReWear. What if fashion stops making anything new, and every clothing drop is one-of-a-kind pieces reworked from thrifted clothes that would otherwise be thrown out? It critiques fast fashion's waste, hidden labor, and everyone dressing the same. Medium: a drop of 5 custom reworked garments + tags, lookbook, drop poster. Preferable.\n\n2. Calm-Wear. What if employers issue lavender-infused shirts to keep workers calm and productive? It critiques corporate wellness culture. Medium: printed, scented shirts + HR paperwork. Probable.\n\n3. Underground AR zine. What if print is surveilled, so zines hide their real message in AR layers? It critiques censorship and algorithmic control of what we see. Medium: printed zine + AR. Possible.\n\n4. Museum catalog from 2126. What if future archaeologists photograph 2026 objects and misread what they were for? It critiques what our stuff says about us. Medium: photography book. Possible.\n\nI chose ReWear because it builds on the custom clothing I already make, connects to my earlier research on textile waste, and imagines a future I would actually want."],
      ["research: artists and designers", [], "These designers use believable objects, and in several cases clothing itself, to question how we make, buy and throw things away.\n\nHelen Storey & Tony Ryan, Wonderland. A fashion designer and a chemist made dresses that dissolve in water, the way disposable plastic packaging should. They critique how much of what we buy is designed to be thrown away. Strategy to borrow: let the garment itself perform the argument.\n\nSuzanne Lee, BioCouture. Lee grew garments from bacterial cellulose to imagine a future where clothes are grown, not manufactured. She critiques fashion's waste and resource use. Strategy to borrow: real, wearable pieces as evidence that a different fashion system could exist.\n\nNear Future Laboratory, TBD Catalog (2014). A mail-order catalog of near-future products written with real product copy and prices. Strategy to borrow: tags, product copy and a drop announcement that make ReWear read as a real brand.\n\nDunne & Raby, Speculative Everything and critical design. They treat designed objects as props for thought experiments rather than products to sell. Strategy to borrow: the drop is a prop that asks viewers which fashion future they want.\n\nFrom my professor's feedback: the MIT Trashion Show has student designers from Boston-area schools make runway pieces from trash and recycled materials, which is close to what I'm doing with thrifted clothes. Ethical designers like EILEEN FISHER (secondhand shops that remake old garments) and Gabriela Hearst (collections using deadstock, made to be kept for years) show what slower, more responsible fashion already looks like."],
      ["research foundation", [], "Dissanayake & Weerasinghe (2021), fabric waste recycling review. Less than 1% of used clothing is recycled back into new clothing. Most recycling turns clothes into lower-value products like insulation, and breaking garments back into fiber shortens and weakens it. The US generates about 17 million tons of textile waste a year, and only around 15% is recycled. Reworking whole garments skips those losses, which is why ReWear reuses instead of recycles.\n\nAngelica et al. (2025), thrifting consumer study. People choose thrift for price, quality and uniqueness, and \"thrift haul\" and \"thrift flip\" content has made it a popular lifestyle. This is the pathway to reality: the habits ReWear depends on already exist.\n\nBuchanan (1992), wicked problems. Textile waste has no single fix. ReWear doesn't claim to solve it; it proposes one possible future for viewers to judge."],
      ["research: my essay", [], "In my essay, \"From Waste to Wardrobe,\" I argued that textile waste is a wicked problem, as Buchanan (1992) describes: it's tangled up in everyday habits, materials and global systems, so no single product or recycling campaign can fix it. I found that clothes usually aren't thrown away because they're finished, but because people lack the skills, tools and community to repair or change them. Thrifting helps, but it only resells clothes without transforming them. Drawing on participatory design, I proposed Second Stitch Studio, a community space where people repair, upcycle and naturally dye clothing together.\n\nWhat I took from it is that sustainability is about how people relate to their clothes, not just materials, and that design works best when it's done with people, not for them. That idea shaped my final project, where I turned the rips in a pair of thrifted jeans into roots and then invited a friend to add their own layer."],
      ["narrowing the idea: ReWear", [], "The concept. ReWear is one clothing drop from a future where fashion doesn't make anything new. The drop is 5 one-of-a-kind pieces, each reused and customized from thrifted clothes that would otherwise be thrown out, and released together like a real brand drop.\n\nThe \"what if.\" In the future, fashion stops producing new clothing. Every drop is made from what already exists. I present the drop as if it comes from that future: the clothes are real, and the framing changes how people see them.\n\nIntent. I want viewers to see an exciting drop first, then realize nothing in it is new. In one sentence: this is what fast fashion could look like if it never made anything new.\n\nGuiding values. Clothing already exists in huge amounts and should be reworked before it is thrown away. Style should be individual, not mass-produced. The people who make our clothes should be visible and fairly paid.\n\nWhat I'm critiquing. Fast fashion's constant new production, the waste it creates, and how it makes everyone dress the same. Thrifting alone doesn't fix this, because it only resells clothes without reimagining them.\n\nPathway to reality. Thrift flips, custom resellers and makers like me already rework thrifted clothes. ReWear imagines that becoming the main way fashion works."],
      ["sketching ideas and making them feel real", [], "I narrowed to clothing because it's what I already make. My first direction was ReWear Express, a fictional brand that buys out thrift stores, bleaches the clothes into each week's trend, and drops a new line every 7 days. It critiqued thrifting turning into fast fashion through hauls and resellers. To make it feel real, I planned hang tags showing the markup (\"Thrifted for $4, now $68\"), expiration dates on each line, and a drop calendar, borrowing Near Future Laboratory's TBD Catalog approach of using real marketing language.\n\nMy professor's feedback pushed me further: what is the future of fast fashion, and can it be sustainable for both the environment and the people who make the clothes? I realized the 7-day cycle was unrealistic and wasn't the point. The real issue was the gap between when clothes go out of style or get damaged and when they're actually worn out. I shifted from only critiquing to imagining a better future: clothes that would be thrown away get reworked instead.\n\nThe plan went from a five-piece drop to a single garment because of time. I sketched several concepts for that one piece:\n\nTrend to Regrowth: barcodes and hashtags breaking apart into sprouts. It felt too literal, using symbols everyone already uses for consumerism.\nRepair Manual: instruction marks around each rip, so the garment teaches the next owner how to fix it.\nLoose Ends: threads unraveling from each rip and tangling together, based on Buchanan's idea of wicked problems.\n\nI built a Pinterest board to define my aesthetic: fine line work, restraint, one or two high-contrast colors, stitches used as graphics, and marks that show a human hand."],
      ["the jeans, before", ["before-front.jpg", "before-back.jpg"], "Thrifted ripped jeans from 2nd Street, a resale store: four rips on the front, a \"THE 90's\" fit label, and the resale tag still attached."],
      ["placement mockups", [], "My prototypes were mostly concept and placement tests before paint touched the jeans. I drew mockups over photos of my jeans, first with flowing smoke-like lines and a red baseball stitch closing one rip, then a denser, more intricate unraveling version inspired by a coral-like puffy paint reference. These showed me where marks should start and how far they should spread."],
      ["sketching on the jeans", ["sketch-1.jpg", "sketch-2.jpg"], "Before any paint, I drew the roots straight onto the denim in black, growing them out of each rip.", "side"],
      ["my roots", ["painting-1.jpg", "painting-2.jpg", "painting-3.jpg", "detail-branches.jpg"], "I painted white roots growing out of each of the four rips, starting right at the frayed edges so the real threads lead into the paint.\n\nI chose puffy paint over embroidery because it's faster, and with a few days left I needed a medium I could finish. It also raises off the fabric, so the marks read as physical, almost like stitching."],
      ["collaboration", ["detail-star.jpg", "detail-knee.jpg"], "I handed the jeans to a friend, who added red branches, blue marks at the small rips near the pocket, and a black star.", "side"],
      ["rework", ["detail-rip.jpg", "detail-waist-1.jpg"], "I went back over my friend's red to refine it, so their marks and mine sit together."],
      ["the process", ["process.mp4"], "Clips from making the jeans, in order: the black sketch, then the white roots, then the red layer."],
      ["what I learned and what changed", [], "Symbols weren't enough. Barcodes and hashtags said what everyone already says. The design got stronger once every mark started from something real on the garment: the rips.\n\nI questioned my own idea. I worried roots and regrowth were a cliché. What made the piece mine wasn't the motif alone but adding a second person's hand, which came straight from my essay on participatory design.\n\nScope had to shrink. A five-piece drop wasn't possible in the time I had. One piece done well says more than five rushed ones.\n\nCollaboration changed the design. My friend's marks are looser and different from mine. Instead of hiding that, I kept it visible, because shared making isn't uniform. Reworking their red became its own kind of negotiation."],
      ["final images", ["final.jpg", "detail-waist-2.jpg", "detail-leg.jpg"]],
      ["sources", [], "Angelica, N., Hasanah, F., Khumayah, S., & Erawati, D. (2025). Thrifting: Consumer perceptions and decisions. Asian Journal of Social and Humanities, 3(10), 1810–1822.\n\nBuchanan, R. (1992). Wicked problems in design thinking. Design Issues, 8(2), 5–21.\n\nDissanayake, D. G. K., & Weerasinghe, D. U. (2021). Fabric waste recycling: A systematic review of methods, applications, and challenges. Materials Circular Economy, 3, Article 24.\n\nSpinuzzi, C. (2005). The methodology of participatory design. Technical Communication, 52(2), 163–174.", "bibliography"],
    ],
    captions: {
      "before-front.jpg": "as I bought them, with the resale tag still on",
      "before-back.jpg": "back",
      "sketch-1.jpg": "the roots sketched in black on the jeans",
      "sketch-2.jpg": "the roots sketched in black on the jeans",
      "process.mp4": "black, then white, then red",
      "painting-3.jpg": "painting the white roots outward from each rip",
      "detail-branches.jpg": "each root starts at the frayed edge, so the real threads lead into the paint",
      "detail-star.jpg": "my friend's layer: blue marks at the small rips by the pocket and a black star",
      "detail-rip.jpg": "my friend's red branches, which I went back over to refine",
      "final.jpg": "Loose Ends, cuffed, with both of our layers",
    },
    crop: { "final.jpg": "whole", "before-front.jpg": "whole", "before-back.jpg": "whole", "process.mp4": "whole" },
    play: { "process.mp4": "click" },
    // The essay, shown as a small book right after the "research: my essay" section.
    booklets: [
      {
        after: "research: my essay",
        label: "From Waste to Wardrobe",
        note: "my essay for Design Perspectives, Dec 2025",
        pages: ["essay-page-1.jpg", "essay-page-2.jpg", "essay-page-3.jpg"],
        pair: true,
        pdf: "essay-from-waste-to-wardrobe.pdf",
      },
      {
        after: "narrowing the idea: ReWear",
        label: "my proposal",
        note: "Project #4 Speculate, the ReWear proposal, Dec 2, 2026",
        pages: ["proposal-page-1.jpg", "proposal-page-2.jpg", "proposal-page-3.jpg", "proposal-page-4.jpg", "proposal-page-5.jpg", "proposal-page-6.jpg"],
        pair: true,
        pdf: "proposal-rewear.pdf",
        pdfLabel: "read the full proposal (PDF)",
      },
    ],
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
  "speculate-loose-ends": ["#dfe5ee", "#22385c"],
};

// Process write-up shown on each project's page. Separate paragraphs with a blank line ("\n\n").
const descriptions = {
  "flanerie":
    "A photo journal built around the idea of the flâneur: someone who wanders the city streets with no specific destination, purely to observe and experience modern urban life.\n\nEach day we walked and then journaled about the walk: what we saw and what we did with the camera. Because of that journaling, I wanted the piece to feel as journal-like as possible, so I turned my own handwriting into a font, set the whole journal in it and laid it out in Adobe InDesign.\n\nI shot it on a Canon Rebel, my first time using a \"real\" camera. I photographed everyday scenes around Boston, then layered black-and-white and color within single images to guide where the eye lands. The finished journal is at the end of the page; turn its pages to read it.",
  "objects-husky-jerseys":
    "Three layered wood jerseys made for the Northeastern Women's Volleyball coaches: McGourn, Parkhurst and Snyder. Each one carries a name and the Husky, built up in layers so the stripes and lettering stand out from the jersey.\n\nI started with proposal sketches for a wall fixture, a shelf and a decorative gift, and chose the gift. From there I sketched the jerseys by hand and digitally, tested the idea in paper and cardboard, then drew the final pieces in Illustrator, laser cut and engraved them, and layered and glued them together. The video at the end walks through the whole process.",
  "place":
    "A park in fall, rebuilt in virtual reality from 3D scans. The prompt asked whether a \"place\" can exist in virtual space, and to recreate the essence of one by collaging scanned objects together in VR.\n\nTwo questions from the brief got me started: which places I had experienced directly and personally, and what physical features exist in them. I was also thinking about what in my surroundings could actually be scanned well. I wanted a place with distinct features, colors and an overall feel, which led me to fall as my starting point: I could scan leaves, trees and more. To make it a place and not just a season, I made it a park, scanning the things a park usually has, like benches and trash cans.",
  "speculate-loose-ends":
    "Clothes rarely get thrown away because they're finished. They get thrown away because of a rip, a bad fit or a trend moving on, and because most people don't have the skills, tools or community to rework them. Less than 1% of used clothing is recycled back into new clothing (Dissanayake & Weerasinghe, 2021).\n\nThese jeans had already been resold once at 2nd Street. Thrifting kept them in circulation, but it didn't change them. Each rip, the reason they could be discarded, becomes the place they take root and stay. The cuffs fix the length without cutting anything, solving another common reason clothes get tossed.\n\nThe two layers matter most. My white roots and my friend's red, blue and black show that design can happen with people, not just for them (Spinuzzi, 2005). The future of fashion I'm imagining isn't faster. It's slower, shared and repairable.",
};
