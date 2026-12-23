# Aryan Sirohi — Moonlit Studio

A Japanese-inspired, interactive developer portfolio built with **HTML**, **CSS**, and **vanilla JavaScript** — no frameworks, build tools, or external runtime dependencies required.

> **Developer. Student. Curious builder.**  
> Computer Science & Engineering (AI & ML) student at Newton School of Technology.

---

## Features

- **Interactive Moonlit Workspace** — Explore a full-bleed Japanese-inspired studio with clickable hotspots leading to **About**, **Projects**, **Skills**, **Hackathons**, **Contact**, and a **Lighting** toggle.
- **Dynamic Room Lighting** — Toggle between warm lantern light and a dimmed midnight mood (`Dim lights` / `Brighten lights`, or click the lantern hotspot directly).
- **Cinematic Sliding-Door Intro** — Opening shoji-screen arrival animation revealing the live homepage, with **Skip intro** and **Replay intro** controls, focus management (`inert`, `Escape`/`Tab` trap), and full `prefers-reduced-motion` support.
- **Outdoor Window Atmosphere** — Subtle outdoor-only animation confined to the window frame: swaying maple canopy, **8 drifting maple leaves**, **3 moving cloud bands**, and **valley mist**. Automatically pauses when scrolled offscreen via `IntersectionObserver`.
- **Dual Local Soundtracks** — Two original local MP3 assets:
  - Soft wooden sliding-door intro cue timed to the opening animation (attempts autoplay; falls back silently if blocked and unlocks on interaction).
  - Peaceful looping night ambience with gentle breeze and leaf rustle — stays muted until **Enable sound** is clicked.
- **Certificate Preview Modal** — View participation and attendance certificates in a native `<dialog>` modal with full-size links and direct downloads.
- **Responsive Design** — Adapts smoothly across desktop, tablet, and mobile screens with a collapsible navigation menu and dedicated mobile hero layout.
- **Scroll-Spy Navigation** — Automatically highlights the active section as you scroll (`aria-current="location"`).

---

## Sections

- **Home** — Interactive moonlit room scene, hotspots, lighting, intro replay, and audio controls.
- **About** — Portrait, background, interests (problem solving, AI/ML, system design, game development), and résumé links.
- **Projects** — Featured project: **Shadow Instinct**, a 2D fighting game built with Python and Pygame ([GitHub](https://github.com/aryansirohi2121-coder/shadow-instinct)).
- **Skills** — Python, HTML, CSS, and Bash.
- **Hackathons & Tech Events** — Build Bengaluru Hackathon 2.0 and Hacktoberfest 2026 (Hack Day Bengaluru × Devforge), with viewable and downloadable certificates.
- **Contact** — GitHub, LinkedIn, X, Gmail, and résumé view/download.

---

## Tech Stack

- **HTML5** — Semantic markup, native `<dialog>`, ARIA labels and states
- **CSS3** — Custom properties, Grid/Flexbox, responsive media queries, keyframe animations, masks/clip-paths, `prefers-reduced-motion`
- **JavaScript (ES6+)** — DOM interactions, `IntersectionObserver`, audio playback state handling, focus management
- **Static Hosting Ready** — Includes `.nojekyll` for clean deployment on GitHub Pages

---

## Project Structure

```text
.
├── .gitignore
├── .nojekyll
├── README.md
├── index.html
├── style.css
├── script.js
└── assets/
    ├── Aryan_Sirohi_Resume_Updated.pdf
    ├── aryan-portrait.png
    ├── moonlit-room.png
    ├── shadow-instinct.webp
    ├── audio/
    │   ├── moonlit-intro.mp3
    │   └── moonlit-night-ambience.mp3
    ├── brands/
    │   ├── bash.png
    │   ├── css.png
    │   ├── github.png
    │   ├── gmail.png
    │   ├── html.png
    │   ├── linkedin.png
    │   ├── python.png
    │   └── x.png
    └── certificates/
        ├── build-bengaluru-2-0.png
        ├── build-bengaluru-preview.webp
        ├── hacktoberfest-2026.pdf
        └── hacktoberfest-preview.webp
```

---

## Run Locally

You can open `index.html` directly in your browser, or serve the folder over HTTP (recommended so audio and relative paths behave like production):

```bash
python3 -m http.server 8000
```

Then visit: <http://localhost:8000>

---

## Deploy with GitHub Pages

1. Push this repository (including the entire `assets/` folder and `.nojekyll`) to GitHub.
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
