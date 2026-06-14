# Montassar Portfolio

A modern, minimalist personal portfolio website built with React, featuring a stacked card layout, smooth GSAP scroll animations, and an interactive project gallery.

## Tech Stack

- **React 19** — UI library
- **Framer Motion** — entrance animations
- **GSAP + ScrollTrigger** — scroll-driven stacked card effects
- **Tailwind CSS** — utility-first styling

## Features

- Hero section with subtle entrance animations
- GSAP-powered stacked project cards with pin + scale on scroll
- Image carousel gallery for each project with touch swipe support
- Dark mode support
- Fully responsive (mobile / tablet / desktop)
- Modern, clean UI inspired by Apple / Stripe design language

## Getting Started

```bash
npm install
npm start
```

Runs the app at [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Produces an optimized production build in the `build/` folder.

## Project Structure

```
src/
├── About.js
├── Contact.js
├── Footer.js
├── GridBackground.js
├── Home.js
├── ImageCarousel.js    # Reusable image carousel with prev/next + dots
├── Navbar.js
├── ProjectCard.js      # Individual project card layout
├── Projects.js           # Project data + stacked card scroll section
├── Scroll.js
└── Theme.js

public/assets/          # Per-project screenshot folders
├── noor-quran/
├── OnClick Shop/
├── Moody/
├── Codeforces Tunisian Standings/
├── project_sepa_validator/
└── lms-planning/
```
