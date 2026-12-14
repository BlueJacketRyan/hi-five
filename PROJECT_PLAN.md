# Project Plan

_Last updated: December 14, 2026. Submission: Tuesday, December 15, 2026._

## The idea: Hi Five
A class-only **icebreaker** space where classmates get to know each other through **short voice or video recordings and word cards instead of typed text**. It is built for students with social anxiety. Students join small groups with a name and password, post comments, and reply in threads. Classmates "meet" through recordings first, then meet in person. Teachers use it mainly as an icebreaker, not for assignments.

**Challenge it answers:** Building trust. Real voices and faces, and recordings that stay inside one class, help people earn trust over time, unlike anonymous text. Reaching out is a side benefit, not the focus.

_Team decision (Dec 14, 2026): we keep only the Building trust challenge, because the team expects a stronger demo to set higher expectations. Build more trust-focused features, simplest first._

_Teammate feedback (Dec 14, 2026): built named groups with a password, a comment thread, and longer recordings; removed assignments. Not built: live group calls (too big, and they skip the gradual steps) and automatic transcripts (they would send students' voices to an outside service)._

## Decisions made
1. **Pilot in one classroom first.** We pitch it as a test run in a single class. If it works, it can expand to more classes or the whole school later.
2. **Voice or video, never text.** Students choose voice-only or video for each recording. There are no text messages or text comments.
3. **Build comfort gradually, at the student's own pace.** Many students are most comfortable with text. Recordings gently move them out of that comfort zone. The path is: private practice, then voice, then video if and when they want. The app may suggest a next step but never forces one.
4. **A 5-step comfort ladder** (see below) bridges texting and talking without ever allowing free typing.
5. **Every reply offers all 5 options.** Tapping "Reply" on any message opens a menu showing all five ways to reply. The student picks whichever feels right that day.
6. **Demo with fake sample videos.** The team will provide sample videos. They get embedded only **after** the core UI is done and users can navigate the pages easily.
7. **Groups with a password, no assignments.** Students make a group (name + a 4–12 letter/number password) or join one by typing its name and password. Each joined group is a tab in "My group". Assignments were removed completely (Dec 14): the app is about getting to know classmates. The demo group is "Group 2", password HI5. In the demo the password is checked only in the browser; a real version needs school logins and a server.
8. **Sample groupmates use teammates' first names:** Leo (video), Jayden (voice), Josh (card), Minjae (card read aloud). Media is in site/videos/: leo.mp4 (video, a 640-pixel copy so the code zip stays under 10 MB; the full-quality original is Leo.mov in the project folder), jayden.m4a (voice), minjae.m4a (read-aloud voice). Josh's card has no recording.
9. **More freedom for students who don't record.** Step 2 "Build a card" has two ways: fill in the blanks (dropdowns) or **word tiles**, where students tap tiles from a big, kind word bank, including curious-question phrases, to build their own sentence. Students can also add **one short "my own words" piece (up to 40 characters)**. A card with own words waits for teacher approval, just like recordings. Cards built only from lists or tiles still post right away. Plain free typing that posts instantly is still not allowed.
10. **A comment thread, like YouTube comments.** Each group has a list of comments, newest first. Students can post as many comments as they like (they never have to delete an old recording to share something new), and anyone can reply under a comment. Comments and replies use the same 5 ways (a new comment skips reactions).
11. **Longer recordings.** Voice and video: up to 90 seconds. Card read aloud: up to 60 seconds. Practice: up to 90 seconds.

## The 5 ways to say hi (comfort steps)
| Step | What the student does | Why it's a small step |
|---|---|---|
| 1. Tap a reaction | Sends a preset reaction, e.g. 👍 "Great idea!" | No words at all. |
| 2. Build-a-card | Completes a sentence from dropdowns: "I'm good at [drawing ▾]. I like to talk about [movies ▾]." Or taps word tiles. | Planned words like texting, but no free typing. |
| 3. Read your card aloud | Records themselves reading their card (up to 60 seconds), unlimited retakes. | Real voice, but scripted. |
| 4. Free voice | A voice message in their own words, up to 90 seconds. | Unscripted voice. |
| 5. Video (optional) | Same, with the camera on. | Face shown. Always optional. |

**Reply menu design:**
- "Reply" opens a menu listing all 5 options as large buttons, each with an icon, a short name, and a one-line description. A tiny native dropdown is hard to tap and hides the options.
- The menu remembers the student's last choice but **never defaults to video**.
- Students can use any step at any time. There's no forced order, no locked steps, and no streaks.
- Steps 1–2 are preset-only, so they post right away. Steps 3–5 are recordings, so they go to the teacher for approval first.

## Safety rules (from CLAUDE.md guardrails)
- Visible only to students in the same class or group. No strangers.
- The teacher approves recordings before others can see them.
- Reactions are preset kind ones only (for example 👍 "Great idea!", 🙌 "Same here!"). No free-text comments.
- A one-tap report button with preset reasons, no typing needed. In the Teacher view each report has "Keep it" or "Delete comment" (deleting removes the comment and its replies for everyone, with an Undo).
- No download button. Camera is always optional.
- Never label anyone as anxious. The app is a support tool, not therapy. Link to the school counselor.

## Planned user flow
1. **Practice (private):** Record yourself, play it back, and delete it. Nobody else ever sees it.
2. **Join or make a group:** Type the group's name and password.
3. **Say hi:** Post a comment (card, card read aloud, voice, or video). Recordings and own words wait for the teacher first.
4. **Comment thread:** Watch or listen to classmates' comments, reply under any of them, and add new comments anytime.
5. **Meet in person:** The app suggests an icebreaker for when the group meets up.

## Build order (stop polishing once it is demo-ready)
1. Page layout and navigation: home, practice, record, group page. The priority is making it easy to use.
2. Private practice recording in the browser.
3. Embed the team's sample videos on the group page.
4. Teacher-approval and report screens (fake data is fine for the demo).
5. Pitch: problem, user flow demo, safety rules, pilot plan.

## Open questions
- ~~Product name~~ Decided: **Hi Five** (five ways to say hi). Avoid the word "ladder" in student-facing text.
- Tech stack. Suggestion: plain HTML, CSS and JavaScript, so a freshman team can understand and explain it.
- Who on the team owns which part.
