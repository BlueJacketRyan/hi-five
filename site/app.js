/* app.js: everything the Hi Five app DOES.
   How it works: each screen is a <section> in index.html. We look at the
   end of the web address (#home, #practice, #group, #teacher) and show
   only that section. */

// ================= Icons =================
// All the little pictures in the app live here, in one place.
// Each one is a tiny SVG drawing (24 x 24) made of lines. "currentColor" means the
// icon uses the same color as the text around it, so it works in light and dark mode.
// aria-hidden="true" tells screen readers to skip it (the words next to it say what it means).
function svgIcon(drawing) {
  return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${drawing}</svg>`;
}

const ICONS = {
  home: svgIcon('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>'),
  mic: svgIcon('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>'),
  video: svgIcon('<rect x="2.5" y="6" width="13" height="12" rx="2.5"/><path d="m15.5 10.5 6-3.5v10l-6-3.5"/>'),
  users: svgIcon('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14.5a5 5 0 0 1 4.5 5"/>'),
  hand: svgIcon('<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/>'),
  chat: svgIcon('<path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h7A2.5 2.5 0 0 1 15 6.5v4a2.5 2.5 0 0 1-2.5 2.5H8l-3.5 3V13A2.5 2.5 0 0 1 3 10.5z"/><path d="M18 9h.5A2.5 2.5 0 0 1 21 11.5v4a2.5 2.5 0 0 1-2.5 2.5V21L15 18h-3.5A2.5 2.5 0 0 1 9 16"/>'),
  smile: svgIcon('<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4 4 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/>'),
  card: svgIcon('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M7 10h10M7 14h6"/>'),
  book: svgIcon('<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>'),
  lock: svgIcon('<rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>'),
  flag: svgIcon('<path d="M5 21V4"/><path d="M5 4h12l-2.5 4.5L17 13H5"/>'),
  stop: svgIcon('<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>'),
  back: svgIcon('<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>'),
  next: svgIcon('<path d="m9 6 6 6-6 6"/>'),
  close: svgIcon('<path d="M6 6l12 12M18 6 6 18"/>'),
  heart: svgIcon('<path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/>'),
  clipboard: svgIcon('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="m9 13 2 2 4-4"/>'),
  refresh: svgIcon('<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>'),
  redo: svgIcon('<path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v5h5"/>'),
  plus: svgIcon('<path d="M12 5v14M5 12h14"/>'),
  trash: svgIcon('<path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13"/><path d="M9 7V4h6v3"/>'),
  check: svgIcon('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  clock: svgIcon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  sun: svgIcon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: svgIcon('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
};

// Fills every <span data-icon="name"> on the page with its icon.
function fillIcons() {
  document.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = ICONS[el.dataset.icon] || "";
  });
}

// ================= Small helpers =================

// Short way to find one element on the page.
const $ = (selector) => document.querySelector(selector);

// Makes text safe to put inside HTML (so names can't break the page).
function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}

// Remember small settings. Wrapped in try/catch because some browsers block storage.
function loadSetting(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}
function saveSetting(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
}

// Shows a short message at the bottom of the screen.
let toastTimer = null;
// If `undo` is a function, the message also gets an "Undo" button.
function showToast(message, undo) {
  const toast = $("#toast");
  // If a pop-up sheet is open, the message must live inside it, or it would be hidden behind the sheet.
  const host = document.querySelector("dialog[open]") || document.body;
  if (toast.parentElement !== host) host.append(toast);
  toast.textContent = message;
  if (undo) {
    const undoBtn = document.createElement("button");
    undoBtn.type = "button";
    undoBtn.className = "toast-undo";
    undoBtn.textContent = "Undo";
    undoBtn.onclick = () => { hideToast(); undo(); };
    toast.append(" ", undoBtn);
  }
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, undo ? 10000 : 4000); // Undo messages stay longer, so keyboard users can reach them
  // While the mouse or keyboard focus is on the message, keep it open.
  toast.onmouseenter = toast.onfocusin = () => clearTimeout(toastTimer);
  toast.onmouseleave = toast.onfocusout = () => { toastTimer = setTimeout(hideToast, 3000); };
}
function hideToast() {
  clearTimeout(toastTimer);
  $("#toast").classList.remove("show");
}

// ================= Groups and comments =================
// Kept in memory only, so refreshing the page restarts the demo.
//
// A group has a name, a password, and a list of comments (posts).
// Each comment can have replies, like a YouTube comment section.
// Every comment or reply is a card, a voice message, a video, or a reaction.
// Nothing is typed as a message: only cards made from words and tiles.
const state = {
  groups: [],        // every group this session knows about
  myGroupIds: [],    // the groups this student has joined
  currentGroupId: null, // the group shown on "My group"
};
let nextId = 1;

// A post: { id, groupId, author ("me" or a groupmate's id), type, text, ownWords, media, status, replies }
// status: "pending" (waiting for teacher), "posted", "approved", or "declined".

// Builds the sample group with the classmates' posts from data.js.
function makeSampleGroup() {
  const group = { id: "group-" + nextId++, name: SAMPLE_GROUP.name, code: SAMPLE_GROUP.code, posts: [], reports: [] };
  group.posts = GROUP_MEMBERS.map((m) => ({
    id: nextId++,
    groupId: group.id,
    author: m.id,
    type: m.intro.type,
    text: m.intro.text || "",
    ownWords: "",
    media: m.intro.src ? { url: m.intro.src, isVideo: m.intro.type === "video" } : null,
    status: "approved",
    replies: [],
  }));
  // One sample reply, so the thread shows how replies look.
  const leo = group.posts.find((p) => p.author === "leo");
  if (leo) {
    leo.replies.push({
      id: nextId++, groupId: group.id, author: "josh", type: "card",
      text: "Nice to meet you, Leo! We have something in common!", ownWords: "", media: null, status: "approved", replies: [],
    });
  }
  return group;
}

const sampleGroup = makeSampleGroup();
state.groups.push(sampleGroup);
state.myGroupIds.push(sampleGroup.id);
state.currentGroupId = sampleGroup.id;

function findGroup(id) {
  return state.groups.find((g) => g.id === id) || null;
}
function currentGroup() {
  return findGroup(state.currentGroupId);
}
// Group names are matched without caring about capital letters.
function findGroupByName(name) {
  const wanted = name.trim().toLowerCase();
  return state.groups.find((g) => g.name.toLowerCase() === wanted) || null;
}
function findPost(id) {
  for (const group of state.groups) {
    const post = group.posts.find((p) => p.id === id);
    if (post) return post;
  }
  return null;
}
// Finds a comment or a reply by its id.
function findItem(id) {
  for (const group of state.groups) {
    for (const post of group.posts) {
      if (post.id === id) return post;
      const reply = post.replies.find((r) => r.id === id);
      if (reply) return reply;
    }
  }
  return null;
}
function findMember(id) {
  return GROUP_MEMBERS.find((m) => m.id === id);
}
function authorName(author) {
  return author === "me" ? "You" : findMember(author).name;
}
function authorColor(author) {
  return author === "me" ? "#3b5bdb" : findMember(author).color;
}
// Every comment and reply the student wrote, in every group.
function myItems() {
  return state.groups.flatMap((g) => g.posts.flatMap((p) => [p, ...p.replies])).filter((i) => i.author === "me");
}
function allReports() {
  return state.groups.flatMap((g) => g.reports);
}

// The 5-step comfort ladder.
const REPLY_OPTIONS = [
  { step: 1, key: "reaction", icon: ICONS.smile, tint: "amber", name: "Tap a reaction", desc: "Pick a quick, kind reaction. No words needed." },
  { step: 2, key: "card", icon: ICONS.card, tint: "teal", name: "Build a card", desc: "Pick words from lists or tap word tiles. Add your own words if you like." },
  { step: 3, key: "read", icon: ICONS.book, tint: "green", name: "Read your card aloud", desc: "Build a card, then record yourself reading it. Up to 60 seconds." },
  { step: 4, key: "voice", icon: ICONS.mic, tint: "blue", name: "Voice message", desc: "Say it in your own words. Up to 90 seconds." },
  { step: 5, key: "video", icon: ICONS.video, tint: "pink", name: "Video message", desc: "Like a voice message, with your camera on. Always optional." },
];

const TYPE_LABELS = {
  reaction: "Reaction",
  card: "Card",
  read: "Card read aloud",
  voice: "Voice message",
  video: "Video message",
};

// ================= Screens (navigation) =================
const SCREENS = ["home", "practice", "group", "teacher"];
let currentScreen = null;

function showScreen() {
  let name = location.hash.replace("#", "") || "home";
  let scrollTarget = null;

  // "#group-meet" means: open My group and scroll to the meet-in-person card.
  if (name === "group-meet") {
    name = "group";
    scrollTarget = "group-meet";
  }
  if (!SCREENS.includes(name)) name = "home";

  // If the Back button changes the page, close any open pop-up sheet first.
  for (const dialog of document.querySelectorAll("dialog[open]")) dialog.close();

  // Leaving Practice turns off the microphone/camera and deletes the practice clip.
  if (currentScreen === "practice" && name !== "practice" && practiceRecorder) {
    practiceRecorder.cancel();
  }
  const isFirstLoad = currentScreen === null;
  if (name !== currentScreen) hideToast(); // messages belong to the screen they came from
  currentScreen = name;

  for (const screen of document.querySelectorAll(".screen")) {
    screen.hidden = screen.id !== "screen-" + name;
  }
  for (const tab of document.querySelectorAll(".tab")) {
    if (tab.dataset.screen === name) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  }
  $("#back-btn").hidden = name === "home";

  if (name === "home") renderHome();
  if (name === "practice") setupPractice();
  if (name === "group") renderGroup();
  if (name === "teacher") renderTeacher();

  if (scrollTarget) {
    document.getElementById(scrollTarget).scrollIntoView();
  } else {
    window.scrollTo(0, 0);
    // Move keyboard/screen-reader focus to the new page's title.
    if (!isFirstLoad) $("#screen-" + name + " h1").focus();
  }
}

window.addEventListener("hashchange", showScreen);

// Re-draw whatever screen is open (after something changes),
// then put keyboard focus back on the page title so it isn't lost.
function refreshScreen() {
  if (currentScreen === "home") renderHome();
  if (currentScreen === "group") renderGroup();
  if (currentScreen === "teacher") renderTeacher();
  $("#screen-" + currentScreen + " h1").focus({ preventScroll: true });
}

// ================= Recorder (voice or video) =================
// Puts a recorder inside `container`.
// options: { video: true/false, maxSeconds: number, onChange: function(hasRecording) }
function createRecorder(container, options) {
  const device = options.video ? "camera and microphone" : "microphone";
  let stream = null;
  let mediaRecorder = null;
  let chunks = [];
  let timer = null;
  let seconds = 0;
  let recording = null; // { url, isVideo } once finished
  let cancelled = false; // true if the user left before the mic/camera turned on

  function formatTime(s) {
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  function show(html) {
    container.innerHTML = '<div class="recorder">' + html + "</div>";
  }

  function showIdle() {
    show(`
      <button type="button" class="btn btn-primary btn-big" data-act="start">
        <span class="rec-icon" aria-hidden="true"></span> Start recording
      </button>
      <p class="hint">Up to ${formatTime(options.maxSeconds)}. You can redo it as many times as you like.</p>`);
    container.querySelector('[data-act="start"]').onclick = start;
  }

  // A calm "something's not working" box, plus another way forward (options.fallback).
  function showError(message) {
    show(`
      <div class="rec-problem" role="alert">
        <p>${esc(message)}</p>
        ${options.fallback ? `<p>${esc(options.fallback)}</p>` : ""}
      </div>
      <button type="button" class="btn btn-secondary" data-act="start">Try again</button>`);
    container.querySelector('[data-act="start"]').onclick = start;
  }

  async function start() {
    cancelled = false;
    if (!window.isSecureContext) {
      showError("Recording needs a secure link (one starting with https://, or localhost). Ask your team for the https link.");
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      showError("This browser can't record. Try the latest Chrome, Edge, or Safari.");
      return;
    }
    show(`<p class="hint">Asking to use your ${device}… If a pop-up appears, choose <strong>Allow</strong>.</p>`);

    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: options.video ? { facingMode: "user" } : false,
      });
    } catch (err) {
      stream = null;
      if (err.name === "NotAllowedError" || err.name === "SecurityError") {
        showError(`No problem: your browser didn't allow the ${device} yet. Turn it on in your browser's settings for this site, then press Try again.`);
      } else if (err.name === "NotFoundError" || err.name === "OverconstrainedError") {
        showError(`We couldn't find a ${device} on this device.`);
      } else if (err.name === "NotReadableError") {
        showError(`Another app is using your ${device}. Close it, then press Try again.`);
      } else {
        showError("Something went wrong starting the recording. Please try again.");
      }
      return;
    }

    // The user closed or left while the "Allow?" pop-up was open: turn everything off.
    if (cancelled) {
      stopStream();
      return;
    }

    chunks = [];
    try {
      mediaRecorder = new MediaRecorder(stream);
    } catch (err) {
      stopStream();
      showError("This browser can't record. Try the latest Chrome, Edge, or Safari.");
      return;
    }
    mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };
    mediaRecorder.onstop = finish;
    mediaRecorder.start();

    seconds = 0;
    show(`
      ${options.video ? '<video class="live-preview" muted playsinline autoplay></video>' : ""}
      <p class="rec-status"><span class="rec-dot" aria-hidden="true"></span>Recording… <span data-time>0:00</span> / ${formatTime(options.maxSeconds)}</p>
      <button type="button" class="btn btn-primary btn-big" data-act="stop">${ICONS.stop} Stop</button>`);
    if (options.video) container.querySelector(".live-preview").srcObject = stream;
    container.querySelector('[data-act="stop"]').onclick = stop;

    timer = setInterval(() => {
      seconds++;
      const timeText = container.querySelector("[data-time]");
      if (timeText) timeText.textContent = formatTime(seconds);
      if (seconds >= options.maxSeconds) stop();
    }, 1000);
  }

  function stop() {
    clearInterval(timer);
    if (mediaRecorder && mediaRecorder.state !== "inactive") mediaRecorder.stop();
  }

  // Runs when the recording stops: turns the pieces into one playable file.
  function finish() {
    stopStream();
    if (chunks.length === 0) {
      showError("The recording came out empty. Please try again.");
      return;
    }
    const type = mediaRecorder.mimeType || ""; // Safari records mp4, Chrome records webm
    recording = { url: URL.createObjectURL(new Blob(chunks, { type })), isVideo: options.video };
    show(`
      <p class="small-label">Listen back</p>
      ${mediaTag(recording)}
      <button type="button" class="btn btn-secondary" data-act="redo">${ICONS.redo} Record again</button>`);
    container.querySelector('[data-act="redo"]').onclick = () => {
      recording = null;
      changed();
      start();
    };
    changed();
  }

  // Turns off the camera/microphone light.
  function stopStream() {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      stream = null;
    }
  }

  function changed() {
    if (options.onChange) options.onChange(recording !== null);
  }

  // Stops everything and throws away the recording.
  function cancel() {
    cancelled = true;
    clearInterval(timer);
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.onstop = null;
      mediaRecorder.stop();
    }
    stopStream();
    recording = null;
    showIdle();
    changed();
  }

  showIdle();
  return { getRecording: () => recording, cancel };
}

// HTML for an audio or video player. No download option.
// If the file can't load (for example, the sample videos aren't downloaded),
// mediaMissing() swaps the empty gray player for a friendly note.
function mediaTag(media) {
  const url = esc(media.url);
  return media.isVideo
    ? `<video src="${url}" controls playsinline controlslist="nodownload" preload="metadata" oncontextmenu="return false" onerror="mediaMissing(this)"></video>`
    : `<audio src="${url}" controls controlslist="nodownload" preload="metadata" oncontextmenu="return false" onerror="mediaMissing(this)"></audio>`;
}

function mediaMissing(player) {
  const note = document.createElement("div");
  note.className = "media-placeholder";
  note.innerHTML = (player.tagName === "VIDEO" ? ICONS.video : ICONS.mic) + " Recording not available here";
  player.replaceWith(note);
}

// ================= Build-a-card =================
// Way 1, "Fill in the blanks": puts dropdowns inside `container`.
// cardType is INTRO_CARD or REPLY_CARD from data.js. onChange runs when a dropdown changes.
function createCardBuilder(container, cardType, onChange) {
  container.innerHTML = cardType.parts.map((part) => `
      <label class="field">
        <span>${esc(part.label)}</span>
        <select>${part.options.map((o) => `<option>${esc(o)}</option>`).join("")}</select>
      </label>`).join("");

  function getText() {
    const values = [...container.querySelectorAll("select")].map((s) => s.value);
    return cardType.build(values);
  }
  container.querySelectorAll("select").forEach((s) => s.addEventListener("change", onChange));
  return { getText };
}

// ---------- Way 2: word tiles ----------
const MAX_TILES = 20;

// A special "tile" that stands for the student's own words.
// No real word tile uses this text, so it can't be mixed up with one.
const MY_WORDS_TILE = "[my own words]";

// The "Curious questions" tiles, plus "what" and "how". If a message ends with one
// of these, we show a gentle tip to finish the question.
const QUESTION_STARTERS = ((WORD_TILES.find((g) => g.label === "Curious questions") || {}).tiles || []).concat(["what", "how"]);

// Joins tiles into one sentence:
// - no space before ? ! . or ,
// - a capital letter at the start, and after . ! or ?
// - MY_WORDS_TILE is swapped for the student's own words.
function joinTiles(tiles, ownWords) {
  let text = "";
  tiles.forEach((tile) => {
    const word = tile === MY_WORDS_TILE ? (ownWords || "") : tile;
    if (word === "") return;
    const noSpace = text === "" || /^[?!.,]/.test(word);
    const newSentence = text === "" || /[.!?]$/.test(text);
    const piece = newSentence ? word.charAt(0).toUpperCase() + word.slice(1) : word;
    text += (noSpace ? "" : " ") + piece;
  });
  return text;
}

// Puts the word-tile builder inside `container`.
// `chosen` is the list of tiles in the message. It belongs to the card maker,
// so it is kept when the student switches to "Fill in the blanks" and back.
// getOwnWords() gives the typed own words (to show on the "My words" tile).
// onChange runs whenever the message changes.
function createTileBuilder(container, chosen, getOwnWords, onChange) {
  container.innerHTML = `
    <div class="tile-sticky">
      <p class="small-label" id="tile-sentence-label">Your message</p>
      <div class="tile-sentence" data-sentence role="group" tabindex="-1" aria-labelledby="tile-sentence-label"></div>
      <div class="tile-tools">
        <button type="button" class="btn btn-secondary" data-act="undo">Undo last</button>
        <button type="button" class="btn-link subtle" data-act="clear">Start over</button>
      </div>
      <p class="tile-full-note" data-full role="status" hidden>That's a full message! Tap a word above to remove it if you want to add a different one.</p>
      <p class="hint tile-tip" data-tip hidden>Tip: add what you're curious about, then a ?</p>
      <p class="visually-hidden" data-live aria-live="polite"></p>
    </div>
    <div class="tile-bank">
      ${WORD_TILES.map((group) => `
        <details class="tile-group" ${group.label === "Curious questions" ? "open" : ""}>
          <summary>${esc(group.label)}</summary>
          <div class="tile-list">
            ${group.tiles.map((t) => `<button type="button" class="tile" data-tile="${esc(t)}" aria-label="Add word: ${esc(t)}">${esc(t)}</button>`).join("")}
          </div>
        </details>`).join("")}
    </div>`;

  const sentence = container.querySelector("[data-sentence]");

  // Tells screen reader users what just happened ("Added cool").
  function announce(message) {
    container.querySelector("[data-live]").textContent = message;
  }

  // How a tile looks in the message. The own-words tile shows the typed words.
  function chosenLabel(tile) {
    return tile === MY_WORDS_TILE ? `My words: “${getOwnWords() || "…"}”` : tile;
  }

  // Redraws the message area. Each chosen tile is a button that removes itself.
  function draw() {
    sentence.innerHTML = chosen.length
      ? chosen.map((t, i) => `<button type="button" class="tile tile-chosen${t === MY_WORDS_TILE ? " tile-mine" : ""}" data-index="${i}" aria-label="Remove: ${esc(chosenLabel(t))}">${esc(chosenLabel(t))}</button>`).join("")
      : `<span class="tile-empty">Tap words below to build your message.</span>`;
    sentence.querySelectorAll("[data-index]").forEach((b) => (b.onclick = () => removeAt(Number(b.dataset.index))));

    // When the message is full, show the note and dim the word bank.
    const isFull = chosen.length >= MAX_TILES;
    container.querySelector("[data-full]").hidden = !isFull;
    container.querySelectorAll("[data-tile]").forEach((b) => b.setAttribute("aria-disabled", String(isFull)));

    // Gentle tip if the message ends with a question starter (never blocks sending).
    const last = chosen[chosen.length - 1];
    container.querySelector("[data-tip]").hidden = !QUESTION_STARTERS.includes(last);
    onChange();
  }

  function addTile(tile) {
    if (chosen.length >= MAX_TILES) return; // full: the calm note is already showing
    chosen.push(tile);
    draw();
    announce("Added " + tile);
  }

  // Removes one tile, then keeps keyboard focus nearby (the next tile, or the message area).
  function removeAt(index) {
    const [removed] = chosen.splice(index, 1);
    draw();
    announce("Removed " + (removed === MY_WORDS_TILE ? "your own words" : removed));
    const next = sentence.querySelector(`[data-index="${Math.min(index, chosen.length - 1)}"]`);
    (next || sentence).focus();
  }

  // "Start over" empties the message, with an Undo in case it was a mis-tap.
  function startOver() {
    if (chosen.length === 0) return;
    const saved = chosen.slice();
    chosen.length = 0;
    draw();
    showToast("Cleared.", () => {
      chosen.push(...saved);
      draw();
      announce("Message is back");
    });
  }

  container.querySelectorAll("[data-tile]").forEach((b) => (b.onclick = () => addTile(b.dataset.tile)));
  // "Undo last" takes off the last tile (focus stays on the button so it can be tapped again).
  container.querySelector('[data-act="undo"]').onclick = () => {
    if (chosen.length === 0) return;
    const removed = chosen.pop();
    draw();
    announce("Removed " + (removed === MY_WORDS_TILE ? "your own words" : removed));
  };
  container.querySelector('[data-act="clear"]').onclick = startOver;
  draw();

  return { redraw: draw, announce, focusMessage: () => sentence.focus() };
}

// ---------- The whole card maker: switch + builder + "own words" + preview ----------
// Used by "Build a card" and "Read your card aloud".
// onChange(info) runs whenever the card changes. info = { canSend, ownWords }.
function createCardMaker(container, cardType, onChange) {
  container.innerHTML = `
    <div class="seg-switch" role="group" aria-label="How do you want to build your card?">
      <button type="button" class="seg-btn" data-mode="blanks">Fill in the blanks</button>
      <button type="button" class="seg-btn" data-mode="tiles">Word tiles</button>
    </div>
    <div data-builder></div>
    <div class="own-words">
      <label class="field" for="own-words-input"><span>Add your own words (optional)</span></label>
      <input type="text" id="own-words-input" class="own-words-input" maxlength="40" autocomplete="off"
        aria-describedby="own-words-hint own-words-count">
      <p class="own-words-meta">
        <span class="hint" id="own-words-hint"></span>
        <span class="own-words-count" id="own-words-count">0/40</span>
      </p>
      <button type="button" class="btn btn-secondary own-words-add" data-act="add-mine" hidden>+ Add my words to the message</button>
    </div>
    <div data-preview-box>
      <p class="small-label">What your group will see</p>
      <div class="say-card" data-preview aria-live="polite"></div>
    </div>`;

  const ownInput = container.querySelector("#own-words-input");
  const addMineBtn = container.querySelector('[data-act="add-mine"]');
  const chosenTiles = []; // the word tiles, kept here so switching ways doesn't erase them
  let builder = null;
  let currentMode = null;

  // What the student typed, trimmed and at most 40 letters. Only spaces counts as nothing.
  function typedWords() {
    return ownInput.value.trim().slice(0, 40);
  }
  // The own words that are actually IN the card.
  // In tiles mode they only count once the "My words" tile is in the message.
  function getOwnWords() {
    if (currentMode === "tiles" && !chosenTiles.includes(MY_WORDS_TILE)) return "";
    return typedWords();
  }
  // The full card text.
  function getText() {
    if (currentMode === "tiles") return joinTiles(chosenTiles, typedWords());
    // builder is still null while it is being set up, so skip it then.
    if (!builder) return "";
    // Fill in the blanks: own words go at the end.
    return joinTiles([builder.getText(), MY_WORDS_TILE], typedWords());
  }

  // Updates the hint, the "Add my words" button, the preview, and tells the Send button.
  function update() {
    const isTiles = currentMode === "tiles";
    const inMessage = chosenTiles.includes(MY_WORDS_TILE);
    container.querySelector("#own-words-count").textContent = ownInput.value.length + "/40";
    addMineBtn.hidden = !(isTiles && typedWords() !== "" && !inMessage);
    container.querySelector("#own-words-hint").textContent = !isTiles
      ? "Your own words go at the end of your card. Your teacher checks them before your group sees them."
      : inMessage
        ? "Your words are in your message. Tap them up there to take them out."
        : "Tap “Add my words” to put them in your message. Your teacher checks them first.";
    // In tiles mode the message strip already shows everything, so we hide the extra preview.
    container.querySelector("[data-preview-box]").hidden = isTiles;
    container.querySelector("[data-preview]").textContent = getText() || "Your card will show up here.";
    // A card needs at least one letter (not just "?" or an emoji) to be sent.
    onChange({ canSend: /\p{L}/u.test(getText()), ownWords: getOwnWords() });
  }

  // Shows one of the two ways, and remembers it for next time.
  function setMode(mode) {
    if (builder && mode === currentMode) return; // already showing this way
    currentMode = mode;
    saveSetting("cardMode", mode);
    hideToast(); // an old "Undo" would point at the old builder
    container.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
    const area = container.querySelector("[data-builder]");
    builder = null;
    builder = mode === "tiles"
      ? createTileBuilder(area, chosenTiles, typedWords, update)
      : createCardBuilder(area, cardType, update);
    update();
  }

  // Typing own words: keep it to 40, then redraw (the "My words" tile shows them live).
  ownInput.addEventListener("input", () => {
    if (ownInput.value.length > 40) ownInput.value = ownInput.value.slice(0, 40);
    if (currentMode === "tiles") builder.redraw(); // redraw also runs update()
    else update();
  });

  // "Add my words to the message": puts ONE own-words tile at the end of the message.
  addMineBtn.onclick = () => {
    if (!chosenTiles.includes(MY_WORDS_TILE)) chosenTiles.push(MY_WORDS_TILE);
    builder.redraw();
    builder.announce("Added your own words");
    builder.focusMessage(); // the button hides itself, so move focus to the message
  };

  container.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => setMode(b.dataset.mode)));
  setMode(loadSetting("cardMode") === "tiles" ? "tiles" : "blanks");

  return { getText, getOwnWords };
}

// ================= Home =================
function renderHome() {
  const group = currentGroup();
  $("#class-line").innerHTML = `${esc(CLASS_INFO.className)} · ` +
    (group ? `<a href="#group">${esc(group.name)}</a>` : `<a href="#group">Make or join a group</a>`);
}

// "Say hi" on Home: write a comment in your group, or go make/join one first.
$("#home-intro-btn").onclick = () => {
  if (currentGroup()) openSheet({ kind: "comment" });
  else location.hash = "#group";
};

// ================= Practice =================
let practiceRecorder = null;
let promptIndex = 0;

function setupPractice() {
  if (!practiceRecorder) makePracticeRecorder();
  $("#practice-prompt").textContent = PRACTICE_PROMPTS[promptIndex];
}

function makePracticeRecorder() {
  const wantsVideo = document.querySelector('input[name="practice-format"]:checked').value === "video";
  if (practiceRecorder) practiceRecorder.cancel();
  practiceRecorder = createRecorder($("#practice-recorder"), {
    video: wantsVideo,
    maxSeconds: 90,
    fallback: "You can still practice by saying the idea above out loud to yourself.",
    onChange: (hasRecording) => { $("#practice-delete").hidden = !hasRecording; },
  });
}

document.querySelectorAll('input[name="practice-format"]').forEach((radio) => {
  radio.addEventListener("change", makePracticeRecorder);
});

$("#practice-new-prompt").onclick = () => {
  promptIndex = (promptIndex + 1) % PRACTICE_PROMPTS.length;
  $("#practice-prompt").textContent = PRACTICE_PROMPTS[promptIndex];
};

$("#practice-delete").onclick = () => {
  practiceRecorder.cancel();
  showToast("Deleted. Nothing was saved.");
};

// ================= My group =================
let icebreakerIndex = 0;

// Shows the groups the student has joined, the chosen group's comments, and the icebreaker.
function renderGroup() {
  renderGroupTabs();
  const group = currentGroup();
  $("#group-title").textContent = group ? group.name : "My group";
  $("#group-empty").hidden = Boolean(group);
  $("#group-body").hidden = !group;
  if (!group) return;

  $("#group-code").innerHTML = `Group password: <strong>${esc(group.code)}</strong>. Share it only with your group.`;

  const list = $("#member-list");
  list.innerHTML = group.posts.length
    ? group.posts.map((post) => postCardHTML(post)).join("")
    : `
      <div class="empty group-empty">
        <span class="icon-circle tint-amber">${ICONS.hand}</span>
        <p>No comments yet. You can go first, in whatever way feels comfortable.</p>
        <button type="button" class="btn btn-primary" data-new>Start a new comment</button>
      </div>`;
  list.querySelectorAll("[data-reply]").forEach((b) => (b.onclick = () => openSheet({ kind: "reply", postId: Number(b.dataset.reply) })));
  list.querySelectorAll("[data-report]").forEach((b) => (b.onclick = () => openReport(Number(b.dataset.report))));
  list.querySelectorAll("[data-remove-item]").forEach((b) => (b.onclick = () => {
    removeItem(Number(b.dataset.removeItem));
    showToast("Removed.");
    refreshScreen();
  }));
  const newBtn = list.querySelector("[data-new]");
  if (newBtn) newBtn.onclick = () => openSheet({ kind: "comment" });

  $("#icebreaker-text").textContent = ICEBREAKERS[icebreakerIndex];
}

// One comment, with its replies, and the Reply / Report buttons.
function postCardHTML(post) {
  const isMe = post.author === "me";
  const name = authorName(post.author);
  const color = authorColor(post.author);
  const reported = !isMe && hasReported(post.id);
  const replies = post.replies.length ? `
      <div class="thread-replies">
        ${post.replies.map((r) => `
          <div class="reply">
            <p class="muted reply-name">${esc(authorName(r.author))} · ${TYPE_LABELS[r.type]}</p>
            ${itemHTML(r)}
          </div>`).join("")}
      </div>` : "";
  return `
    <article class="card member" style="--member:${esc(color)}">
      <div class="member-head">
        <span class="avatar" style="background:${esc(color)}" aria-hidden="true">${esc(name[0])}</span>
        <div>
          <h2>${esc(name)}</h2>
          <p class="muted">${TYPE_LABELS[post.type]}</p>
        </div>
      </div>
      ${itemHTML(post)}
      ${replies}
      <div class="member-actions">
        <button type="button" class="btn btn-secondary" data-reply="${post.id}">Reply${post.replies.length ? ` (${post.replies.length})` : ""}</button>
        ${isMe ? "" : reported
          ? `<span class="reported-note">${ICONS.flag} You reported this. Your teacher will check it.</span>`
          : `<button type="button" class="btn-link subtle" data-report="${post.id}" aria-label="Report ${esc(name)}'s comment">${ICONS.flag} Report</button>`}
      </div>
    </article>`;
}

// ---------- Group tabs at the top of My group ----------

// Draws one tab per joined group. Only the selected tab is in the Tab-key order;
// the arrow keys move between tabs (the usual pattern for accessible tabs).
function renderGroupTabs() {
  const tabs = $("#group-tabs");
  tabs.hidden = state.myGroupIds.length === 0;
  tabs.innerHTML = state.myGroupIds.map((id) => {
    const group = findGroup(id);
    const selected = id === state.currentGroupId;
    return `
      <button type="button" role="tab" class="group-tab" id="group-tab-${esc(id)}"
        data-group="${esc(id)}" aria-selected="${selected}" tabindex="${selected ? 0 : -1}">
        <span class="group-tab-title">${esc(group.name)}</span>
      </button>`;
  }).join("");

  tabs.querySelectorAll('[role="tab"]').forEach((tab) => {
    tab.onclick = () => selectGroup(tab.dataset.group);
    tab.onkeydown = onGroupTabKey;
  });
}

// Switch to another group and keep keyboard focus on its tab.
function selectGroup(id) {
  if (!findGroup(id)) return;
  state.currentGroupId = id;
  hideToast();
  renderGroup();
  const tab = document.getElementById("group-tab-" + id);
  if (tab) tab.focus();
}

// Left/Right arrows move to the previous/next tab. Home/End jump to the first/last.
function onGroupTabKey(event) {
  const ids = state.myGroupIds;
  const index = ids.indexOf(state.currentGroupId);
  let newIndex = null;
  if (event.key === "ArrowRight") newIndex = (index + 1) % ids.length;
  if (event.key === "ArrowLeft") newIndex = (index - 1 + ids.length) % ids.length;
  if (event.key === "Home") newIndex = 0;
  if (event.key === "End") newIndex = ids.length - 1;
  if (newIndex === null) return;
  event.preventDefault();
  selectGroup(ids[newIndex]);
}

$("#comment-new").onclick = () => openSheet({ kind: "comment" });

// ---------- Make or join a group ----------
const setupPanel = $("#group-setup");

// A group password: 4 to 12 letters or numbers, so it is easy to type.
function isValidCode(code) {
  return /^[A-Za-z0-9]{4,12}$/.test(code);
}

function openSetup() {
  setupPanel.hidden = false;
  $("#setup-open").setAttribute("aria-expanded", "true");
  $("#create-name").focus();
}

function closeSetup() {
  setupPanel.hidden = true;
  $("#setup-open").setAttribute("aria-expanded", "false");
  ["create", "join"].forEach((form) => {
    $("#" + form + "-form").reset();
    setupError(form, "");
  });
}

// Shows a message under one form (an empty message hides it).
function setupError(form, message) {
  const box = $("#" + form + "-error");
  box.textContent = message;
  box.hidden = !message;
}

$("#setup-open").onclick = () => (setupPanel.hidden ? openSetup() : closeSetup());
$("#empty-setup").onclick = openSetup;
$("#setup-close").onclick = closeSetup;

$("#create-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#create-name").value.trim();
  const code = $("#create-code").value.trim();
  if (!name) return setupError("create", "Give your group a name.");
  if (!isValidCode(code)) return setupError("create", "The password needs 4 to 12 letters or numbers.");
  if (findGroupByName(name)) return setupError("create", "A group with this name already exists. Try a different name, or join it instead.");

  const group = { id: "group-" + nextId++, name, code, posts: [], reports: [] };
  state.groups.push(group);
  state.myGroupIds.push(group.id);
  state.currentGroupId = group.id;
  closeSetup();
  showToast(`“${name}” is ready. Share the password with your group.`);
  refreshScreen();
});

$("#join-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#join-name").value.trim();
  const code = $("#join-code").value.trim();
  if (!name) return setupError("join", "Type the group name.");
  const group = findGroupByName(name);
  if (!group) return setupError("join", "We couldn't find a group with that name. Check the spelling with your group.");
  if (group.code.toLowerCase() !== code.toLowerCase()) return setupError("join", "That password doesn't match. Ask your group for it.");

  const alreadyIn = state.myGroupIds.includes(group.id);
  if (!alreadyIn) state.myGroupIds.push(group.id);
  state.currentGroupId = group.id;
  closeSetup();
  showToast(alreadyIn ? `You're already in “${group.name}”. Here it is.` : `You joined “${group.name}”.`);
  refreshScreen();
});

// Clear the error as soon as the student starts fixing it.
["create-name", "create-code", "join-name", "join-code"].forEach((id) => {
  $("#" + id).addEventListener("input", () => setupError(id.startsWith("create") ? "create" : "join", ""));
});

// ================= Comment and reply menu (the 5 ways) =================
const sheet = $("#reply-sheet");
let sheetCtx = null;      // { kind: "comment" } for a new comment, or { kind: "reply", postId }
let sheetGroupId = null;  // the group this comment or reply belongs to
let sheetRecorder = null;

function isNewComment() {
  return sheetCtx !== null && sheetCtx.kind === "comment";
}

function openSheet(ctx) {
  const group = currentGroup();
  if (!group) return;
  sheetCtx = ctx;
  sheetGroupId = group.id;
  if (isNewComment()) {
    $("#sheet-title").textContent = "New comment";
  } else {
    const post = findPost(ctx.postId);
    // The comment may have been deleted by the teacher. Then there is nothing to reply to.
    if (!post) {
      showToast("That comment isn't here anymore.");
      refreshScreen();
      return;
    }
    $("#sheet-title").textContent = post.author === "me" ? "Reply to your comment" : "Reply to " + authorName(post.author);
  }
  // Always show which group this is for, so nobody posts in the wrong place.
  $("#sheet-for").textContent = "In: " + group.name;
  showReplyMenu();
  sheet.showModal();
  sheet.querySelector(".option").focus();
}

function stopSheetRecorder() {
  if (sheetRecorder) {
    sheetRecorder.cancel();
    sheetRecorder = null;
  }
}

sheet.addEventListener("close", stopSheetRecorder);
$("#sheet-close").onclick = () => sheet.close();
// Tapping the dark area outside the sheet also closes it.
sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });

// Screen 1 of the sheet: the list of all ways to reply.
function showReplyMenu() {
  stopSheetRecorder();
  const last = Number(loadSetting("lastReplyStep"));
  // A new comment skips "reaction" (there is nothing to react to yet).
  const options = REPLY_OPTIONS.filter((o) => !(isNewComment() && o.key === "reaction"));

  const body = $("#sheet-body");
  body.innerHTML = `
    <p class="subtitle">${options.length === 5 ? "Five" : "Four"} ways to say hi. Pick whatever feels right today. Every way is a good way.</p>
    ${options.map((o) => `
      <button type="button" class="option tint-${o.tint}" data-key="${o.key}">
        <span class="icon icon-circle" aria-hidden="true">${o.icon}</span>
        <span>
          <span class="option-name">${esc(o.name)}${o.step === last ? '<span class="tag">Last time</span>' : ""}</span>
          <span class="option-desc">${esc(o.desc)}</span>
        </span>
      </button>`).join("")}`;
  body.querySelectorAll(".option").forEach((b) => (b.onclick = () => showReplyPanel(b.dataset.key)));
  if (sheet.open) body.querySelector(".option").focus();
}

// Screen 2 of the sheet: the chosen way.
function showReplyPanel(key) {
  const option = REPLY_OPTIONS.find((o) => o.key === key);
  const isComment = isNewComment();
  const cardType = isComment ? INTRO_CARD : REPLY_CARD;

  const body = $("#sheet-body");
  body.innerHTML = `
    <button type="button" class="btn-link" data-act="menu">${ICONS.back} Other ways</button>
    <h3 class="panel-title" tabindex="-1"><span class="icon-circle tint-${option.tint}" aria-hidden="true">${option.icon}</span> ${esc(option.name)}</h3>
    <div data-area></div>`;
  body.querySelector('[data-act="menu"]').onclick = showReplyMenu;
  const area = body.querySelector("[data-area]");
  // Move keyboard/screen reader focus to the new panel's title.
  body.querySelector(".panel-title").focus();

  // Step 1: reaction. Tapping one sends it.
  if (key === "reaction") {
    area.innerHTML = `
      <p class="hint">Tap one to send it.</p>
      <div class="reaction-grid">
        ${REACTIONS.map((r) => `<button type="button" class="reaction-btn">${esc(r)}</button>`).join("")}
      </div>`;
    area.querySelectorAll(".reaction-btn").forEach((b) => (b.onclick = () => send({ type: "reaction", text: b.textContent })));
    return;
  }

  // Step 2: build a card.
  if (key === "card") {
    area.innerHTML = `<div data-card></div>${sendBarHTML()}`;
    const sendBtn = area.querySelector('[data-act="send"]');
    const note = area.querySelector("[data-send-note]");
    // The Send button only works once the card has some words.
    // With own words, the card goes to the teacher first, and the button says so.
    const card = createCardMaker(area.querySelector("[data-card]"), cardType, (info) => {
      sendBtn.disabled = !info.canSend;
      sendBtn.textContent = info.ownWords ? "Send to my teacher first" : "Send card";
      note.textContent = !info.canSend ? "Add at least one word to send."
        : info.ownWords ? "Your teacher will check this first, then your group can see it."
        : "Your group will see it right away.";
    });
    sendBtn.onclick = () => send({ type: "card", text: card.getText(), ownWords: card.getOwnWords() });
    return;
  }

  // Steps 3, 4, 5: recordings.
  let html = "";
  if (key === "read") html += `<p class="step-label">1. Build your card</p><div data-card></div><p class="step-label">2. Read it out loud</p>`;
  if (key === "voice") html += `<p class="hint">Not sure what to say? ${esc(isComment ? VOICE_TIPS.intro : VOICE_TIPS.reply)}</p>`;
  if (key === "video") html += `<p class="notice">${ICONS.video}<span>Your camera is always optional. You can go back and pick a voice message anytime.</span></p>`;
  html += `<div data-rec></div>${sendBarHTML()}`;
  area.innerHTML = html;

  const sendBtn = area.querySelector('[data-act="send"]');
  const note = area.querySelector("[data-send-note]");
  // Send works once there is a recording (and, for "read", a card with words).
  // The line under the button says what is still needed, or who will see it.
  let hasRecording = false;
  let cardInfo = { canSend: key !== "read", ownWords: "" };
  const updateSend = () => {
    sendBtn.disabled = !(hasRecording && cardInfo.canSend);
    sendBtn.textContent = cardInfo.ownWords ? "Send to my teacher first" : "Send";
    if (!hasRecording) note.textContent = "Record yourself first to send.";
    else if (!cardInfo.canSend) note.textContent = "Add at least one word to your card first.";
    else if (cardInfo.ownWords) note.textContent = "Your teacher will check this first, then your group can see it.";
    else note.textContent = "Your teacher checks recordings before your group sees them.";
  };
  const card = key === "read"
    ? createCardMaker(area.querySelector("[data-card]"), cardType, (info) => { cardInfo = info; updateSend(); })
    : null;
  sheetRecorder = createRecorder(area.querySelector("[data-rec]"), {
    video: key === "video",
    maxSeconds: key === "read" ? 60 : 90,
    fallback: 'You can also tap "Other ways" above and build a card instead. No recording needed.',
    onChange: (has) => { hasRecording = has; updateSend(); },
  });
  updateSend(); // show the right button text and note from the start
  sendBtn.onclick = () => {
    const recording = sheetRecorder.getRecording();
    if (!recording) return;
    send({ type: key, text: card ? card.getText() : "", ownWords: card ? card.getOwnWords() : "", media: recording });
  };
}

// The Send button and the line under it. It sticks to the bottom of the sheet,
// so students don't have to scroll down to find it.
function sendBarHTML() {
  return `
    <div class="sheet-send-bar">
      <button type="button" class="btn btn-primary btn-block" data-act="send" disabled>Send</button>
      <p class="hint center send-note" data-send-note aria-live="polite"></p>
    </div>`;
}

// Saves what you sent (a new comment or a reply) and closes the sheet.
function send(details) {
  const group = findGroup(sheetGroupId);
  // For a reply: the comment we are replying to (it may have been deleted meanwhile).
  const parent = isNewComment() ? null : findPost(sheetCtx.postId);
  if (!group || (!isNewComment() && !parent)) {
    sheet.close();
    showToast("That comment isn't here anymore, so your reply wasn't sent.");
    refreshScreen();
    return;
  }
  const isRecording = Boolean(details.media);
  const ownWords = details.ownWords || "";
  // Recordings and anything with the student's own words wait for the teacher.
  const needsTeacher = isRecording || ownWords !== "";
  const item = {
    id: nextId++,
    groupId: group.id,
    author: "me",
    type: details.type,
    text: details.text || "",
    media: details.media || null,
    ownWords: ownWords, // kept separately so the teacher can see exactly what was typed
    status: needsTeacher ? "pending" : "posted", // reactions and cards with only preset words post right away
    replies: [],
  };
  if (isNewComment()) group.posts.unshift(item); // newest comment at the top
  else parent.replies.push(item);

  // Remember the choice for the "Last time" tag, but never for video.
  const option = REPLY_OPTIONS.find((o) => o.key === details.type);
  if (option.key !== "video") saveSetting("lastReplyStep", String(option.step));

  sheet.close();
  if (isRecording) {
    showToast("Sent! Your teacher will check it, then your group can see it.");
  } else if (needsTeacher) {
    showToast("Sent! Your teacher will check your own words, then your group can see it.");
  } else {
    // Reactions and cards post right away, so offer a quick Undo in case of a mis-tap.
    showToast("Sent! Nice one.", () => {
      removeItem(item.id);
      refreshScreen();
      showToast("Removed. Nothing was sent.");
    });
  }
  refreshScreen();
}

// Deletes one of your comments or replies (no message here: the caller shows one).
function removeItem(id) {
  state.groups.forEach((group) => {
    group.posts = group.posts.filter((p) => p.id !== id);
    group.posts.forEach((p) => (p.replies = p.replies.filter((r) => r.id !== id)));
  });
}

// How one comment or reply looks in the thread.
// Your own items show their status. Groupmates' items just show what they sent.
function itemHTML(item) {
  if (item.type === "reaction") return `<span class="reaction-chip">${esc(item.text)}</span>`;

  let html = item.text ? `<div class="say-card small">${esc(item.text)}</div>` : "";
  const media = item.media ? mediaTag(item.media) : "";

  if (item.author !== "me") {
    // Sample classmates: a friendly placeholder if a sample file is missing.
    if (item.type !== "card" && !item.media) {
      html += `<div class="media-placeholder">${item.type === "video" ? ICONS.video + " Sample video" : ICONS.mic + " Sample voice message"} coming soon</div>`;
    }
    return html + media;
  }

  if (item.status === "pending") {
    const what = item.media ? "" : " to check your own words";
    html += `<p class="badge badge-pending">${ICONS.clock} Waiting for your teacher${what}. Only you can see this for now.</p>` + media;
  } else if (item.status === "declined") {
    html += `<p class="badge badge-declined">Your ${TYPE_LABELS[item.type].toLowerCase()}: almost! Your teacher asked for a new one. Try again whenever you're ready, in any way you like.</p>
      <button type="button" class="btn-link subtle" data-remove-item="${item.id}">Remove</button>`;
  } else {
    // "posted" or "approved": the group can see it.
    html += media + `<p class="seen-note">${ICONS.check} Your group can see this</p>`;
  }
  return html;
}

$("#icebreaker-next").onclick = () => {
  icebreakerIndex = (icebreakerIndex + 1) % ICEBREAKERS.length;
  $("#icebreaker-text").textContent = ICEBREAKERS[icebreakerIndex];
};

// ================= Report =================
const reportSheet = $("#report-sheet");
let reportPostId = null;

function openReport(postId) {
  const post = findPost(postId);
  if (!post) return;
  reportPostId = postId;
  $("#report-title").textContent = "Report " + authorName(post.author) + "'s comment";
  $("#report-reasons").innerHTML = REPORT_REASONS
    .map((r) => `<button type="button" class="reason-btn">${esc(r)}</button>`).join("");
  $("#report-reasons").querySelectorAll(".reason-btn").forEach((b) => {
    b.onclick = () => {
      const group = findGroup(post.groupId);
      // If the comment was deleted while the sheet was open, there is nothing to report.
      if (!group || !findPost(reportPostId)) {
        reportSheet.close();
        showToast("That comment isn't here anymore.");
        refreshScreen();
        return;
      }
      group.reports.push({ id: nextId++, groupId: group.id, postId: reportPostId, reason: b.textContent, handled: false });
      reportSheet.close();
      showToast("Thanks for speaking up. Your teacher will take a look.");
      refreshScreen();
    };
  });
  reportSheet.showModal();
}

// Has the student already reported this comment (and the teacher hasn't handled it yet)?
function hasReported(postId) {
  const post = findPost(postId);
  const group = post && findGroup(post.groupId);
  return Boolean(group) && group.reports.some((r) => r.postId === postId && !r.handled);
}

$("#report-close").onclick = () => reportSheet.close();
reportSheet.addEventListener("click", (e) => { if (e.target === reportSheet) reportSheet.close(); });

// ================= Teacher view =================
// A small "Group: Group 2" line for the teacher's cards.
function groupLabelHTML(groupId) {
  const group = findGroup(groupId);
  return `<p class="group-label"><strong>Group:</strong> ${esc(group ? group.name : "Unknown")}</p>`;
}

function renderTeacher() {
  const pending = myItems().filter((item) => item.status === "pending");
  $("#pending-list").innerHTML = pending.length
    ? pending.map((item) => `
        <article class="card">
          ${groupLabelHTML(item.groupId)}
          <p><strong>From:</strong> Demo student</p>
          <p class="muted">${TYPE_LABELS[item.type]}</p>
          ${item.text ? `<div class="say-card small">${esc(item.text)}</div>` : ""}
          ${item.ownWords ? `<p class="own-words-check"><strong>Own words:</strong> “${esc(item.ownWords)}”</p>` : ""}
          ${item.media ? mediaTag(item.media) : ""}
          <div class="member-actions">
            <button type="button" class="btn btn-primary" data-approve="${item.id}">${ICONS.check} Approve</button>
            <button type="button" class="btn btn-secondary" data-decline="${item.id}">Don't approve</button>
          </div>
        </article>`).join("")
    : `<div class="empty"><span class="icon-circle tint-green">${ICONS.check}</span>All caught up! New recordings and cards with own words will show up here.</div>`;

  const openReports = allReports().filter((r) => !r.handled && findPost(r.postId));
  $("#report-list").innerHTML = openReports.length
    ? openReports.map((r) => {
        const post = findPost(r.postId);
        return `
        <article class="card">
          ${groupLabelHTML(r.groupId)}
          <p><strong>Reported comment:</strong> ${esc(authorName(post.author))}'s comment (${TYPE_LABELS[post.type]})</p>
          <p><strong>Reason:</strong> ${esc(r.reason)}</p>
          ${itemHTML(post)}
          <div class="member-actions">
            <button type="button" class="btn btn-secondary" data-handled="${r.id}">${ICONS.check} Keep it</button>
            <button type="button" class="btn btn-secondary" data-delete-post="${r.postId}">${ICONS.trash} Delete comment</button>
          </div>
        </article>`;
      }).join("")
    : `<div class="empty"><span class="icon-circle tint-blue">${ICONS.smile}</span>No reports right now.</div>`;

  document.querySelectorAll("#pending-list [data-approve]").forEach((b) => (b.onclick = () => decide(b.dataset.approve, "approved")));
  document.querySelectorAll("#pending-list [data-decline]").forEach((b) => (b.onclick = () => decide(b.dataset.decline, "declined")));
  document.querySelectorAll("#report-list [data-handled]").forEach((b) => (b.onclick = () => {
    const report = allReports().find((r) => r.id === Number(b.dataset.handled));
    if (report) report.handled = true;
    showToast("Okay, the comment stays. Report closed.");
    refreshScreen();
  }));
  document.querySelectorAll("#report-list [data-delete-post]").forEach((b) => (b.onclick = () => deleteReportedPost(Number(b.dataset.deletePost))));
}

// The teacher deletes a reported comment (and its replies) so the group can't see it.
// Every open report about that comment is closed too. "Undo" puts it all back.
function deleteReportedPost(postId) {
  const post = findPost(postId);
  const group = post && findGroup(post.groupId);
  if (!group) return;

  // Remember where the comment was, so Undo can put it back in the same spot.
  const position = group.posts.indexOf(post);
  // The open reports about this comment, so Undo can open them again.
  const closedReports = group.reports.filter((r) => r.postId === postId && !r.handled);

  group.posts.splice(position, 1); // its replies go with it, because they live inside the post
  closedReports.forEach((r) => (r.handled = true));
  refreshScreen();

  showToast("Comment deleted. The group can't see it anymore.", () => {
    group.posts.splice(position, 0, post);
    closedReports.forEach((r) => (r.handled = false));
    refreshScreen();
    showToast("Comment is back.");
  });
}

function decide(id, newStatus) {
  const item = findItem(Number(id));
  if (!item) return;
  item.status = newStatus;
  showToast(newStatus === "approved" ? "Approved. The group can see it now." : "Not approved. The student can send a new one.");
  refreshScreen();
}

// ================= Light / dark mode =================
// The little script at the top of index.html already picked a theme when the page opened.
// This button lets the student switch it, and we remember the choice for next time.
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  updateThemeButton();
}

// The button shows what it will switch TO: "Dark mode" while light, "Light mode" while dark.
function updateThemeButton() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  $("#theme-toggle").innerHTML = isDark ? ICONS.sun + "Light mode" : ICONS.moon + "Dark mode";
}

function setupThemeButton() {
  updateThemeButton();
  $("#theme-toggle").onclick = () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const newTheme = isDark ? "light" : "dark";
    saveSetting("theme", newTheme); // remember it (ignored if storage is blocked)
    setTheme(newTheme);
  };
  // If the student never pressed the button, follow the device when its setting changes.
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
      if (!loadSetting("theme")) setTheme(e.matches ? "dark" : "light");
    });
  }
}

// ================= Start the app =================
fillIcons();
setupThemeButton();
document.title = APP_NAME;
$("#counselor-info").textContent = COUNSELOR_INFO;
document.querySelectorAll("[data-app-name]").forEach((e) => (e.textContent = APP_NAME));
showScreen();
