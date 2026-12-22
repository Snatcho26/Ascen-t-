# ASCEN-T — Next-Generation Redesign QA Report

**Date:** 22 December 2026  
**Project Directory:** `C:\Users\Neville Dsouza\.gemini\antigravity\scratch\ascen-t-concepts`  
**Previous Versions:** Safely preserved inside `_archive-v1/` and untouched at `C:\Users\Neville Dsouza\Documents\Ascen-T`.

---

## 1. Automated 5-Viewport Playwright Matrix

Executed via Playwright Chromium (`qa_v2.py`) across all **5 required viewports** (`1440px`, `1024px`, `768px`, `390px`, `375px`):

| Experience | 1440×900 | 1024×768 | 768×1024 | 390×844 | 375×812 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Overview Hub (`/`)** | PASS (0px) | PASS (0px) | PASS (0px) | PASS (0px) | PASS (0px) |
| **Concept A (`/concept-a/`)** | PASS (0px) | PASS (0px) | PASS (0px) | PASS (0px) | PASS (0px) |
| **Concept B (`/concept-b/`)** | PASS (0px) | PASS (0px) | PASS (0px) | PASS (0px) | PASS (0px) |

- **Horizontal overflow:** `0px` across all 15 checks.
- **Eager images loaded:** `0` broken across all 15 checks.
- **3D Canvas initialization (`canvas.width > 0 && canvas.height > 0`):** `True` across all 15 checks.
- **JavaScript runtime errors (`pageerror`):** `0` across all 15 checks.

## 2. Interactive & Accessibility Verification (Playwright)

- **Concept A Constellation node/pill click (`03`):** Updated dossier to `'Enterprise AI & Intelligent Automation'` — **PASS**
- **Concept A Industry index click (`capital`):** Updated stage to `'Capital Markets'` — **PASS**
- **Concept B 3D Phase morph (`transform`):** Updated readout & target elevations to `'Transform'` — **PASS**
- **Concept B Horizontal Expanding Accordion (`transformation`):** `active=True` — **PASS**
- **Concept B Industry Curtain Gallery (`telecom`):** Updated stage to `'Telecommunications'` — **PASS**
- **Concept B Full-screen `INDEX` overlay (`#indexTrigger`):** `open=True` — **PASS**
- **Reduced-motion emulation (`reduced_motion="reduce"`):** All `.reveal` elements immediately visible (`all_visible=True`) — **PASS**

## 3. Visual Polish Pass (Caught from Screenshot Review)

1. **Concept A Hero HUD overlap at `1440×900`:** Added `padding-right: 260px` on desktop `.hero-hud-inner` (and bottom clearance on mobile) so helper text clears the floating corner switcher.
2. **Concept A Mobile 3D Lattice contrast (`390px`):** Lowered `#intelScene` opacity to `0.26` under `900px` so the serif hero headline stays crisp and legible above the subtle spatial depth.
3. **Concept B 3D Monolith framing (`1440×900`):** Raised vertical anchor to `0.43 * height` and bumped desktop scale to `1.24` so the sculpted limestone/Ink Teal monoliths command the right gallery column.

## 4. Updated Screenshots (`qa-screenshots/`)

- `v2-overview-1440.png` — Presentation Hub
- `v2-concept-a-hero-1440.png` — Concept A 3D Glass Lattice Hero
- `v2-concept-a-constellation-1440.png` — Concept A Interactive Capability Constellation & Ink Teal Dossier
- `v2-concept-a-mobile-390.png` — Concept A Mobile Hero
- `v2-concept-b-hero-1440.png` — Concept B 3D Sculptural Monolith Hero
- `v2-concept-b-accordion-1440.png` — Concept B Horizontal Expanding Capability Accordion
- `v2-concept-b-curtain-1440.png` — Concept B Dark Ink Teal Industry Curtain Gallery
- `v2-concept-b-mobile-390.png` — Concept B Mobile Hero

## 5. Honest Pre-Launch Placeholders Preserved

- Founder portrait monogram (`SM`) on `about.html` pending Savio Monteiro's approved photograph.
- Draft Privacy Policy (`privacy.html`) pending registered legal entity name and final legal wording.
- Contact forms honestly report preview validation state until live delivery to `savio@ascen-t.com` is wired post-approval.
- Original `C:\Users\Neville Dsouza\Documents\Ascen-T` untouched; no automatic push or deployment performed.
