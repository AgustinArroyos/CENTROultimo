---
name: CFPI N°2 — course carousel and navigation
description: Observed design of the home course carousel and shared navbar only.
colors:
  brandPrimary: "#3C8AEE"
  course-action: "#075985"
  course-action-hover: "#0c4a6e"
  course-arrow: "#082f49"
  navigation: "#020617"
  surface: "#f5f7fa"
  card: "#ffffff"
  poster-surface: "#e8eff6"
  heading: "#0f172a"
  body: "#475569"
  border: "#d8e2ed"
  focus: "#0369a1"
typography:
  body:
    fontFamily: "Open Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  headline:
    fontFamily: "Open Sans, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Open Sans, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
rounded:
  control: "8px"
  card: "16px"
spacing:
  small: "12px"
  mobile-gap: "16px"
  desktop-gap: "24px"
components:
  course-link:
    backgroundColor: "{colors.course-action}"
    textColor: "{colors.card}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
  course-card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.card}"
  navigation:
    backgroundColor: "{colors.navigation}"
    rounded: "{rounded.card}"
---

# Design System: CFPI N°2 — scoped record

## Overview

This records the implemented course carousel (`Cursada`) and shared navbar, not a site-wide redesign or a specification for unrelated sections. The approved direction preserves Open Sans, institutional blue, recognizable navigation, and complete readable course posters. Source authority: `src/components/Cursada.jsx`, `src/components/styles/Cursada.module.css`, `src/components/Navbar.jsx`, `src/index.css`, and `tailwind.config.js`.

**Key Characteristics:**

- Full posters beside readable course descriptions.
- Horizontal browsing with a visible next-card preview.
- Solid dark navigation across routes.

## Colors

The existing brand blue remains configured as `brandPrimary`. The carousel uses deeper blue actions, pale neutral surfaces, dark headings, and muted body text. The navbar uses the solid `navigation` background before and after scrolling; white identity and links remain recognizable over it. Frontmatter records the scoped values, not the whole repository palette.

## Typography

Open Sans with sans-serif fallback is inherited globally. The course heading and card titles use bold fluid sizes; mobile card titles settle at 1.5rem. Course descriptions use the body role above. Navigation and playback labels are compact (0.875rem), with stronger weight for actions.

## Layout

The carousel container caps at 1152px. Section padding is 64px 24px; cards occupy 88% of the track with a 24px gap and mandatory horizontal scroll snapping. Desktop cards split poster and copy into 42% / 58% columns. Posters use `object-fit: contain` in a 420px image height.

At widths up to 767px, padding becomes 40px 16px, the track gap becomes 16px, cards stack vertically, posters use a 300px image height, and indicators wrap beneath the controls. A single course fills the track and omits browsing controls. The navbar has its own 1280px maximum; desktop links appear from 1024px, with an expandable menu below that breakpoint.

## Elevation & Depth

Carousel cards use a fine border and contrasting poster surface without a card shadow. The existing navbar and course dropdown use shadows to separate floating navigation from page content.

## Shapes

Cards and the navbar use softly rounded 16px corners. Course actions and playback controls use 8px corners; previous/next controls are circular, 48px targets. Indicator targets are 44px with a wider blue mark for the active course.

## Components

The carousel advances every six seconds and wraps. Hover temporarily stops advancement; focus, pointer interaction, and manual navigation pause it until resumed. Hidden documents suspend advancement. Reduced-motion preference starts playback paused and uses immediate scrolling. Arrow keys, Home, and End act only when the track itself is focused. Inactive cards are inert and hidden from the accessibility tree; the counter announces changes while paused. Loading, empty, error/retry, and missing-poster states retain readable text.

Course links use the blue action surface, white bold text, and a darker hover surface. Carousel interactive elements have a visible 3px focus outline with 3px offset. The shared fixed navbar keeps its dark surface on every route, tightens vertical padding after 40px scroll, and closes menus on route changes. Existing identity, enrollment emphasis, course dropdown, and external links remain intact. Its entrance/menu animations respect reduced motion.

## Do's and Don'ts

- **Do** preserve complete poster visibility and readable copy in this carousel.
- **Do** retain the next-card preview, visible controls, focus treatment, and reduced-motion behavior.
- **Do** keep the navbar surface solid across routes and scroll positions.
- **Don't** apply these carousel dimensions as global layout rules.
- **Don't** infer a new brand identity or rules for unrelated components from this scoped record.
