// Everything personal lives here: names, the letter, the photos and the guestbook.
window.GIFT = {
  to: "rara",
  from: "nau",
  occasion: "happy birthday",
  date: "10.12",          // shown on the splash sticker and the letters
  site: "rara.net",       // the fake domain in the logo

  profile: {
    photo: "photos/2025-08-03-2097.webp",
    lines: [
      ["born", "10.12"],
      ["mood", "celebrating"],
      ["fav", "sunsets, long walks"],
    ],
  },

  // Scrolling news line under the banner.
  ticker: [
    "rara turns another year older today",
    "17 photos uploaded to the archive",
    "nau left you a letter, go read it!",
  ],

  // Each paragraph becomes one post on the letterboard.
  letter: [
    { title: "to rara", text: "happy birthday to my favourite person to get lost with! this year we chased sunsets, got caught in the rain, and walked way too far for one more photo." },
    { title: "re: this site", text: "i made you this little site so you can open it whenever you miss those days. every picture in here is a tiny 'remember when'." },
    { title: "happy birthday", text: "thank you for always saying yes to my random plans. here's to another year of them." },
  ],

  albums: [
    {
      title: "artjog day",
      photos: [
        { src: "photos/2025-04-26-1427.webp", caption: "first stop" },
        { src: "photos/2025-04-26-1434.webp", caption: "" },
        { src: "photos/2025-04-26-1449.webp", caption: "you, pretending to understand art" },
        { src: "photos/2025-04-26-1450.webp", caption: "" },
        { src: "photos/2025-04-26-1458.webp", caption: "" },
        { src: "photos/2025-04-26-1466.webp", caption: "the big room" },
        { src: "photos/2025-04-26-1478.webp", caption: "" },
        { src: "photos/2025-04-26-1481.webp", caption: "" },
        { src: "photos/2025-04-26-1482.webp", caption: "" },
        { src: "photos/2025-04-26-1488.webp", caption: "last one, promise" },
      ],
    },
    {
      title: "rainy sunset",
      photos: [
        { src: "photos/2026-02-04-3279.webp", caption: "through the cracks" },
        { src: "photos/2026-02-04-3280.webp", caption: "of the door" },
        { src: "photos/2026-02-04-3283.webp", caption: "after the rain" },
        { src: "photos/2026-02-04-3284.webp", caption: "during the sunset" },
      ],
    },
    {
      title: "tochaku",
      photos: [
        { src: "photos/2025-08-03-2093.webp", caption: "" },
        { src: "photos/2025-08-03-2094.webp", caption: "" },
        { src: "photos/2025-08-03-2097.webp", caption: "worth the queue" },
      ],
    },
  ],

  // Guestbook: friends sign it BEFORE the site is given.
  // 1. Put your email in collectEmail, deploy, and send friends the link with ?sign at the end
  //    (e.g. https://your-site.vercel.app/?sign). Their wishes arrive in your inbox.
  //    The first wish triggers a FormSubmit activation email: click it once.
  // 2. Paste each wish below, then send the plain link (without ?sign) to the birthday person.
  collectEmail: "",
  guestbook: [
    { name: "nau", text: "first!! happy birthday, open every album ok", date: "12.09" },
    { name: "dita", text: "happy birthday rara! semoga makin sering jalan-jalan dan makin banyak foto lucu", date: "12.09" },
    { name: "kevin", text: "hbd! still waiting for the rainy sunset part 2", date: "12.08" },
  ],
};
