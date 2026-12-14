/* data.js: all the sample content in one place.
   Change words, names, and options here without touching app.js. */

const APP_NAME = "Hi Five"; // the app name: change it here

// Where students can find the school counselor (fill in your school's real info).
const COUNSELOR_INFO = "Want to talk to someone? Your school counselor is on the first floor of the high school building.";

const CLASS_INFO = {
  className: "Advisory of 2026-2027",
};

/* A sample group that is already set up, so the demo has something to show.
   Students type the group name and password to join a group.
   (In this demo the password is only checked in the browser. Real groups would need a school login and a server.) */
const SAMPLE_GROUP = {
  name: "Group 2",
  code: "HI5",
};

/* Your groupmates (fake demo data). Their posts show up in the sample group.
   intro.type is one of: "card", "read" (card read aloud), "voice", "video".
   To add a sample video or audio: put the file in site/videos/ and set src,
   for example src: "videos/my-video.mp4". Leave src empty to show a placeholder. */
const GROUP_MEMBERS = [
  { id: "leo", name: "Leo", color: "#e8590c", intro: { type: "video", src: "videos/leo.mp4", text: "" } },
  { id: "jayden", name: "Jayden", color: "#2b8a3e", intro: { type: "voice", src: "videos/jayden.m4a", text: "" } },
  {
    id: "josh", name: "Josh", color: "#862e9c",
    intro: { type: "card", src: "", text: "I'm good at drawing and I like talking about movies. Fun fact: I love reading." },
  },
  {
    id: "minjae", name: "Minjae", color: "#1971c2",
    intro: { type: "read", src: "videos/minjae.m4a", text: "I'm good at design and I'd like to help with the slides. Fun fact: I like to draw." },
  },
];

/* Step 1: quick kind reactions */
const REACTIONS = ["👍 Great idea!", "🙌 Same here!", "😄 That's cool!", "🤝 Let's hang out!"];

/* Step 2: build-a-card for a new comment (about yourself). Each part becomes one dropdown. */
const INTRO_CARD = {
  parts: [
    { label: "I'm good at…", options: ["drawing", "writing", "cooking", "sports", "coding", "music", "making people laugh", "listening", "reading"] },
    { label: "I like to talk about…", options: ["movies", "music", "video games", "books", "sports", "food", "pets", "school clubs", "anything, really"] },
    { label: "Fun fact: I…", options: ["love music", "play a sport", "like video games", "like to draw", "love reading", "have a pet", "like cooking"] },
  ],
  build: (v) => `I'm good at ${v[0]}. I like to talk about ${v[1]}. Fun fact: I ${v[2]}.`,
};

/* Step 2 for replies to someone else's comment */
const REPLY_CARD = {
  parts: [
    { label: "Start with…", options: ["Hi!", "Nice to meet you!", "Thanks for sharing!"] },
    { label: "Then say…", options: ["I like that!", "We have something in common!", "Me too!", "Tell me more!", "Want to hang out at lunch?", "Want to sit together next time?"] },
    { label: "End with…", options: ["See you at lunch!", "Talk soon!", "🙂"] },
  ],
  build: (v) => v.join(" "),
};

/* Step 2 (other way): word tiles. Students tap tiles to build their own sentence.
   Each group has a label and a list of tiles. Edit freely, but keep every tile kind. */
const WORD_TILES = [
  { label: "Start", tiles: ["Hi!", "Hey", "Thanks", "Nice to meet you"] },
  { label: "Curious questions", tiles: ["What got you into", "How did you learn", "What's your favorite part of", "Tell me more about", "What was it like to"] },
  { label: "People & words", tiles: ["I", "you", "we", "me", "my", "your", "our", "it", "that", "this", "and", "but", "because", "too", "really", "also", "so", "the", "a", "to", "I'm", "am", "is", "are", "with", "about", "of", "in", "what", "how"] },
  { label: "Doing", tiles: ["like", "love", "enjoy", "want to", "can", "could", "good at", "talk about", "hang out", "try", "learn", "make", "draw", "write", "play", "read"] },
  { label: "Interests", tiles: ["video games", "games", "music", "sports", "drawing", "reading", "cooking", "pets", "dance", "movies", "anime", "coding", "art"] },
  { label: "Describing", tiles: ["cool", "fun", "interesting", "creative", "awesome", "new", "different", "favorite", "same", "kind"] },
  { label: "Endings", tiles: ["?", "!", ".", "🙂", "See you at lunch!", "Talk soon!"] },
];

/* Ideas for voice messages */
const VOICE_TIPS = {
  intro: "Say your name, one thing you're good at, and one thing you like to talk about.",
  reply: "Say hi, then one thing you liked about their comment.",
};

/* Practice prompts */
const PRACTICE_PROMPTS = [
  "Hi, I'm ___. I'm good at ___, and I like talking about ___.",
  "One thing I'd like to know about you is ___.",
  "Something that made me laugh this week was ___.",
  "A place I like to hang out at school is ___, because ___.",
  "Hi everyone! My favorite thing to do on a weekend is ___.",
];

/* Icebreakers for getting to know each other (in person or in the group) */
const ICEBREAKERS = [
  "Go around: say your name and your favorite snack.",
  "What's a movie you could watch again and again?",
  "If you could have any superpower for one day, what would it be?",
  "What's one thing you're looking forward to this month?",
  "Share a song that's been stuck in your head lately.",
];

/* Report reasons (no typing needed) */
const REPORT_REASONS = [
  "It's mean or hurtful",
  "It makes me uncomfortable",
  "It's not a friendly comment",
  "Something else",
];
