const SITE = {
  name: "Simran Chawla",
  email: "4simranc@gmail.com",

  about: "Hi! I'm Simran, a student filmmaker and photographer based in California. I've always been drawn to the ways people express themselves and the stories that can be told through different forms of art. Whether I'm behind a camera or developing a film idea, I enjoy finding ways to turn everyday experiences into something meaningful. I'm especially interested in how visual storytelling can capture emotions, preserve memories, and offer different perspectives. This portfolio is a collection of my creative work. I hope you enjoy exploring it!",

  featured: {
    film: { title: "Video Introduction", url: "https://youtu.be/UBm_fAgxfGQ" },
    photos: [
      { src: "assets/photography/eiffel-street.jpg", alt: "The Eiffel Tower rising behind Parisian apartment buildings" },
      { src: "assets/photography/backyard-sunburst.jpg", alt: "A sunburst behind a fence and oak trees", position: "65% 40%" },
      { src: "assets/photography/lighthouse.jpg", alt: "A lighthouse on a cliff above a wide, dark sea" },
      { src: "assets/photography/bag-detail.jpg", alt: "Colorful patterned fanny packs hanging on a rack" },
    ],
    gallery: [
      { src: "assets/gallery/sketch-03.jpg", alt: "A boy in a hooded jacket glancing over his shoulder while holding a guitar" },
      { src: "assets/gallery/sketch-10.jpg", alt: "A boy with headphones around his neck and one hand at his collar" },
      { src: "assets/gallery/sketch-22.jpg", alt: "A boy in a jacket covering his mouth with one hand, glancing sideways" },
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
        { src: "assets/photography/venetian-canal.jpg", alt: "A canal, brick footbridge and gondola in a Venice-themed resort" },
        { src: "assets/photography/atlantis-lagoon.jpg", alt: "Pink resort towers behind a teal lagoon under a stormy sky" },
        { src: "assets/photography/louvre-gallery.jpg", alt: "Arched skylights and gilded cornices in a museum gallery" },
      ],
    },
    {
      title: "Streets & Cityscapes",
      photos: [
        { src: "assets/photography/metropolitain.jpg", alt: "Art Nouveau M\u00e9tropolitain sign below Haussmann-style buildings" },
        { src: "assets/photography/san-sebastian-church.jpg", alt: "A baroque church facade framed by a narrow street in San Sebasti\u00e1n" },
        { src: "assets/photography/san-sebastian-street.jpg", alt: "A narrow old-town street with balconies and an arched passage" },
        { src: "assets/photography/hard-rock-guitar.jpg", alt: "A giant guitar mounted on a glass-fronted building above a neon-lit entrance" },
        { src: "assets/photography/vegas-eiffel.jpg", alt: "A lit Eiffel Tower replica rising between buildings at night" },
        { src: "assets/photography/vegas-liberty.jpg", alt: "A Statue of Liberty replica beside a flagpole against a deep blue sky" },
      ],
    },
    {
      title: "Interiors",
      photos: [
        { src: "assets/photography/louvre-staircase.jpg", alt: "A glass-railed spiral staircase beneath a diamond-pattern skylight" },
        { src: "assets/photography/airport-lounge.jpg", alt: "A row of leather stools beneath an arched wooden ceiling in an airport" },
        { src: "assets/photography/hotel-atrium.jpg", alt: "A hotel atrium with curved balconies and a pool" },
        { src: "assets/photography/lanterns.jpg", alt: "Red lanterns hanging through a glass-roofed shopping center" },
        { src: "assets/photography/versailles.jpg", alt: "A stairwell beside a reflective metal wall with warm light" },
        { src: "assets/photography/restaurant-chandelier.jpg", alt: "A beaded chandelier and a glowing lantern in a dim restaurant" },
        { src: "assets/photography/tao-buddha.jpg", alt: "A seated Buddha statue lit below hanging lanterns and a calligraphy-covered ceiling" },
        { src: "assets/photography/gilded-ceiling-corner.jpg", alt: "Winged figures, gilded plasterwork and a skylight in the corner of a museum ceiling" },
      ],
    },
    {
      title: "Sculpture",
      photos: [
        { src: "assets/photography/marly-horses.jpg", alt: "A rearing horse and handler statue beneath a glass roof in a museum courtyard" },
        { src: "assets/photography/louvre-bust.jpg", alt: "A marble bust beside tall marble columns with gilded bases" },
        { src: "assets/photography/sphinx-tanis.jpg", alt: "A granite sphinx on a pedestal between stone columns" },
        { src: "assets/photography/glass-garden.jpg", alt: "Red and orange blown-glass sculptures climbing a glasshouse roof" },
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
        { src: "assets/photography/zoltar.jpg", alt: "A fortune-teller machine with a glowing crystal ball in red neon light" },
        { src: "assets/photography/sunglasses-display.jpg", alt: "Rows of boxed sunglasses on a wooden pegboard" },
      ],
    },
  ],

  // Same idea for assets/gallery/
  gallery: [
    { src: "assets/gallery/sketch-01.jpg", alt: "Pencil sketch of a boy with hair over his eyes, head bowed and one hand at his chin" },
    { src: "assets/gallery/sketch-02.jpg", alt: "A boy in a basketball jersey sitting on the ground with his arm across his knees, a basketball beside him" },
    { src: "assets/gallery/sketch-18.jpg", alt: "Portrait of a boy with tousled hair and a serious expression" },
    { src: "assets/gallery/sketch-04.jpg", alt: "A long-haired figure in a zip jacket holding a phone, one hand in a pocket" },
    { src: "assets/gallery/sketch-05.jpg", alt: "A boy in a beanie and collared shirt in profile, looking down at his hands" },
    { src: "assets/gallery/sketch-39.jpg", alt: "A boy with wind-swept hair glancing over his shoulder" },
    { src: "assets/gallery/sketch-34.jpg", alt: "A hand making a finger heart with a small heart above it" },
    { src: "assets/gallery/sketch-08.jpg", alt: "A boy in a backwards cap eating a popsicle, drawn in profile" },
    { src: "assets/gallery/sketch-41.jpg", alt: "Two boys side by side, one wide-eyed and shouting, the other tall with glasses and a zip hoodie" },
    { src: "assets/gallery/sketch-10.jpg", alt: "A boy with headphones around his neck and one hand at his collar" },
    { src: "assets/gallery/sketch-11.jpg", alt: "A boy in a beanie and open cardigan wearing a pendant necklace" },
    { src: "assets/gallery/sketch-43.jpg", alt: "A boy in a collared shirt with spiky hair and glasses, head bowed and leaning forward" },
    { src: "assets/gallery/sketch-13.jpg", alt: "A boy in a jacket with round glasses, pushing them up with a smirk" },
    { src: "assets/gallery/sketch-36.jpg", alt: "A web-patterned masked superhero bust with a spider emblem on the chest" },
    { src: "assets/gallery/sketch-15.jpg", alt: "A boy in an oversized hoodie standing with a calm, steady stare" },
    { src: "assets/gallery/sketch-16.jpg", alt: "Close-up of a boy with tousled hair and intense eyes" },
    { src: "assets/gallery/sketch-14.jpg", alt: "A boy resting his chin on his hand and looking at the viewer" },
    { src: "assets/gallery/sketch-03.jpg", alt: "A boy in a hooded jacket glancing over his shoulder while holding a guitar" },
    { src: "assets/gallery/sketch-19.jpg", alt: "The head of a boy in side profile, looking down" },
    { src: "assets/gallery/sketch-20.jpg", alt: "A boy leaning forward with a pendant necklace and a fierce expression" },
    { src: "assets/gallery/sketch-21.jpg", alt: "A boy in side profile with tousled hair, looking down over a high jacket collar" },
    { src: "assets/gallery/sketch-22.jpg", alt: "A boy in a jacket covering his mouth with one hand, glancing sideways" },
    { src: "assets/gallery/sketch-23.jpg", alt: "A boy gripping his hair with one hand, wearing a collar and a tense expression" },
    { src: "assets/gallery/sketch-48.jpg", alt: "A sheet of doodles: an airplane, Snoopy and Woodstock with flowers, a tall smiling log-like figure and a groundhog holding a flower" },
    { src: "assets/gallery/sketch-25.jpg", alt: "A boy in a stand-up collar hugging a long-haired girl, her head resting on his shoulder" },
    { src: "assets/gallery/sketch-26.jpg", alt: "A boy in a knit sweater reading a book, eyes peeking over the pages" },
    { src: "assets/gallery/sketch-27.jpg", alt: "Two hands clasped together, one holding the other" },
    { src: "assets/gallery/sketch-28.jpg", alt: "A boy in soccer kit watching a ball in mid-air" },
    { src: "assets/gallery/sketch-35.jpg", alt: "A smiling girl in a beret with long hair blowing in the wind, the Eiffel Tower behind her" },
    { src: "assets/gallery/sketch-30.jpg", alt: "A serious figure in a high-collared jacket with a tuft of hair standing up" },
    { src: "assets/gallery/sketch-31.jpg", alt: "A smiling boy leaning on a large round robot, holding up a small object" },
    { src: "assets/gallery/sketch-32.jpg", alt: "An impossible five-bar geometric star in the style of an optical illusion" },
    { src: "assets/gallery/sketch-33.jpg", alt: "A grinning cartoon character in a cap and hood with arms crossed" },
    { src: "assets/gallery/sketch-07.jpg", alt: "A boy resting his head on folded arms, looking out through tousled hair" },
    { src: "assets/gallery/sketch-29.jpg", alt: "A smiling boy in a high-collared jacket flashing a peace sign" },
    { src: "assets/gallery/sketch-17.jpg", alt: "A boy peering from behind his hair with a hand raised to his chin" },
    { src: "assets/gallery/sketch-37.jpg", alt: "A boy with neat side-swept hair and a calm stare, wearing a collared shirt" },
    { src: "assets/gallery/sketch-38.jpg", alt: "A wide-eyed boy with spiky hair waving one hand" },
    { src: "assets/gallery/sketch-06.jpg", alt: "A wide-eyed boy looking out from inside a hood" },
    { src: "assets/gallery/sketch-40.jpg", alt: "A startled boy with one hand behind his head and a bag strap across his chest" },
    { src: "assets/gallery/sketch-09.jpg", alt: "A boy resting his cheek on a hand tucked inside an oversized sleeve" },
    { src: "assets/gallery/sketch-42.jpg", alt: "A collage of five close-up faces of boys with tousled hair, some with earrings, one with a finger to his lips" },
    { src: "assets/gallery/sketch-12.jpg", alt: "A smiling boy winking and reaching a hand toward the viewer" },
    { src: "assets/gallery/sketch-44.jpg", alt: "A boy with his hair tied up in a topknot, wearing a loose robe-style jacket and looking to the side" },
    { src: "assets/gallery/sketch-45.jpg", alt: "A grumpy boy with spiky hair beside a round cartoon creature with puckered lips" },
    { src: "assets/gallery/sketch-46.jpg", alt: "A soccer player in a Spain number 19 jersey holding a ball, surrounded by stars and handwritten match notes" },
    { src: "assets/gallery/sketch-47.jpg", alt: "A soccer player in a Portugal number 11 jersey raising a fist, with a tactics board and handwritten match notes" },
    { src: "assets/gallery/sketch-24.jpg", alt: "A boy scratching the back of his head with one eye closed and his mouth open" },
    { src: "assets/gallery/sketch-49.jpg", alt: "A boy raising a camera to his eye, surrounded by doodles of cameras, airplanes, headphones, music notes and stars" },
  ],
};
