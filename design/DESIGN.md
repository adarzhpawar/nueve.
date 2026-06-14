---
name: Academic Architecturalism
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1b1b1b'
  on-surface-variant: '#4c4546'
  inverse-surface: '#303030'
  inverse-on-surface: '#f1f1f1'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#605e58'
  on-secondary: '#ffffff'
  secondary-container: '#e3dfd7'
  on-secondary-container: '#65625c'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1b1b'
  on-tertiary-container: '#848484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e6e2da'
  secondary-fixed-dim: '#cac6be'
  on-secondary-fixed: '#1d1c17'
  on-secondary-fixed-variant: '#484741'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1b1b1b'
  on-tertiary-fixed-variant: '#474747'
  background: '#f9f9f9'
  on-background: '#1b1b1b'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 80px
    fontWeight: '800'
    lineHeight: '1.0'
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.03em
  accent-serif:
    fontFamily: EB Garamond
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
    letterSpacing: 0.05em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.1em
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style

This design system is built for a prestigious academic environment that values intellectual rigor and aesthetic clarity. Drawing inspiration from premium architecture studios and high-end editorial journals, the visual language prioritizes "negative space" as a functional element rather than a void. 

The personality is authoritative, sophisticated, and intentionally quiet. It rejects the frantic density of traditional educational portals in favor of a calm, curated experience. The UI should feel like a physical gallery—structured by a strict grid but punctuated by asymmetrical elements that guide the eye through hierarchy rather than clutter.

## Colors

The palette is rooted in organic, architectural tones. The primary background is a warm, stone-like beige that reduces eye strain and conveys a sense of permanence. 

- **Primary Action:** Solid Black (#000000) is reserved for the most critical interactive elements and primary headlines to ensure maximum contrast.
- **Surface Layering:** A lighter "Paper" beige (#FAF8F4) is used for containers and panels to create subtle depth without relying on shadows.
- **Structural Borders:** A delicate "Concrete" grey (#D8D4CC) is used for 1px hairlines that define the layout grid.
- **Typography:** Deep charcoal (#1A1A1A) provides high legibility for long-form reading while appearing softer than pure black.

## Typography

The typographic strategy relies on a "High-Low" contrast model. Large, aggressive sans-serif headlines are paired with delicate, intellectual serif accents.

- **Headlines:** Use **Inter ExtraBold** for primary headers. Keep letter-spacing tight and line-height minimal to create a dense, "blocky" architectural feel.
- **Editorial Accents:** Use **EB Garamond Italic** for sub-headings or "pull quotes" within the UI. This breaks the rigidity of the grid with a human, calligraphic touch.
- **Utility & Body:** Use **Inter Regular** for all functional text. Ensure generous line-height (1.6) for body copy to maintain the editorial feel.
- **Navigation:** Labels should be small, uppercase, and tracked out to provide a sense of technical precision.

## Layout & Spacing

This design system utilizes a **12-column fixed grid** for desktop, but encourages asymmetrical compositions where content often occupies only the center 6 columns or is offset to one side, leaving large "breathing rooms" on the flanks.

- **Whitespace:** Use vertical gaps of 120px between major sections to emphasize the luxury of space.
- **Asymmetry:** On dashboard views, place primary information in a wider column (8 cols) and secondary metadata or navigation in a narrow, offset column (3 cols), separated by a single gutter.
- **Margins:** Desktop margins are intentionally wide (64px) to frame the content like a page in a high-end monograph.
- **Mobile:** Collapse into a single column but maintain a minimum of 20px side margins to preserve the "framed" aesthetic.

## Elevation & Depth

Depth is communicated through **tonal layering** and **hairline borders** rather than shadows. 

- **Level 0 (Base):** The main background (#F3F0E9).
- **Level 1 (Panels):** Raised surfaces use #FAF8F4 with a 1px solid border of #D8D4CC. No drop shadows are permitted.
- **Interactions:** Hover states should be indicated by color fills (e.g., a card background changing from #FAF8F4 to pure white) or simple opacity shifts.
- **Overlays:** Modals or menus should use sharp-edged containers with a 2px solid black border to differentiate them from the background, potentially using a soft backdrop blur to maintain focus.

## Shapes

The shape language is strictly **Sharp (0px)**. 

Every element—from buttons and input fields to large image containers—must feature 90-degree corners. This reinforces the architectural and institutional nature of the portal. Curved elements are only permitted if they are part of a circular avatar or a specific icon set; all structural UI components remain rectilinear.

## Components

### Buttons
- **Primary:** Solid black background, white Inter Bold text, sharp corners. No padding on the sides—use a fixed width or generous horizontal padding (32px).
- **Secondary:** 1px black outline, no background, black text.
- **Ghost:** Black text with a "01", "02" numeric prefix in EB Garamond Italic to denote sequence.

### Input Fields
- **Styling:** Underline-only style (1px border-bottom) using #D8D4CC. On focus, the border turns black and the label (positioned above the line) should be in `label-caps` style.

### Cards
- **Structure:** No shadow. 1px border of #D8D4CC. Use the #FAF8F4 background for the card body. 
- **Imagery:** Photos should be strictly rectangular. If used for course listings, text should be placed below the image with significant padding (24px+).

### Chips & Tags
- **Styling:** Small, rectangular boxes with 1px borders. Text should be in `label-caps`. Avoid background fills unless indicating an active filter state.

### Lists
- Separate list items with a 1px horizontal line (#D8D4CC). Use EB Garamond numbers for ordered lists to add an elegant, scholarly detail.