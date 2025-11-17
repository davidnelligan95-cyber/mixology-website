# Mixology — Static DJ Collective Site

This is a simple static site scaffold for a DJ collective with a home page and 5 DJ profile pages.

Files created:

- `index.html` — home page with DJ tiles
- `djs/dj1.html` ... `djs/dj5.html` — individual DJ profile pages
- `css/styles.css` — basic styling
- `js/main.js` — small navigation toggle
- `assets/placeholder.svg` — placeholder image for DJs

How to view locally

Option 1: Open `index.html` in your browser (double-click)

Option 2: Run a lightweight local server (recommended):

PowerShell example:

```powershell
cd 'c:\Users\david\Documents\mixology website'
python -m http.server 8000
```

Then open `http://localhost:8000`.

Next steps you may want:
- Replace `assets/placeholder.svg` with real photos (keep filenames under `assets/`).
- Add SoundCloud/Mixcloud iframes to DJ pages.
- Provide real emails and social links.
- Add meta tags or analytics.
