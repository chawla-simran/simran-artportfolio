/* ==========================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT TO ADD YOUR WORK.
   Copy a block, paste it below the last one, change the text.
   Keep the commas and quotes exactly as they are.
   ========================================================== */

const SITE = {
  name: "Simran Chawla",
  email: "4simranc@gmail.com",

  about: "Hi! I'm Simran, a student filmmaker, photographer, and storyteller based in California. I've always been drawn to the ways people express themselves and the stories that can be told through different forms of art. Whether I'm behind a camera, developing a film idea, or capturing a moment through photography, I enjoy finding ways to turn everyday experiences into something meaningful. I'm especially interested in how visual storytelling can capture emotions, preserve memories, and offer different perspectives. This portfolio is a collection of my creative work, experiments, and ideas. I hope you enjoy exploring it!",

  featured: {
    film: { title: "Video Introduction", url: "https://youtu.be/UBm_fAgxfGQ" },
    photos: [
      { src: "assets/photography/eiffel-street.jpg", alt: "The Eiffel Tower rising behind Parisian apartment buildings" },
      { src: "assets/photography/backyard-sunburst.jpg", alt: "A sunburst behind a fence and oak trees", position: "65% 40%" },
      { src: "assets/photography/lighthouse.jpg", alt: "A lighthouse on a cliff above a wide, dark sea" },
      { src: "assets/photography/bag-detail.jpg", alt: "Colorful patterned fanny packs hanging on a rack" },
    ],
  },

  // {
  //   title: "Film title",
  //   url: "youtube link",
  //   role: "role",
  //   description: "description",
  // },
  films: {
    sfa: [
      {
        title: "One Last Question",
        url: "https://youtu.be/l_yx-tgjTRM",
        role: "Director, Writer",
        description: "Evelyn Lee is a girl with a troubled past. When an opportunity for an job interview comes up she takes it with no hesitation. Yet when the questions become weirder and weirder and the interviewer starts to bring up her past, she wonders what sort of interview she signed herself up for.",
      },
      {
        title: "To the Next Artist",
        url: "https://youtu.be/r2Oi3gdyqpc",
        role: "Lead Actor, Cinematographer",
        description: "After receiving a mysterious letter in the mail, a young girl searches for a missing work of art.",
      },
      {
        title: "Alone",
        url: "https://youtu.be/7Aknx5JLrlw",
        role: "Lead Actor",
        description: "Film Trailer",
      },
    ],
    personal: [
      { title: "Video Introduction", url: "https://youtu.be/UBm_fAgxfGQ" },
      { title: "Decades Project: 1970s", url: "https://youtu.be/HCT2NbqPPws" },
      { title: "Balutsav: Grade 11", url: "https://youtu.be/CN-7sZ-O0cE" },
    ],
  },

  // {
  //   title: "Script title",
  //   description: "One or two sentences about it.",
  //   thumbnail: "assets/scripts/script-title.jpg",
  //   pdf: "assets/scripts/script-title.pdf",
  // },
  scripts: [
     {
        title: "One Last Question",
        description: "I wrote the script for a Student Filmmakers Association short film: One Last Question.",
        pdf: "assets/scripts/simranchawla_onelastquestion_script.pdf"
     },
     {
        title: "Dhurva Tara",
        description: "Dhruva Tara is a short stage play based on the Hindu story of Prince Dhruva and his journey to becoming the North Star. I adapted the traditional story into a script for a fifth-grade performance at Chinmaya Mission, incorporating dialogue, narration, and characters to bring the story to life. The play explores themes of faith, determination, and devotion through Dhruva's journey.",
        pdf: "assets/scripts/simranchawla_dhruvatarascript.pdf"
     }
  ],

  // {
  //   title: "header",
  //   photos: [
  //      { src: "assests/photography/photoname.jpg", alt: "description" },
  //      repeat as necessary
  //   ],
  // },
  photography: [
    {
      title: "Architecture",
      photos: [
        { src: "assets/photography/arles-arches.jpg", alt: "Arches of the Arles amphitheatre in late golden light" },
        { src: "assets/photography/eiffel-street.jpg", alt: "The Eiffel Tower rising behind Parisian apartment buildings" },
        { src: "assets/photography/musee-dorsay.jpg", alt: "Mus\u00e9e d\u2019Orsay seen from the Seine under a dusk sky" },
        { src: "assets/photography/vegas-eiffel.jpg", alt: "A lit Eiffel Tower replica rising between buildings at night" },
        { src: "assets/photography/venetian-canal.jpg", alt: "A canal, brick footbridge and gondola in a Venice-themed resort" },
        { src: "assets/photography/atlantis-lagoon.jpg", alt: "Pink resort towers behind a teal lagoon under a stormy sky" },
      ],
    },
    {
      title: "Streets & Cityscapes",
      photos: [
        { src: "assets/photography/metropolitain.jpg", alt: "Art Nouveau M\u00e9tropolitain sign below Haussmann-style buildings" },
        { src: "assets/photography/san-sebastian-church.jpg", alt: "A baroque church facade framed by a narrow street in San Sebasti\u00e1n" },
        { src: "assets/photography/san-sebastian-street.jpg", alt: "A narrow old-town street with balconies and an arched passage" },
        { src: "assets/photography/hard-rock-guitar.jpg", alt: "A giant guitar mounted on a glass-fronted building above a neon-lit entrance" },
      ],
    },
    {
      title: "Interiors",
      photos: [
        { src: "assets/photography/louvre-gallery.jpg", alt: "Arched skylights and gilded cornices in a museum gallery" },
        { src: "assets/photography/louvre-staircase.jpg", alt: "A glass-railed spiral staircase beneath a diamond-pattern skylight" },
        { src: "assets/photography/airport-lounge.jpg", alt: "A row of leather stools beneath an arched wooden ceiling in an airport" },
        { src: "assets/photography/hotel-atrium.jpg", alt: "A hotel atrium with curved balconies and a pool" },
        { src: "assets/photography/lanterns.jpg", alt: "Red lanterns hanging through a glass-roofed shopping center" },
        { src: "assets/photography/versailles.jpg", alt: "A stairwell beside a reflective metal wall with warm light" },
        { src: "assets/photography/restaurant-chandelier.jpg", alt: "A beaded chandelier and a glowing lantern in a dim restaurant" },
        { src: "assets/photography/tao-buddha.jpg", alt: "A seated Buddha statue lit below hanging lanterns and a calligraphy-covered ceiling" },
      ],
    },
    {
      title: "Sculpture",
      photos: [
        { src: "assets/photography/marly-horses.jpg", alt: "A rearing horse and handler statue beneath a glass roof in a museum courtyard" },
        { src: "assets/photography/louvre-bust.jpg", alt: "A marble bust beside tall marble columns with gilded bases" },
        { src: "assets/photography/sphinx-tanis.jpg", alt: "A granite sphinx on a pedestal between stone columns" },
        { src: "assets/photography/glass-garden.jpg", alt: "Red and orange blown-glass sculptures climbing a glasshouse roof" },
        { src: "assets/photography/vegas-liberty.jpg", alt: "A Statue of Liberty replica beside a flagpole against a deep blue sky" },
      ],
    },
    {
      title: "Light & Atmosphere",
      photos: [
        { src: "assets/photography/backyard-sunburst.jpg", alt: "A sunburst behind a fence and oak trees" },
        { src: "assets/photography/fountain-dusk.jpg", alt: "A tiered fountain silhouetted against a sunset sky" },
        { src: "assets/photography/wing-clouds.jpg", alt: "An airplane wing above sunlit clouds" },
        { src: "assets/photography/wing-sunset.jpg", alt: "Sunset through a rain-spotted airplane window" },
        { src: "assets/photography/pool-dusk.jpg", alt: "A backyard pool reflecting a dramatic dusk sky" },
        { src: "assets/photography/street-sunset.jpg", alt: "Two tall conifers silhouetted against a sunset over a quiet street" },
      ],
    },
    {
      title: "Landscape",
      photos: [
        { src: "assets/photography/grande-plage.jpg", alt: "Rocks and surf on the Grande Plage shoreline" },
        { src: "assets/photography/lighthouse.jpg", alt: "A lighthouse on a cliff above a wide, dark sea" },
        { src: "assets/photography/transmission-tower.jpg", alt: "A transmission tower silhouetted against cloudy sky" },
        { src: "assets/photography/san-sebastian-beach.jpg", alt: "Waves rolling onto a city beach backed by apartment buildings and hills" },
        { src: "assets/photography/truss-bridge.jpg", alt: "A white steel truss bridge behind tall grass and a bare tree" },
      ],
    },
    {
      title: "Flags",
      photos: [
        { src: "assets/photography/industrial-flag.jpg", alt: "A weathered American flag above an industrial structure at dusk" },
        { src: "assets/photography/french-flag.jpg", alt: "A French tricolor flying over a stone balustrade" },
        { src: "assets/photography/spanish-flag.jpg", alt: "A Spanish flag hanging from a pole on a stone building" },
        { src: "assets/photography/monaco-flag.jpg", alt: "A flag above a tower seen down a narrow, shuttered street in Monaco" },
      ],
    },
    {
      title: "Detail & Still Life",
      photos: [
        { src: "assets/photography/airport-ceiling.jpg", alt: "A sculpted white coffered ceiling flowing into a column" },
        { src: "assets/photography/bag-detail.jpg", alt: "Colorful patterned fanny packs hanging on a rack" },
        { src: "assets/photography/matcha-boba.jpg", alt: "A matcha boba drink beside a small ceramic vase" },
        { src: "assets/photography/potluck-table.jpg", alt: "A plate of fries, strawberries and mousse on a table set outdoors" },
        { src: "assets/photography/gilded-ceiling-corner.jpg", alt: "Winged figures, gilded plasterwork and a skylight in the corner of a museum ceiling" },
        { src: "assets/photography/zoltar.jpg", alt: "A fortune-teller machine with a glowing crystal ball in red neon light" },
        { src: "assets/photography/sunglasses-display.jpg", alt: "Rows of boxed sunglasses on a wooden pegboard" },
      ],
    },
  ],

  // Same idea for assets/gallery/
  gallery: [],
};
