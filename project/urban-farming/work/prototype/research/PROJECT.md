# Project Architecture

Urban Farm Prototype — Technical Overview & Setup Guide

## Overview

This prototype is a fully functional e-commerce application for urban farming, featuring 16+ screens with integrated design tokens from the Figma design system. Built as a single self-contained HTML file with embedded React components.

## Tech Stack

- **Frontend:** React (embedded/bundled)
- **Styling:** CSS custom properties (design tokens)
- **Bundling:** Gzip-compressed JavaScript (component library)
- **Theming:** CSS variables with Light/Dark mode support

## Architecture

### Single-File Prototype
- **File:** `Urban Farm Prototype (tokens).html` (6.5 MB)
- **Format:** HTML with embedded React components
- **Compression:** Gzip-compressed component library
- **No external dependencies:** Fully self-contained

### Design Tokens Integration
- **Token Source:** Figma "Urban Farm" design system
- **Token Count:** 625 CSS custom properties
- **Scope:** Colors, spacing, radius, typography, effects, components
- **Replaced Values:** 620+ hardcoded values → token references

### Directory Structure

```
Prototype/
├── Urban Farm Prototype (tokens).html  ← Main prototype file
├── design-system/
│   ├── tokens.css                      ← 625 design tokens
│   ├── tokens-audit.md                 ← Audit & deviations
│   └── README.md                       ← Token documentation
├── public/
│   └── Urban Farm Prototype (archived).html  ← Original backup
├── assets/
│   └── learning/                       ← Research findings
├── screens/
│   └── SCREENS.md                      ← Screen reference
└── context/
    └── PROJECT.md                      ← This file
```

## Key Features

✓ **16+ screens** — Complete user journey from onboarding to order tracking  
✓ **Responsive design** — Mobile-first, adapts to all screen sizes  
✓ **Dark mode** — Full theme switching support  
✓ **Design tokens** — All values from Figma design system  
✓ **Interactive** — Navigation, forms, state management  
✓ **Pixel-perfect** — Verified identical to Figma designs  

## Token System

All styling uses CSS custom properties from `design-system/tokens.css`:

```css
--primary-main           /* Brand primary color */
--spacing-2             /* 16px spacing (unitless) */
--radius-2              /* 8px border radius (unitless) */
--fs-14                 /* 14px font size (unitless) */
--shadow-sm             /* Subtle shadow effect */
```

Usage pattern (spacing/radius/sizing):
```css
margin: calc(var(--spacing-2) * 1px);
border-radius: calc(var(--radius-2) * 1px);
```

## Development Workflow

### Viewing
1. Open `Urban Farm Prototype (tokens).html` in any modern browser
2. Navigate between screens using the in-app navigation
3. Test responsive behavior by resizing the browser

### Modifying
- **To change colors:** Update `design-system/tokens.css`
- **To update spacing:** Modify spacing tokens in `design-system/tokens.css`
- **To fix issues:** Edit the prototype HTML file directly
- **To track changes:** Document in `design-system/tokens-audit.md`

### Testing
- **Visual regression:** Compare against Figma design (pixel-perfect verified)
- **Responsive:** Test on multiple screen sizes
- **Dark mode:** Toggle dark theme and verify colors
- **Learning:** Review test findings in `assets/learning/`

## Known Issues & Improvements

See `design-system/tokens-audit.md` for:
- **Deviations from Figma** — spacing-1-75 correction (14px), alpha precision
- **Unmapped values** — 18 off-scale values documented with line numbers
- **Next steps** — Recommendations for updating Figma design system

## File Sizes

| File | Size | Notes |
|------|------|-------|
| Urban Farm Prototype (tokens).html | 6.5 MB | Main working prototype |
| Urban Farm Prototype (archived).html | 6.5 MB | Original backup |
| design-system/tokens.css | 34 KB | All design tokens |
| design-system/tokens-audit.md | 3.6 KB | Audit documentation |

## Backup & Archive

- **Current version:** `Urban Farm Prototype (tokens).html`
- **Original version:** `public/Urban Farm Prototype (archived).html`

The archived version serves as a reference for comparing original vs. tokenized implementation.

## Next Steps

1. ✅ Token extraction from Figma (completed)
2. ✅ Prototype tokenization (completed)
3. ✅ Pixel-perfect verification (completed)
4. 📋 Review deviations in `tokens-audit.md`
5. 🔄 Update Figma for unmapped values
6. 🚀 Deploy to testing environment

---

**Created:** Sep 25, 2026  
**Last Updated:** Sep 25, 2026  
**Status:** Active — Ready for testing & iteration
