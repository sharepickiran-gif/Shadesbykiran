/* ================================================================
   GALLERY LIST — Shades by Kiran
   ================================================================
   This is the ONLY file you need to touch to change which drawings
   appear in the gallery. You do not need to edit index.html.

   REMOVE / HIDE a drawing:
     Find its line below and change   show: true   to   show: false
     The drawing disappears from the site (counts, filter chips and
     the enlarged view update themselves). Nothing is deleted —
     change it back to true any time to bring it back.
     Example:  { title: "Sage", ..., show: false },

   RENAME a drawing:
     Edit the text inside title: "..."  on its line.

   CHANGE ITS MEDIUM:
     Edit medium: "..." . Spell it exactly like the other entries
     of that medium, or a new filter chip will be created for it.

   ADD a new photo:
     1. Put the image file in  assets/gallery/<medium-folder>/
        (web size is best: longest side about 1200px, .jpg)
     2. Optional but recommended for fast loading: put a small copy
        (longest side about 640px) at the matching path under
        assets/gallery-thumbs/<medium-folder>/
        If you skip this, just point thumb: at the same file as image:.
     3. Copy any entry line below, paste it under the right medium,
        and change title, medium, image, thumb, width and height.
        width/height are the image's pixel size (used only to reserve
        space while loading — if unsure, leave them out entirely).

   Order: entries appear in the order listed here within each medium.
   GALLERY_MEDIUM_ORDER below controls the order of the filter chips.

   Easier still: use the helper script (see assets/README-EDITING.md):
     python3 assets/tools/gallery.py list
     python3 assets/tools/gallery.py hide "Sage"
     python3 assets/tools/gallery.py show "Sage"
   ================================================================ */

var GALLERY_MEDIUM_ORDER = ["Paintings", "Colour Pencil", "Graphite & Charcoal", "Pen Drawings", "Sanguine", "Pastels", "Digital Works", "Cartoon", "Lenticular"];

var GALLERY = [

  /* ---------- Paintings ---------- */
  { title: "Athira Poo", medium: "Paintings", image: "assets/gallery/paintings/paintings-001.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-001.jpg", width: 866, height: 1200, show: true },
  { title: "Paintings 2", medium: "Paintings", image: "assets/gallery/paintings/paintings-002.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-002.jpg", width: 853, height: 1200, show: true },
  { title: "Ganesh", medium: "Paintings", image: "assets/gallery/paintings/paintings-003.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-003.jpg", width: 923, height: 1200, show: true },
  { title: "Paintings 4", medium: "Paintings", image: "assets/gallery/paintings/paintings-004.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-004.jpg", width: 1200, height: 1067, show: true },
  { title: "Paintings 5", medium: "Paintings", image: "assets/gallery/paintings/paintings-005.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-005.jpg", width: 1129, height: 1200, show: false },
  { title: "Paintings 6", medium: "Paintings", image: "assets/gallery/paintings/paintings-006.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-006.jpg", width: 1200, height: 1200, show: true },
  { title: "Paintings 7", medium: "Paintings", image: "assets/gallery/paintings/paintings-007.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-007.jpg", width: 1085, height: 1200, show: false },
  { title: "Paintings 8", medium: "Paintings", image: "assets/gallery/paintings/paintings-008.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-008.jpg", width: 900, height: 1200, show: false },
  { title: "Paintings 9", medium: "Paintings", image: "assets/gallery/paintings/paintings-009.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-009.jpg", width: 889, height: 1200, show: true },
  { title: "Mix", medium: "Paintings", image: "assets/gallery/paintings/paintings-010.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-010.jpg", width: 1200, height: 900, show: true },
  { title: "Paintings 11", medium: "Paintings", image: "assets/gallery/paintings/paintings-011.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-011.jpg", width: 1200, height: 675, show: true },
  { title: "Paintings 12", medium: "Paintings", image: "assets/gallery/paintings/paintings-012.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-012.jpg", width: 827, height: 1200, show: false },
  { title: "Paintings 13", medium: "Paintings", image: "assets/gallery/paintings/paintings-013.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-013.jpg", width: 1200, height: 847, show: true },
  { title: "Paintings 14", medium: "Paintings", image: "assets/gallery/paintings/paintings-014.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-014.jpg", width: 900, height: 1200, show: true },
  { title: "Paintings 15", medium: "Paintings", image: "assets/gallery/paintings/paintings-015.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-015.jpg", width: 784, height: 1200, show: true },
  { title: "Paintings 16", medium: "Paintings", image: "assets/gallery/paintings/paintings-016.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-016.jpg", width: 784, height: 1200, show: false },
  { title: "Paintings 17", medium: "Paintings", image: "assets/gallery/paintings/paintings-017.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-017.jpg", width: 883, height: 1200, show: true },
  { title: "Paintings 18", medium: "Paintings", image: "assets/gallery/paintings/paintings-018.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-018.jpg", width: 841, height: 841, show: true },
  { title: "Paintings 19", medium: "Paintings", image: "assets/gallery/paintings/paintings-019.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-019.jpg", width: 841, height: 841, show: true },
  { title: "Self Acrylic", medium: "Paintings", image: "assets/gallery/paintings/paintings-020.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-020.jpg", width: 837, height: 1200, show: true },
  { title: "Shiva2", medium: "Paintings", image: "assets/gallery/paintings/paintings-021.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-021.jpg", width: 905, height: 1200, show: true },
  { title: "Sivabuddha", medium: "Paintings", image: "assets/gallery/paintings/paintings-022.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-022.jpg", width: 1200, height: 1168, show: true },
  { title: "Paintings 23", medium: "Paintings", image: "assets/gallery/paintings/paintings-023.jpg", thumb: "assets/gallery-thumbs/paintings/paintings-023.jpg", width: 927, height: 1200, show: true },

  /* ---------- Colour Pencil ---------- */
  { title: "Colour Pencil 1", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-001.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-001.jpg", width: 960, height: 1200, show: false },
  { title: "Anjusha", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-002.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-002.jpg", width: 1160, height: 1200, show: true },
  { title: "Anoop", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-003.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-003.jpg", width: 849, height: 1200, show: true },
  { title: "Anoopwip", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-004.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-004.jpg", width: 906, height: 1200, show: true },
  { title: "Apple", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-005.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-005.jpg", width: 1200, height: 1170, show: true },
  { title: "Avengers", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-006.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-006.jpg", width: 753, height: 1200, show: true },
  { title: "Bulbbul", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-007.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-007.jpg", width: 1200, height: 826, show: true },
  { title: "Drsreekuty", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-008.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-008.jpg", width: 1080, height: 1080, show: true },
  { title: "Colour Pencil 9", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-009.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-009.jpg", width: 955, height: 1200, show: true },
  { title: "Lavanya Dad", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-010.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-010.jpg", width: 890, height: 1200, show: true },
  { title: "lavanya Ammooma", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-011.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-011.jpg", width: 1200, height: 892, show: true },
  { title: "Leonard", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-012.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-012.jpg", width: 874, height: 1200, show: true },
  { title: "Nathel", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-013.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-013.jpg", width: 960, height: 1200, show: false },
  { title: "Colour Pencil 14", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-014.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-014.jpg", width: 841, height: 841, show: true },
  { title: "Colour Pencil 15", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-015.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-015.jpg", width: 841, height: 841, show: true },
  { title: "Colour Pencil 16", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-016.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-016.jpg", width: 804, height: 841, show: true },
  { title: "Colour Pencil 17", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-017.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-017.jpg", width: 841, height: 841, show: true },
  { title: "Colour Pencil 18", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-018.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-018.jpg", width: 841, height: 841, show: true },
  { title: "Colour Pencil 19", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-019.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-019.jpg", width: 841, height: 841, show: true },
  { title: "Colour Pencil 20", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-020.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-020.jpg", width: 841, height: 841, show: true },
  { title: "Sunu D", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-021.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-021.jpg", width: 1025, height: 1200, show: true },
  { title: "Valma", medium: "Colour Pencil", image: "assets/gallery/colour-pencil/colour-pencil-022.jpg", thumb: "assets/gallery-thumbs/colour-pencil/colour-pencil-022.jpg", width: 940, height: 1200, show: true },

  /* ---------- Graphite & Charcoal ---------- */
  { title: "Graphite & Charcoal 1", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-001.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-001.jpg", width: 797, height: 797, show: true },
  { title: "Graphite & Charcoal 2", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-002.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-002.jpg", width: 960, height: 1200, show: true },
  { title: "Graphite & Charcoal 3", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-003.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-003.jpg", width: 1080, height: 1080, show: true },
  { title: "Tovino", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-004.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-004.jpg", width: 1200, height: 1200, show: true },
  { title: "Hanuman", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-005.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-005.jpg", width: 1000, height: 1200, show: true },
  { title: "Graphite & Charcoal 6", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-006.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-006.jpg", width: 833, height: 1200, show: true },
  { title: "Graphite & Charcoal 7", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-007.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-007.jpg", width: 795, height: 1200, show: false },
  { title: "Graphite & Charcoal 8", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-008.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-008.jpg", width: 1070, height: 1200, show: true },
  { title: "Graphite & Charcoal 9", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-009.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-009.jpg", width: 902, height: 1200, show: true },
  { title: "Graphite & Charcoal 10", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-010.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-010.jpg", width: 960, height: 1200, show: true },
  { title: "Graphite & Charcoal 11", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-011.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-011.jpg", width: 1148, height: 1200, show: true },
  { title: "Graphite & Charcoal 12", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-012.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-012.jpg", width: 1200, height: 1200, show: true },
  { title: "Logan", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-013.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-013.jpg", width: 897, height: 1200, show: true },
  { title: "Graphite & Charcoal 14", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-014.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-014.jpg", width: 900, height: 1200, show: true },
  { title: "Parvathy", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-015.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-015.jpg", width: 1116, height: 1200, show: true },
  { title: "Ponnu3", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-016.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-016.jpg", width: 858, height: 1200, show: true },
  { title: "Potter", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-017.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-017.jpg", width: 869, height: 1200, show: true },
  { title: "Graphite & Charcoal 18", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-018.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-018.jpg", width: 841, height: 793, show: true },
  { title: "Graphite & Charcoal 19", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-019.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-019.jpg", width: 841, height: 841, show: false },
  { title: "Graphite & Charcoal 20", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-020.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-020.jpg", width: 807, height: 841, show: true },
  { title: "Graphite & Charcoal 21", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-021.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-021.jpg", width: 673, height: 841, show: true },
  { title: "Shobhana", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-022.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-022.jpg", width: 1200, height: 1039, show: true },
  { title: "Sis", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-023.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-023.jpg", width: 1200, height: 1062, show: true },
  { title: "Vroldman", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-024.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-024.jpg", width: 923, height: 1200, show: true },
  { title: "Wick2", medium: "Graphite & Charcoal", image: "assets/gallery/graphite-charcoal/graphite-charcoal-025.jpg", thumb: "assets/gallery-thumbs/graphite-charcoal/graphite-charcoal-025.jpg", width: 728, height: 1200, show: true },

  /* ---------- Pen Drawings ---------- */
  { title: "Eyespen2", medium: "Pen Drawings", image: "assets/gallery/pen-drawings/pen-drawings-001.jpg", thumb: "assets/gallery-thumbs/pen-drawings/pen-drawings-001.jpg", width: 1200, height: 872, show: true },
  { title: "Pen Drawings 2", medium: "Pen Drawings", image: "assets/gallery/pen-drawings/pen-drawings-002.jpg", thumb: "assets/gallery-thumbs/pen-drawings/pen-drawings-002.jpg", width: 1134, height: 1200, show: true },
  { title: "Keerthana1", medium: "Pen Drawings", image: "assets/gallery/pen-drawings/pen-drawings-003.jpg", thumb: "assets/gallery-thumbs/pen-drawings/pen-drawings-003.jpg", width: 865, height: 1200, show: true },
  { title: "Neeraj", medium: "Pen Drawings", image: "assets/gallery/pen-drawings/pen-drawings-004.jpg", thumb: "assets/gallery-thumbs/pen-drawings/pen-drawings-004.jpg", width: 756, height: 1200, show: true },
  { title: "Sushant", medium: "Pen Drawings", image: "assets/gallery/pen-drawings/pen-drawings-005.jpg", thumb: "assets/gallery-thumbs/pen-drawings/pen-drawings-005.jpg", width: 657, height: 1200, show: true },

  /* ---------- Sanguine ---------- */
  { title: "Ammu Shijith", medium: "Sanguine", image: "assets/gallery/sanguine/sanguine-001.jpg", thumb: "assets/gallery-thumbs/sanguine/sanguine-001.jpg", width: 881, height: 1200, show: false },
  { title: "Anatomy Male", medium: "Sanguine", image: "assets/gallery/sanguine/sanguine-002.jpg", thumb: "assets/gallery-thumbs/sanguine/sanguine-002.jpg", width: 1079, height: 1200, show: false },
  { title: "Sanguine 3", medium: "Sanguine", image: "assets/gallery/sanguine/sanguine-003.jpg", thumb: "assets/gallery-thumbs/sanguine/sanguine-003.jpg", width: 1034, height: 1200, show: true },
  { title: "Sanguine 4", medium: "Sanguine", image: "assets/gallery/sanguine/sanguine-004.jpg", thumb: "assets/gallery-thumbs/sanguine/sanguine-004.jpg", width: 1200, height: 900, show: true },
  { title: "Kunchakko", medium: "Sanguine", image: "assets/gallery/sanguine/sanguine-005.jpg", thumb: "assets/gallery-thumbs/sanguine/sanguine-005.jpg", width: 943, height: 1200, show: true },
  { title: "Mammootythnm", medium: "Sanguine", image: "assets/gallery/sanguine/sanguine-006.jpg", thumb: "assets/gallery-thumbs/sanguine/sanguine-006.jpg", width: 1200, height: 675, show: true },
  { title: "Mirror2", medium: "Sanguine", image: "assets/gallery/sanguine/sanguine-007.jpg", thumb: "assets/gallery-thumbs/sanguine/sanguine-007.jpg", width: 887, height: 1200, show: true },
  { title: "Priyanka Yjhd", medium: "Sanguine", image: "assets/gallery/sanguine/sanguine-008.jpg", thumb: "assets/gallery-thumbs/sanguine/sanguine-008.jpg", width: 900, height: 1200, show: true },
  { title: "Sadguru", medium: "Sanguine", image: "assets/gallery/sanguine/sanguine-009.jpg", thumb: "assets/gallery-thumbs/sanguine/sanguine-009.jpg", width: 927, height: 1200, show: true },
  { title: "Shades By Kiran", medium: "Sanguine", image: "assets/gallery/sanguine/sanguine-010.jpg", thumb: "assets/gallery-thumbs/sanguine/sanguine-010.jpg", width: 1200, height: 1200, show: true },

  /* ---------- Pastels ---------- */
  { title: "Eagle Oilpastels", medium: "Pastels", image: "assets/gallery/pastels/pastels-001.jpg", thumb: "assets/gallery-thumbs/pastels/pastels-001.jpg", width: 1200, height: 1137, show: true },
  { title: "Geethus", medium: "Pastels", image: "assets/gallery/pastels/pastels-002.jpg", thumb: "assets/gallery-thumbs/pastels/pastels-002.jpg", width: 847, height: 1200, show: true },
  { title: "Pastels 3", medium: "Pastels", image: "assets/gallery/pastels/pastels-003.jpg", thumb: "assets/gallery-thumbs/pastels/pastels-003.jpg", width: 1200, height: 885, show: true },
  { title: "Iron Man3", medium: "Pastels", image: "assets/gallery/pastels/pastels-004.jpg", thumb: "assets/gallery-thumbs/pastels/pastels-004.jpg", width: 1200, height: 918, show: true },
  { title: "Pastels 5", medium: "Pastels", image: "assets/gallery/pastels/pastels-005.jpg", thumb: "assets/gallery-thumbs/pastels/pastels-005.jpg", width: 675, height: 1200, show: true },
  { title: "Pastels 6", medium: "Pastels", image: "assets/gallery/pastels/pastels-006.jpg", thumb: "assets/gallery-thumbs/pastels/pastels-006.jpg", width: 806, height: 1200, show: true },
  { title: "Wax", medium: "Pastels", image: "assets/gallery/pastels/pastels-007.jpg", thumb: "assets/gallery-thumbs/pastels/pastels-007.jpg", width: 1200, height: 868, show: true },

  /* ---------- Digital Works ---------- */
  { title: "Digital Works 1", medium: "Digital Works", image: "assets/gallery/digital-works/digital-works-001.jpg", thumb: "assets/gallery-thumbs/digital-works/digital-works-001.jpg", width: 1047, height: 1200, show: true },
  { title: "Digital Works 2", medium: "Digital Works", image: "assets/gallery/digital-works/digital-works-002.jpg", thumb: "assets/gallery-thumbs/digital-works/digital-works-002.jpg", width: 1021, height: 1200, show: true },
  { title: "Budha2", medium: "Digital Works", image: "assets/gallery/digital-works/digital-works-003.jpg", thumb: "assets/gallery-thumbs/digital-works/digital-works-003.jpg", width: 915, height: 1200, show: true },
  { title: "Eyes", medium: "Digital Works", image: "assets/gallery/digital-works/digital-works-004.jpg", thumb: "assets/gallery-thumbs/digital-works/digital-works-004.jpg", width: 1200, height: 549, show: true },
  { title: "Digital Works 5", medium: "Digital Works", image: "assets/gallery/digital-works/digital-works-005.jpg", thumb: "assets/gallery-thumbs/digital-works/digital-works-005.jpg", width: 1200, height: 834, show: true },
  { title: "Digital Works 6", medium: "Digital Works", image: "assets/gallery/digital-works/digital-works-006.jpg", thumb: "assets/gallery-thumbs/digital-works/digital-works-006.jpg", width: 833, height: 877, show: true },
  { title: "Digital Works 7", medium: "Digital Works", image: "assets/gallery/digital-works/digital-works-007.jpg", thumb: "assets/gallery-thumbs/digital-works/digital-works-007.jpg", width: 1140, height: 1200, show: true },

  /* ---------- Cartoon ---------- */
  { title: "Groolverine", medium: "Cartoon", image: "assets/gallery/cartoon/cartoon-001.jpg", thumb: "assets/gallery-thumbs/cartoon/cartoon-001.jpg", width: 817, height: 1200, show: true },
  { title: "Sage2", medium: "Cartoon", image: "assets/gallery/cartoon/cartoon-002.jpg", thumb: "assets/gallery-thumbs/cartoon/cartoon-002.jpg", width: 744, height: 1200, show: false },
  { title: "Sage", medium: "Cartoon", image: "assets/gallery/cartoon/cartoon-003.jpg", thumb: "assets/gallery-thumbs/cartoon/cartoon-003.jpg", width: 744, height: 1200, show: true },
  { title: "Warrior2", medium: "Cartoon", image: "assets/gallery/cartoon/cartoon-004.jpg", thumb: "assets/gallery-thumbs/cartoon/cartoon-004.jpg", width: 907, height: 1200, show: true },
  { title: "Warrior", medium: "Cartoon", image: "assets/gallery/cartoon/cartoon-005.jpg", thumb: "assets/gallery-thumbs/cartoon/cartoon-005.jpg", width: 875, height: 1200, show: true },

  /* ---------- Lenticular ---------- */
  { title: "Lenticular 1", medium: "Lenticular", image: "assets/gallery/lenticular/lenticular-001.jpg", thumb: "assets/gallery-thumbs/lenticular/lenticular-001.jpg", width: 1200, height: 1200, show: false },
  { title: "Lenticular 2", medium: "Lenticular", image: "assets/gallery/lenticular/lenticular-002.jpg", thumb: "assets/gallery-thumbs/lenticular/lenticular-002.jpg", width: 1200, height: 1200, show: true },
  { title: "Lenticular 3", medium: "Lenticular", image: "assets/gallery/lenticular/lenticular-003.jpg", thumb: "assets/gallery-thumbs/lenticular/lenticular-003.jpg", width: 1200, height: 1200, show: false },
  { title: "Lenticular 4", medium: "Lenticular", image: "assets/gallery/lenticular/lenticular-004.jpg", thumb: "assets/gallery-thumbs/lenticular/lenticular-004.jpg", width: 1200, height: 1200, show: false },
  { title: "Lenticular 5", medium: "Lenticular", image: "assets/gallery/lenticular/lenticular-005.jpg", thumb: "assets/gallery-thumbs/lenticular/lenticular-005.jpg", width: 1200, height: 1200, show: true },
  { title: "Lenticular 6", medium: "Lenticular", image: "assets/gallery/lenticular/lenticular-006.jpg", thumb: "assets/gallery-thumbs/lenticular/lenticular-006.jpg", width: 1200, height: 1200, show: true }
];
