# SmokeyJay247 Portfolio & `> CONNECT` Browser Heist Game

This archive contains your complete static portfolio website updated with **`> CONNECT`**, your playable 3-to-5-minute terminal hacking heist game.

## Files Included
- `index.html` — Home page featuring a live spotlight banner for `> CONNECT` and featured builds.
- `projects.html` — Filterable project directory linking directly to `./connect/`.
- `upcoming.html` — Roadmap page for upcoming builds.
- `projects.js` — Central project data file (`> CONNECT` added as a featured live release).
- `style.css` — Shared `@smokeyjay247` dark terminal stylesheet (`#0b0e14`, `#00ff66`, `#00e5ff`).
- `connect/index.html` — The standalone, mobile-first `> CONNECT` browser game (with Daily Heist seeds, two-pass per-digit lock marks, guided First Heist tutorial, and a **Copy Result for Discord** share button).

## How to Update Your Site & Share on Discord

1. **Replace the files in your local `smokeyjay-site` folder**
   Extract this ZIP into your `smokeyjay-site` directory so `connect/index.html` sits alongside `index.html`, `projects.html`, `upcoming.html`, `projects.js`, and `style.css`.

2. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Add CONNECT browser heist game and update portfolio links"
   git push
   ```

3. **Share in Discord**
   Once GitHub Pages finishes building (~60 seconds), post your direct game link in Discord:
   - **Direct Game Link:** `https://smokeyjay-dev.github.io/smokeyjay-site/connect/`
   - **Portfolio Home:** `https://smokeyjay-dev.github.io/smokeyjay-site/`
