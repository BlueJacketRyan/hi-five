# Hi Five

**Hackathon 2.0: Human Connection · Challenge: Building trust**

Hi Five is an icebreaker app for an advisory class. It's built for students who feel anxious about speaking. Classmates join small groups with a name and password and get to know each other through a comment thread. There's no typing: they use quick reactions, word cards, their voice, or video, whichever feels comfortable that day. Then the app suggests an icebreaker for meeting in person.

This is a prototype. Nothing is saved to a server, and refreshing the page starts the demo over.

## How to run it

You need a computer with Python 3 (Macs already have it) and Chrome, Edge, or Safari.

1. Open Terminal in this folder.
2. Run:
   ```
   python3 -m http.server 8000 --directory site
   ```
3. Open **http://localhost:8000** in the browser.

Recording needs `localhost` or an `https://` link. If you open `index.html` by double-clicking it, everything works except recording.

**Demo group:** "Group 2", password **HI5**. You're already in it. Try making your own group too.

**Sample recordings:** our teammates' sample video and voice messages are not on GitHub, to protect their privacy. Without them, those posts show "Recording not available here". Everything else works, including recording your own.

## The 5 ways to say hi

Every reply menu shows all five. Students pick any one, in any order, with no streaks and no pressure.

| Step | What you do | Teacher checks it first? |
|---|---|---|
| 1. Tap a reaction | Pick a kind preset, like 👍 "Great idea!" | No |
| 2. Build a card | Fill in the blanks or tap word tiles | Only if you add your own words |
| 3. Read your card aloud | Record yourself reading your card (up to 60 s) | Yes |
| 4. Voice message | Say it in your own words (up to 90 s) | Yes |
| 5. Video message | Same, with the camera on. Always optional. | Yes |

## What's in each file

| File | What it does |
|---|---|
| `site/index.html` | The page layout: every screen (Home, Practice, My group, Teacher) and the pop-up menus. |
| `site/style.css` | How it looks: colors, light and dark mode, phone and computer layouts. |
| `site/data.js` | All the words and sample content: card choices, word tiles, practice prompts, icebreakers, groupmates. Change words here without touching the code. |
| `site/app.js` | What it does. Sections are marked with `// ====` headings: Screens, Recorder, Build-a-card, Home, Practice, My group, Comment menu, Report, Teacher view, Light/dark mode. |
| `site/videos/` | Our teammates' sample recordings (not on GitHub, for privacy). |
| `google-sites/build-embed.py` | Packs the whole app (and the recordings) into one file to paste into Google Sites. |
| `PROJECT_PLAN.md` | Our decisions, safety rules, and why we made them. |

It's plain HTML, CSS, and JavaScript, with no frameworks, so every line can be read and explained.

## Safety rules we built in

- **Private practice.** Practice recordings never leave the device and disappear when you leave the page.
- **Teacher approval.** Recordings and anything with a student's own words wait for the teacher before the group sees them.
- **No free typing.** Students build messages from kind words and tiles. "Own words" is limited to 40 characters and always checked by the teacher.
- **Groups need a password.** Only people who know a group's name and password can join it.
- **One-tap report** with preset reasons. Nobody else finds out who reported. The teacher can keep the comment or delete it (with Undo).
- **No download button** on recordings. The camera is always optional, and the app never defaults to video.
- **No labels.** The app never calls anyone anxious, and it's not therapy. Home has one quiet line pointing to the school counselor.

## What a real version would still need

- School logins and a server, so groups, passwords, and posts are shared between devices (right now they live only in one browser).
- A real teacher login for the Teacher view.
- A school privacy review before storing any student recordings.
