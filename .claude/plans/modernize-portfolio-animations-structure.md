---
name: Modernize Portfolio - Animations & Structure
description: Add animations to Home page and reorganize project structure
type: project
---

## Context
Your portfolio currently has all components in the /src root directory and the Home page lacks modern animations. The goal is to:
1. Add engaging animations to the Home page (fade-in, slide-in, parallax, responsive circle)
2. Reorganize the codebase into a scalable folder structure

## Implementation Plan

### 1. Reorganize Project Structure
Create new folders and move files:

```
src/
├── components/
│   ├── common/
│   │   ├── Navbar.js
│   │   ├── Theme.js
│   │   └── Circle.js
│   ├── home/
│   │   └── Scroll.js
│   ├── projects/
│   │   ├── Projects.js
│   │   └── ProjectCard.js
│   └── ui/
│       └── Button.js (new reusable button component)
├── sections/
│   ├── Home.js
│   ├── About.js
│   └── Contact.js
├── data/
│   └── projects.js (move project array from Projects.js)
├── assets/
│   └── (existing images remain)
├── styles/
│   └── globals.css (move Tailwind + custom styles from index.css)
├── App.js
├── index.js
└── index.css (can be simplified to just import globals.css)
```

### 2. Enhance Home Page Animations

#### A. Entrance Animations
- Add staggered fade-in/slide-up for hero text elements
- Animate buttons with scale and opacity
- Use CSS transitions and keyframes

#### B. Circle Animation Improvements
- Make the circle background have a slower, smoother rotation
- Add multiple rings with different speeds for depth
- Implement parallax effect on scroll

#### C. Hover Effects
- Add magnetic button effect (button follows cursor slightly)
- Smooth scale and shadow transitions

#### D. Scroll Triggers
- Use IntersectionObserver or Framer Motion for scroll-based reveals
- Animate elements as they enter viewport

#### E. Background Effects
- Add subtle particle animation or floating shapes
- Gradient mesh animation

### 3. Create Reusable Components
- Extract common button styles into a Button component
- Create an AnimatedText component for headings
- Create an AnimatedSection wrapper for scroll reveals

### 4. Update App.js and Imports
- Update all imports to reflect new folder structure
- Ensure theme context works with moved components

### 5. Keep Styles Consistent
- Move custom CSS to appropriate files
- Use Tailwind for most styling
- Maintain dark mode support

## Technical Approach

**Animations without heavy libraries:**
- Use CSS transitions and keyframes for lightweight effects
- Intersection Observer API for scroll-triggered animations
- RequestAnimationFrame for interactive effects
- Pure CSS parallax for simple depth

**Alternative (if desired):**
- Could add Framer Motion for more sophisticated animations, but would need to install dependency

## Files to Modify

**New files to create:**
- `src/components/common/Button.js`
- `src/components/home/Scroll.js` (already exists, just move)
- `src/components/projects/ProjectCard.js` (already exists, just move)
- `src/components/common/Navbar.js` (move)
- `src/components/common/Theme.js` (move)
- `src/components/common/Circle.js` (move)
- `src/sections/Home.js` (move + enhance animations)
- `src/sections/About.js` (move)
- `src/sections/Contact.js` (move)
- `src/components/projects/Projects.js` (move + extract data)
- `src/data/projects.js` (new)
- `src/styles/globals.css`

**Modified files:**
- `src/App.js` (update imports)
- `src/index.js` (may need import path updates)
- `src/index.css` (simplify)
- `package.json` (only if adding Framer Motion)

## Verification Steps

1. Run `npm start` to ensure the app builds without errors
2. Test all pages load correctly
3. Test dark mode toggle works
4. Scroll through Home page and verify animations trigger smoothly
5. Check that buttons and interactive elements have hover effects
6. Test responsive design on different screen sizes
7. Verify navigation links work

## Questions for You

1. Do you want to add **Framer Motion** (install as dependency) for more advanced animations, or keep it lightweight with CSS/JS only?
2. Should I keep the existing Circle component animation or redesign it completely?
3. Any specific color schemes or animation styles you prefer (minimal, playful, dramatic)?
4. Do you want me to migrate the project data to a separate `data/projects.js` file?

---

This plan will give you a modern, animated portfolio with clean organization. Ready to proceed?
