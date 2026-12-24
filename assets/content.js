/* ================================================================
   SITE WRITINGS — Shades by Kiran
   ================================================================
   ALL the words on the website live in this one file.
   To change any writing, edit the text between the quotes below
   and save. You do not need to touch index.html.

   Rules that keep it working:
   - Keep the quotes "..." around every piece of text.
   - Keep the comma at the end of each line.
   - If your text contains a double-quote character, write it as \"
     (or simply use 'single quotes' inside the text instead).
   - \n inside a heading means "start a new line here".
   - Paragraphs are lists: each "..." in [ ... ] is one paragraph.
     To add a paragraph, copy a line, paste it, change the words.
     To remove one, delete its whole line.

   Which drawings appear is controlled separately, in
   assets/gallery-data.js  (set show: false to hide one).
   Full guide: assets/README-EDITING.md
   ================================================================ */

var SITE_TEXT = {

  /* Browser tab title + search-engine description */
  pageTitle: "Shades by Kiran — Scientist by profession, Artist by passion",
  metaDescription: "Shades by Kiran: paintings, portraits, commissions and small artwork editions by Kiran — a scientist who paints, and an artist who questions like a scientist.",

  /* Every Instagram link on the site points here */
  instagramUrl: "https://www.instagram.com/shades_by_kiran",

  /* Name shown top-left and in the footer ("by Kiran" is italic gold) */
  brand: { first: "Shades ", italic: "by Kiran" },

  /* Top menu labels */
  nav: {
    story: "Story",
    gallery: "Gallery",
    editions: "Editions",
    tools: "Tools",
    commissions: "Commissions"
  },

  /* ---------- Opening screen ---------- */
  hero: {
    kicker: "Shades by Kiran",
    titleLine1: "Scientist by profession,",
    titleLine2: "Artist by passion",
    tagline: "A scientist who paints, and an artist who questions like a scientist.",
    intro: "My art has grown with me through years of experimentation, across commissioned works, and alongside my academic journey. Each piece is part of my evolution — and a reminder that both science and art are lifelong works in progress.",
    primaryButton: "Artwork editions",
    secondaryButton: "View the work",
    caption: "Drawn with a pen — no eraser, no second chances."
  },

  /* ---------- The story ---------- */
  story: {
    kicker: "The story",
    heading: "Everything I know came\nfrom curiosity",
    caption: "Years of faces, experiments and commissions — one ongoing journey.",
    paragraphs: [
      "I never had a formal education in art. Everything I know has come from curiosity, observation, and learning from the resources I could find along the way. My interest in art began later in life, but once it found me, I have held on to it ever since.",
      "Alongside my journey as an artist, I have worn many hats — working in IT, interior design, teaching, and research. I pursued my MSc and continued into my PhD, all while nurturing my passion for art and creating works that connect with people.",
      "Art has been my constant companion through these changes — a way to balance, to express, and to grow. Each portrait, each painting, is part of that ongoing journey."
    ]
  },

  /* ---------- Gallery ---------- */
  gallery: {
    kicker: "Gallery",
    heading: "Sorted by medium",
    intro: "Years of work from my own archive, grouped by the medium each piece was made in — paintings, colour pencil, graphite & charcoal, pen, sanguine, pastels, digital work, cartoons and lenticular pieces. Choose a medium to see only those pieces; tap any artwork to view it larger, then move through the rest with the arrows.",
    printsNote: "Prints of the paintings are available in different sizes — message me on",
    printsNoteLinkText: "Instagram"
  },

  /* ---------- Artwork editions ---------- */
  editions: {
    kicker: "Artwork editions",
    heading: "Small copies of\noriginal artworks",
    intro: "These are not generic products. Each edition carries an original artwork of mine — and its story — into a small piece you can hold, tilt, and keep close.",

    shivaBuddha: {
      title: "ShivaBuddha — ",
      titleItalic: "ideas never die",
      flipStates: ["Shiva", "Buddha"],
      flipHint: "Move or tap\nto tilt it",
      paragraphs: [
        "For years, this idea lived only in my head. In 2018, Rahul and I finally filled a wall with it — Shiva and Buddha together in a single six-foot painting. Later, my videos were shot standing in front of that wall, and that always made me happy.",
        "Then I moved away. Some time later, I heard the wall had been whitewashed. The original painting was gone, forever. Copies of it exist in many places — but the wall itself is lost.",
        "When I felt like expanding that idea once more, this came to me. The first time, it was two subjects in one picture. This time, it is two pictures on one surface. Tilt it: Shiva. Tilt again: Buddha.",
        "Buying art is often something ordinary people feel is not for them. But art becomes truly people's art only when it reaches them — and artists have a part to play in that. These small editions are one way I am trying."
      ],
      sign: "— Kiran",
      spec: "3×3 inch lenticular edition · strong magnet · ",
      price: "₹300 including shipping",
      button: "Order via Instagram DM"
    },

    invite: {
      title: "The Invite",
      state: "The Invite",
      hint: "Edition\nin preparation",
      paragraphs: [
        "This drawing took months of patience.",
        "In it, Jesus invites you to sit beside Him at the table, to share His bread and wine — His Body and Blood — at the Last Supper.",
        "Even though He is only in His mid-thirties, He appears older and wiser, as though He has already lived through a lifetime of human experiences. His kind gaze stays on you, patiently waiting for your response to His invitation."
      ],
      sign: "— Kiran",
      spec: "From my original Polychromos coloured-pencil drawing, 12×12 inch · 3×3 inch lenticular edition · strong magnet",
      button: "Register interest on Instagram"
    }
  },

  /* ---------- Science × Art ---------- */
  science: {
    kicker: "Science × Art",
    heading: "Where the two\nworlds meet",
    paragraphs: [
      "My research life and my art life keep crossing paths. This small edition flips between Bharati and Maitri — India's research stations in Antarctica — two outposts of science at the end of the world, carried on one small surface.",
      "Tilt it, and one station becomes the other."
    ],
    flipStates: ["Bharati", "Maitri"],
    flipHint: "Move or tap\nto tilt it"
  },

  /* ---------- Free tool: Drawing Assistant ---------- */
  tools: {
    kicker: "Free tool",
    heading: "Drawing Assistant —\ngrid your reference, free",
    text: "The grid method, without the maths headache. Upload a reference photo, overlay a proportional grid, set your paper size, and download a printable PDF. I built it for my own portrait work — use it for yours.",
    button: "Open Drawing Assistant ↗"
  },

  /* ---------- Commissions ---------- */
  commissions: {
    kicker: "Commissions",
    heading: "A portrait of someone\nyou love, drawn by hand",
    text: "For ordering commissioned artwork, or to buy paintings and prints, message me on Instagram. Tell me whose portrait you have in mind, and we will take it from there.",
    button: "@shades_by_kiran on Instagram"
  },

  /* ---------- Footer ---------- */
  footer: {
    text: "Scientist by profession, artist by passion.",
    instagramLabel: "Instagram ↗"
  }
};
