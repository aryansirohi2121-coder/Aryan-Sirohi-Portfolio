# Aryan Sirohi — Moonlit Studio

A Japanese-inspired, interactive developer portfolio built with **HTML**, **CSS**, and **vanilla JavaScript** — no frameworks, build tools, or external runtime dependencies required.

> **Developer. Student. Curious builder.**  
> Computer Science & Engineering (AI & ML) student at Newton School of Technology.

---

## Features

- **Interactive Moonlit Workspace** — Explore a full-bleed Japanese-inspired studio with clickable hotspots (including the custom desk plaque) leading to **About Me**, **Projects**, **Skills**, **Open Source**, **Hackathons**, **Contact**, and a **Lighting** toggle.
- **Dynamic Room Lighting** — Toggle between warm lantern light and a dimmed midnight mood (`Dim lights` / `Brighten lights`, or click the lantern hotspot directly).
- **Cinematic Sliding-Door Intro** — Opening shoji-screen arrival animation revealing the live homepage, with **Skip intro** and **Replay intro** controls, focus management (`inert`, `Escape`/`Tab` trap), and full `prefers-reduced-motion` support.
- **Outdoor Window Atmosphere & Motion** — Subtle outdoor-only animation confined to the window frame (swaying maple canopy, **8 drifting maple leaves**, **3 moving cloud bands**, **valley mist**, and mountain/moon depth), plus scroll progress and reveal animations (`motion.css`). Automatically pauses offscreen via `IntersectionObserver`.
- **Dual Local Soundtracks** — Two original local MP3 assets:
  - Soft wooden sliding-door intro cue timed to the opening animation (attempts autoplay; falls back silently if blocked and unlocks on interaction).
  - Peaceful looping night ambience with gentle breeze and leaf rustle — stays muted until **Enable sound** is clicked.
- **Automated Open Source Contributions** — Expandable accordion cards showcasing 7 verified merged public PRs, powered by `contributions.json` with an inline JSON fallback in `index.html` and a weekly GitHub Actions workflow (`.github/workflows/refresh-contributions.yml`) running `scripts/refresh-contributions.py`.
- **Certificate Preview Modal** — View participation and attendance certificates in a native `<dialog>` modal with full-size links and direct downloads.
- **Responsive Design & Scroll-Spy Navigation** — Adapts smoothly across desktop, tablet, and mobile screens with a collapsible navigation menu, dedicated mobile hero layout, and active section highlighting (`aria-current="location"`).
- **Résumé Preview & Download** — Golden-themed `View résumé` and `Download résumé` buttons pointing to `assets/Aryan_Sirohi_Resume.pdf`, with an offline `file://` download fallback in `assets/resume-preview-download.js`.

---

## Sections

- **Home** — Interactive moonlit room scene, desk plaque hotspot, lighting toggle, intro replay, and audio controls.
- **About Me** — Portrait, background, interests (problem solving, AI/ML, system design, game development), and `View résumé`.
- **Projects** — Featured hackathon team project: **ShelfSync**, a full-stack retail commerce prototype where Aryan contributed as **Data Researcher**. Includes live frontend demo ([Vercel](https://shelf-sync-tau.vercel.app/)), repository ([GitHub](https://github.com/MehulNegi/Shelf-Sync)), feature list, and tech stack badges.
- **Skills** — Python, HTML, CSS, and Bash.
- **Open Source** — Merged public pull requests across external and personal repositories with expandable problem/solution/impact summaries, skill tags, and direct PR/issue links.
- **Hackathons & Tech Events** — Build Bengaluru Hackathon 2.0 and Hacktoberfest 2026 (Hack Day Bengaluru × Devforge), with viewable and downloadable certificates.
- **Beyond Coding** — Gaming, Workout, Photography, and Video Editing.
- **Contact** — GitHub, LinkedIn, X, Gmail, plus `View résumé` and `Download résumé`.

---

## Tech Stack

- **HTML5** — Semantic markup, native `<dialog>`, `<template>`, inline SVG icons, ARIA labels and states
- **CSS3** — Custom properties, Grid/Flexbox, responsive media queries, keyframe animations, masks/clip-paths, `prefers-reduced-motion` (`style.css`, `open-source.css`, `motion.css`)
- **JavaScript (ES6+)** — DOM interactions, `IntersectionObserver`, audio playback state handling, accessible accordion cards, focus management (`script.js`, `open-source.js`)
- **Automation (Python 3 + GitHub Actions)** — Weekly refresh of merged public PR metadata (`scripts/refresh-contributions.py` + `.github/workflows/refresh-contributions.yml`)
- **Static Hosting Ready** — Includes `.nojekyll` for clean deployment on GitHub Pages

---

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── refresh-contributions.yml
├── .gitignore
├── .nojekyll
├── README.md
├── contributions.json
├── index.html
├── motion.css
├── open-source.css
├── open-source.js
├── script.js
├── style.css
├── scripts/
│   └── refresh-contributions.py
└── assets/
    ├── Aryan_Sirohi_Resume.pdf
    ├── ShelfSync_Actual_Storefront_Thumbnail.jpg
    ├── aryan-portrait.png
    ├── moonlit-room.png
    ├── open-source-plaque.webp
    ├── resume-preview-download.js
    ├── audio/
    │   ├── moonlit-intro.mp3
    │   └── moonlit-night-ambience.mp3
    ├── brands/
    │   ├── apachekafka.svg
    │   ├── bash.png
    │   ├── css.png
    │   ├── fastify.svg
    │   ├── github.png
    │   ├── gmail.png
    │   ├── html.png
    │   ├── linkedin.png
    │   ├── nodedotjs.svg
    │   ├── opensearch.svg
    │   ├── postgresql.svg
    │   ├── python.png
    │   ├── react.svg
    │   ├── tailwindcss.svg
    │   ├── typescript.svg
    │   ├── vite.svg
    │   └── x.png
    └── certificates/
        ├── build-bengaluru-2-0.png
        ├── build-bengaluru-preview.webp
        ├── hacktoberfest-2026.pdf
        └── hacktoberfest-preview.webp
```

---

## Run Locally

You can open `index.html` directly in your browser, or serve the folder over HTTP (recommended so audio, `contributions.json`, and relative paths behave like production):

```bash
python3 -m http.server 8000
```

Then visit: <http://localhost:8000>

---

## Updating Content

- **Résumé** — Replace `assets/Aryan_Sirohi_Resume.pdf` and refresh the Base64 copy inside `assets/resume-preview-download.js` from the same file so direct `file://` downloads stay in sync. Hosted deployments serve the PDF directly.
- **Open Source contributions** — The GitHub Actions workflow `.github/workflows/refresh-contributions.yml` runs weekly (and via manual dispatch) using `scripts/refresh-contributions.py` to verify merged public PRs and sync `contributions.json` with the inline snapshot in `index.html`. To apply local edits offline:
  ```bash
  python3 scripts/refresh-contributions.py --snapshot-only
  ```

---

## Deploy with GitHub Pages

1. Push this repository (including the entire `assets/` folder, `.nojekyll`, `contributions.json`, and `.github/`) to GitHub.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` folder, then click **Save**.
5. Once deployment finishes, the portfolio will be live at:  
   `https://aryansirohi2121-coder.github.io/Aryan-Sirohi-Portfolio/`

---

## Intro & Audio Notes

- The opening animation plays on the homepage (`#home`) when `prefers-reduced-motion` is not enabled, without interrupting deep links (e.g., `#projects`).
- The intro attempts to play `assets/audio/moonlit-intro.mp3` automatically without a separate sound button. If the browser blocks autoplay, the intro continues silently and interacting with or replaying the intro unlocks playback. The cue stops when the intro finishes or is skipped.
- The homepage stays silent until **Enable sound** is pressed, which loops `assets/audio/moonlit-night-ambience.mp3`.

---

## Privacy Note

Before keeping a public fork or publishing this repository, make sure you are comfortable sharing the personal details, résumé PDF, and certificates stored in `assets/`.

---

## Contact

- **GitHub:** [@aryansirohi2121-coder](https://github.com/aryansirohi2121-coder)
- **LinkedIn:** [aryan-sirohi-4a47b5421](https://www.linkedin.com/in/aryan-sirohi-4a47b5421/)
- **X:** [@mearyansirohi](https://x.com/mearyansirohi)
- **Email:** [aryansirohi2121@gmail.com](mailto:aryansirohi2121@gmail.com)

---

© 2026 Aryan Sirohi
