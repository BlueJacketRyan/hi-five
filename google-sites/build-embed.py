"""Builds hi-five-embed.html: one file to paste into Google Sites (Insert > Embed > Embed code).

Google Sites can't see our site/videos folder, so this puts everything INSIDE the one file:
  - style.css, data.js and app.js
  - the sample recordings, turned into text ("data URLs")

Leo's video (site/videos/leo.mp4, 3.9 MB) is too big to paste, so the embed uses an even smaller copy: google-sites/leo-small.mp4 (360 KB).
The app on localhost still uses the full-size files in site/videos.

Run it from the project folder:   python3 google-sites/build-embed.py
"""
import base64
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
OUT = ROOT / "google-sites" / "hi-five-embed.html"

# Which file to use for each recording in the embed, and its type.
MEDIA = {
    "videos/leo.mp4": (ROOT / "google-sites" / "leo-small.mp4", "video/mp4"),
    "videos/jayden.m4a": (SITE / "videos" / "jayden.m4a", "audio/mp4"),
    "videos/minjae.m4a": (SITE / "videos" / "minjae.m4a", "audio/mp4"),
}


def data_url(path, mime):
    return "data:" + mime + ";base64," + base64.b64encode(path.read_bytes()).decode("ascii")


html = (SITE / "index.html").read_text()
css = (SITE / "style.css").read_text()
data = (SITE / "data.js").read_text()
app = (SITE / "app.js").read_text()

# Swap each recording's file path for the recording itself.
for path, (file, mime) in MEDIA.items():
    if not file.exists():
        # Recordings aren't on GitHub. Without them the app shows "Recording not available here".
        print(f"Skipping {file.name} (not downloaded)")
        continue
    # Only the real `src: "..."` lines (not example paths in comments).
    if f'src: "{path}"' not in data:
        raise SystemExit(f"data.js no longer has src: \"{path}\". Update MEDIA in this script.")
    data = data.replace(f'src: "{path}"', f'src: "{data_url(file, mime)}"')

# Put the CSS and JavaScript inside the HTML (lambda keeps backslashes in the code safe).
html = re.sub(r'<link rel="stylesheet" href="style\.css\?v=\d+">', lambda m: "<style>\n" + css + "\n</style>", html)
html = re.sub(r'<script src="data\.js\?v=\d+"></script>', lambda m: "<script>\n" + data + "\n</script>", html)
html = re.sub(r'<script src="app\.js\?v=\d+"></script>', lambda m: "<script>\n" + app + "\n</script>", html)
for leftover in ("style.css?v", "data.js?v", "app.js?v"):
    if leftover in html:
        raise SystemExit(f"Couldn't inline {leftover}. Check the tags in index.html.")

OUT.write_text(html)
print(f"Wrote {OUT} ({OUT.stat().st_size // 1024} KB)")
