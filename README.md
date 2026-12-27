# Navigation Tab Menu Vol. 1

> A glassmorphic floating pill navigation dock with a spring-sliding spotlight beam, laser scan pulse, and per-tab ambient color accents.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

---

## Overview

Navigation Tab Menu Vol. 1 presents a sleek floating pill dock set against a dark dotted studio canvas with an ambient radial glow. Selecting any of the five tabs glides a single glowing indicator pill across the track, projects a soft volumetric spotlight beam downward, flashes a quick vertical scan line, and smoothly shifts the entire scene's accent palette.

## Features

- **Spring-Sliding Active Pill & Spotlight** — Dynamically measures each tab via `getBoundingClientRect()` so a single pill indicator slides and resizes smoothly (`cubic-bezier(0.22, 1, 0.36, 1)`) beneath a glowing top bar and clipped spotlight cone.
- **Per-Tab Ambient Accent Theming** — Updates `body[data-accent]` across five palettes: sky blue (`Home`), rose (`Saved`), emerald (`Create`), violet (`Profile`), and amber (`Alerts`), tinting the dock glow, brand dot, active icon, and background halo.
- **Laser Scan Pulse** — Restarts a crisp vertical white-and-accent scan line (`laserScan`) on every tab switch for subtle tactile feedback.
- **Dismissible Notification Dot** — Shows an unread amber badge dot on the `Alerts` tab that scales away automatically the first time that tab is opened.
- **Accessible Keyboard & Resize Sync** — Implements `role="tablist"` / `role="tab"` roving `tabindex`, arrow/home/end/number shortcuts, `document.fonts.ready` positioning, window resize alignment, and `prefers-reduced-motion` overrides.

## Controls & Interactions

| Input / Control | Action |
| :--- | :--- |
| Click / tap any tab (`Home`, `Saved`, `Create`, `Profile`, `Alerts`) | Moves the spotlight pill, switches the accent color, fires the scan line, and dismisses the `Alerts` dot on first visit |
| `ArrowRight` / `ArrowLeft` | Advances or reverses to the adjacent tab (wrapping around) and moves focus |
| `Home` / `End` | Jumps directly to the first (`Home`) or last (`Alerts`) tab and moves focus |
| `1`–`5` number keys | Activates tabs 1 through 5 directly |

## Project Structure

```text
navigation-tab-menu-vol-1/
├── index.html   # Header hints, 5-tab dock markup, and inline SVG icons
├── style.css    # Dark studio backdrop, accent palettes, spotlight pill, and scan animation
├── script.js    # Pill measurement, tab state, notification badge, and keyboard controls
└── README.md    # Project documentation
```

## Getting Started

No build step or package installation required.

1. **Open directly**: Open `index.html` in any modern browser.
2. **Local server** (optional, from this folder):
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000`.

## Tech Stack

- **HTML5** — Semantic `<nav>` dock with `role="tablist"`, `role="tab"`, `aria-selected`, and crisp inline SVG icons
- **CSS3** — CSS custom properties driven by `data-accent`, `backdrop-filter` glassmorphism, `clip-path` spotlight polygon, masked dot-grid backdrop, `@keyframes` scan pulse, and responsive breakpoints
- **JavaScript (ES6+)** — `getBoundingClientRect()` pill tracking, forced-reflow animation retriggering, `document.fonts.ready`, roving `tabindex`, and keyboard navigation
