/*
  Beyond Work galleries — the single source of content for beyond.html and gallery.html.

  To add artwork:
    1. Put the image in assets/images/beyond/<category-id>/  (e.g. assets/images/beyond/sketches/owl.jpg)
    2. Add an item to an album below:  { src: DIR + "sketches/owl.jpg", caption: "Owl — pencil, 2024" }
  Optional per item: alt (defaults to caption), tall: true / wide: true (bigger tile).
  Optional per category: link: { href, label, handle } — shown as a "see more" button on the gallery page.
  Albums group work inside a category (e.g. one album per trip); title and text are optional.
  Set hidden: true on an album to keep it in this file but hide it from the site.
  A category with no items shows "Coming soon" on the live site.
*/
window.BEYOND = (() => {
  const DIR = "assets/images/beyond/";

  return {
    CATEGORIES: [
      {
        id: "sketches",
        title: "Sketches and Illustration",
        icon: "✏️",
        tint: "coral",
        summary: "Helps me express my creativity and relax.",
        intro: "Pencil, ink, colour and digital illustration — drawing is how I unwind and keep my eye for form, light and detail sharp.",
        link: { href: "https://www.instagram.com/moltenchocolatee/", label: "See more on Instagram", handle: "@moltenchocolatee" },
        cover: DIR + "sketches/illustration/eagle.webp",
        albums: [
          {
            title: "Digital illustration",
            text: "Low-poly art, Adobe XD illustrations and positive & negative space studies.",
            items: [
              { src: DIR + "sketches/illustration/eagle.webp", caption: "Bald eagle — low-poly" },
              { src: DIR + "sketches/illustration/il-11-CTPGDGdJbNH.jpg", caption: "Lone tree of Lake Wanaka, NZ — Adobe XD" },
              { src: DIR + "sketches/illustration/il-12-CPoJJmyDvNa.jpg", caption: "Theyyam face painting — Adobe XD" },
              { src: DIR + "sketches/illustration/il-04-Cja3CpIj2NT.webp", caption: "Trip — low-poly · Inktober 2022" },
              { src: DIR + "sketches/illustration/il-10-CTcwixnBUWu.jpg", caption: "Boab prison tree — Adobe XD" },
              { src: DIR + "sketches/illustration/il-03-B_MgxqCpR41.jpg", caption: "Chibi warrior" },
              { src: DIR + "sketches/illustration/armadillo.webp", caption: "Armadillo — low-poly" },
              { src: DIR + "sketches/illustration/il-13-CPYW9swDupT.jpg", caption: "Concheros ritual dance — Adobe XD" },
              { src: DIR + "sketches/illustration/il-15-CL4LbLTpTqY.jpg", caption: "Balloons — after a photograph by @mmuheisen" },
              { src: DIR + "sketches/illustration/il-01-B-SmZkhJwgd.jpg", caption: "Uchchaihshravas — Ride of Bali" },
              { src: DIR + "sketches/illustration/winged-heart.webp", caption: "Winged heart — low-poly" },
              { src: DIR + "sketches/illustration/il-14-CNevSYHpCbK.jpg", caption: "Sisters" },
              { src: DIR + "sketches/illustration/il-02-B-leFJ4pqf-.jpg", caption: "Work from home" },
              { src: DIR + "sketches/illustration/mosquito.webp", caption: "Mosquito — low-poly" },
              { src: DIR + "sketches/illustration/il-16-B9oyTC_JVxG.jpg", caption: "Expensive could be your ideas" },
              { src: DIR + "sketches/illustration/keys.webp", caption: "Keys — low-poly" },
              { src: DIR + "sketches/illustration/wine-glass.webp", caption: "Wine glass — low-poly" },
              { src: DIR + "sketches/illustration/il-07-CVLSNuoJuR7.jpg", caption: "Moon — positive & negative space · Inktober 2021" },
              { src: DIR + "sketches/illustration/il-06-CVTCNAivZtX.jpg", caption: "Fuzzy — positive & negative space · Inktober 2021" },
              { src: DIR + "sketches/illustration/il-08-CVA-L7qsfpb.jpg", caption: "Tick — positive & negative space · Inktober 2021" },
              { src: DIR + "sketches/illustration/il-09-CUulGgkpMLi.webp", caption: "Fan — positive & negative space · Inktober 2021" },
              { src: DIR + "sketches/illustration/il-05-CVtD0FcBVCu.jpg", caption: "Risk — positive & negative space · Inktober 2021" },
            ],
          },
          {
            title: "Sketches",
            text: "Ink and pencil sketches — many drawn for the daily Inktober challenge (2018–2020).",
            items: [
              { src: DIR + "sketches/instagram/sk-13-CAvJpw0Je9f.jpg", caption: "Circle of life" },
              { src: DIR + "sketches/instagram/sk-02-Bo1-AtbAurX.jpg", caption: "Whale — save water, save whales · Inktober 2018" },
              { src: DIR + "sketches/instagram/sk-11-B4P0fzsJDU3.jpg", caption: "Uchchaihshravas — Ride · Inktober 2019" },
              { src: DIR + "sketches/instagram/sk-14-CA-Dr4hp46E.jpg", caption: "The Dinka tribe — after a photograph" },
              { src: DIR + "sketches/instagram/sk-05-BpKbv2wgCJt.jpg", caption: "Breakable · Inktober 2018" },
              { src: DIR + "sketches/instagram/sk-20-CG0SnS0pV1B.jpg", caption: "The giant moon puffer in the sky" },
              { src: DIR + "sketches/instagram/sk-08-BpempMuAZ8a.jpg", caption: "Stretch — inspired by Kayan women · Inktober 2018" },
              { src: DIR + "sketches/instagram/sk-15-CBc7tvVp9TG.jpg", caption: "The Hunt — poster study" },
              { src: DIR + "sketches/instagram/sk-01-BozT0_YAMoc.jpg", caption: "Cruel · Inktober 2018" },
              { src: DIR + "sketches/instagram/sk-16-CF0GoooJJpN.jpg", caption: "Matsya avatar — Fish · Inktober 2020" },
              { src: DIR + "sketches/instagram/sk-09-B308PTAFuvr.jpg", caption: "Misfit — plant is not garbage · Inktober 2019" },
              { src: DIR + "sketches/instagram/sk-18-CG5Xmz_poo2.jpg", caption: "Masquerade elephant" },
              { src: DIR + "sketches/instagram/sk-04-BpC9OVfgl7m.jpg", caption: "Swollen · Inktober 2018" },
              { src: DIR + "sketches/instagram/sk-17-CF-LunDJ-5J.jpg", caption: "Wolverine claws — Blade · Inktober 2020" },
              { src: DIR + "sketches/instagram/sk-07-BpX9-3NgtcK.jpg", caption: "Muddy moon · Inktober 2018" },
              { src: DIR + "sketches/instagram/sk-19-CJ5nksvJn4_.jpg", caption: "The mask" },
              { src: DIR + "sketches/instagram/sk-06-BpMVue_A0vc.jpg", caption: "Drain · Inktober 2018" },
              { src: DIR + "sketches/instagram/sk-12-B4U0bzvJj8Y.jpg", caption: "Catch · Inktober 2019" },
              { src: DIR + "sketches/instagram/sk-03-BopfR5wgiDu.jpg", caption: "Exhausted · Inktober 2018" },
              { src: DIR + "sketches/instagram/sk-10-B3P2gYOFgdf.jpg", caption: "Freeze · Inktober 2019" },
            ],
          },
          {
            title: "Colour & ink",
            hidden: true,
            text: "Pencil colours, watercolour and ink — still life, landscapes and stories.",
            items: [
              { src: DIR + "sketches/flowers_bouque.jpg", caption: "Bouquet" },
              { src: DIR + "sketches/rose.jpg", caption: "Rose and butterfly" },
              { src: DIR + "sketches/swan-pen.jpg", caption: "Swan — ink" },
              { src: DIR + "sketches/desert.jpg", caption: "Desert" },
              { src: DIR + "sketches/volcano.jpg", caption: "Sunrise" },
              { src: DIR + "sketches/dracula.jpg", caption: "Rainy night" },
              { src: DIR + "sketches/shadow_run.jpg", caption: "Chasing shadows" },
              { src: DIR + "sketches/earth.jpg", caption: "On top of the world" },
              { src: DIR + "sketches/hunting.jpg", caption: "The hunt" },
              { src: DIR + "sketches/peace.jpg", caption: "Peace" },
              { src: DIR + "sketches/table.jpg", caption: "Still life" },
              { src: DIR + "sketches/cup.jpg", caption: "Coffee" },
              { src: DIR + "sketches/fish_tank.jpg", caption: "Aquarium" },
            ],
          },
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
        cover: DIR + "craft/lotus2.jpg",
        albums: [
          {
            title: "3D origami",
            text: "Hundreds of folded paper units, assembled piece by piece.",
            items: [
              { src: DIR + "craft/3d_swan.jpg", caption: "Swan" },
              { src: DIR + "craft/3d_swan2.jpg", caption: "Swan — side view" },
              { src: DIR + "craft/vase3.jpg", caption: "Vase" },
              { src: DIR + "craft/lotus2.jpg", caption: "Lotus" },
            ],
          },
          {
            title: "Quilling",
            text: "Rolled paper strips shaped into flowers and textures.",
            items: [
              { src: DIR + "craft/quilling2.jpg", caption: "Quilled flowers" },
              { src: DIR + "craft/quilling_pots.jpg", caption: "Flower pots" },
              { src: DIR + "craft/feather_peacock.jpg", caption: "Peacock" },
            ],
          },
          {
            title: "Paper craft",
            text: "",
            items: [
              { src: DIR + "craft/bookmark.jpg", caption: "Monster corner bookmarks" },
              { src: DIR + "craft/butterflies.jpg", caption: "Butterfly wall" },
            ],
          },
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
