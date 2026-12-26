# Practical 7: Transitions, Animations & Media Queries

## Aim
To enhance a responsive Flexbox landing page with smooth hover/focus transitions, keyframe entrance and pulsing animations, a reusable CSS-only spinner, mobile-first media queries, dark mode, print styles, reduced-motion accessibility, and scroll-reveal effects.

## Required Notes & Observations
- **Why animate `transform` and `opacity` instead of `top`, `left`, or `margin`?**
  Changing `top`, `left`, or `margin` triggers browser **layout (reflow)** and **paint** on every frame, causing jank and high CPU usage. `transform` and `opacity` are handled directly on the GPU **compositor** layer without recalculating layout, resulting in smooth 60fps animations.
- **Breakpoint Evidence:**
  - **360px (Phone):** Navbar links wrap onto their own centered row below the logo and Sign up button; feature cards stack in 1 column.
  - **768px (Tablet):** Navbar links move back into a single horizontal row with the logo; the hero heading enlarges to `2.8rem`, and cards wrap into 2 columns.
  - **1280px (Desktop):** The card section is capped at `max-width: 1100px` and centered cleanly with 3 equal-height cards per row.

## Viva Questions & Answers

### 1. What is the difference between a transition and an animation?
**Answer:** A **transition** smoothly interpolates CSS properties from a start state to an end state only when triggered by a state change (such as `:hover`, `:focus`, or toggling a class). A CSS **animation** (`@keyframes`) can run automatically on page load, define multiple intermediate steps (`0%`, `50%`, `100%`), delay, alternate, and loop infinitely without needing a user trigger.

### 2. Why do developers write mobile-first CSS?
**Answer:** Mobile-first CSS writes simple, single-column base styles for small screens first and adds `min-width` media queries only as screen space grows. This avoids overriding complex desktop rules on phones, produces smaller and cleaner stylesheets, and ensures mobile devices download and apply only the essential base styles.

### 3. Why should a site respect `prefers-reduced-motion`?
**Answer:** Continuous motion, sliding entrances, and pulsing effects can trigger vestibular disorders, dizziness, migraines, or nausea in sensitive users. Respecting `@media (prefers-reduced-motion: reduce)` honors the user's operating system accessibility setting by turning off non-essential animations and transitions.
