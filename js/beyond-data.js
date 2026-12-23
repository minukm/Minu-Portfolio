/*
  Beyond Work galleries — the single source of content for beyond.html and gallery.html.

  To add artwork:
    1. Put the image in assets/images/beyond/<category-id>/  (e.g. assets/images/beyond/sketches/owl.jpg)
    2. Add an item to an album below:  { src: DIR + "sketches/owl.jpg", caption: "Owl — pencil, 2024" }
  Optional per item: alt (defaults to caption), tall: true / wide: true (bigger tile).
  Albums group work inside a category (e.g. one album per trip); title and text are optional.
  A category with no items shows "Coming soon" on the live site.
*/
window.BEYOND = (() => {
  const DIR = "assets/images/beyond/";

  return {
    CATEGORIES: [
      {
        id: "sketches",
        title: "Sketches",
        icon: "✏️",
        tint: "coral",
        summary: "Helps me express my creativity and relax.",
        intro: "Pencil, ink and charcoal studies — sketching is how I unwind and keep my eye for form, light and detail sharp.",
        cover: "",
        albums: [
          { title: "", text: "", items: [] },
        ],
      },
      {
        id: "embroidery",
        title: "Embroidery",
        icon: "🧵",
        tint: "plum",
        summary: "Slow, stitch-by-stitch storytelling in thread.",
        intro: "Hand embroidery pieces — exploring colour, texture and pattern one stitch at a time.",
        cover: "",
        albums: [
          { title: "", text: "", items: [] },
        ],
      },
      {
        id: "travel",
        title: "Travel",
        icon: "🧭",
        tint: "sky",
        summary: "New places, cultures and adventures across Europe and India.",
        intro: "Photographs from my travels. New places, cultures and adventures — so far I've explored parts of Europe and India.",
        cover: "",
        albums: [
          { title: "", text: "", items: [] },
        ],
      },
      {
        id: "craft",
        title: "Craft making",
        icon: "✂️",
        tint: "mustard",
        summary: "Exploring new techniques — it's always fun to create with my hands.",
        intro: "Handmade crafts and DIY projects. I love exploring new materials and techniques.",
        cover: "",
        albums: [
          { title: "", text: "", items: [] },
        ],
      },
      {
        id: "gardening",
        title: "Gardening",
        icon: "🌱",
        tint: "green",
        summary: "My favourite pastime — learning patience the slow way.",
        intro: "What's growing in my garden — plants, blooms and the occasional harvest.",
        cover: "",
        albums: [
          { title: "", text: "", items: [] },
        ],
      },
    ],
  };
})();
