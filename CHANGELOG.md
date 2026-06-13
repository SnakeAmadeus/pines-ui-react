# Changelog

All notable changes to **pines-ui-react** are documented here. The format is
based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this
project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html)
(pre-1.0, so minor versions may include breaking changes).

## [0.2.0] — 2026-06-13

A large polish pass bringing every component in line with the official Pines UI
behavior, plus first-class editor support. Highlights:

### Added

- **TextAnimation** component — animates a heading character-by-character with
  `scale` / `rise` / `fade` variants, an imperative `animateText()` replay via
  ref, and the official `startingAnimation` / `endingAnimation` overrides. Falls
  back to CSS keyframes when the GSAP CDN isn't available, so it animates even
  offline.
- **IDE hover documentation** — every exported component now carries a JSDoc
  summary, and the 41 primary components include a usage `@example`. These ship
  in `dist/index.d.ts`, so editors show a description + example on hover and
  per-prop docs on autocomplete.
- **Select** `searchable` (with `searchPlaceholder` / `emptyMessage`), replacing
  the removed Combobox.
- **Table** `zebra` and `header` variants (alongside `normal`).
- **Tabs** `snake` variant.
- **Rating** `gold` and `heart` variants, plus a customizable `label`.
- **ContextMenu / DropdownMenu / Menubar** — `compact` variant, per-item
  `hoverBgColor` / `hoverTextColor`, radio groups, and safe-triangle submenu
  aiming with viewport-aware positioning.
- **Toast** — per-toast `position`; each position renders its own stack, so
  toasts can be summoned at different corners simultaneously.
- **Tooltip** `bgColor` / `textColor`.
- **Textarea** `resizable`, `minHeight`, and `maxHeight` (auto-resize now scrolls
  once it reaches `maxHeight`).
- **Switch** `onColor`; **SlideOver** `position` + `duration`; **Progress**
  `size` + `color`; **RangeSlider** sizes, track/thumb colors, and value
  position.
- **Pagination** hover colors, `hoverUnderline` toggle, and industry-standard
  ellipsis windowing.
- **Popover** official open/arrow/position props, the round `PopoverButton`
  (icon + text), auto-focus of the first field, and a center-origin animation.
- **Banner** programmatic visibility (`bannerVisible` / `bannerVisibleAfter`);
  **Breadcrumbs** selectable separators, border, and icon items;
  **CopyToClipboard** success colors and icon-only `showText`.
- **MarqueeTrack** `slideDirection`; **FullScreenModal** side-image panel and
  `slide` variant.
- **Demo** — a Preview/Code toggle on every component section.

### Changed

- **Button** — replaced the `variant` prop with `bgColor` / `textColor`, and
  added single-icon support. **(breaking)**
- **Tooltip** — `top` / `bottom` now anchor to the trigger's full box (via
  `inline-flex`) rather than its text line-box, so the bubble sits at the
  container edge.
- **Switch** — the label color is now static instead of tracking the on/off
  state.
- Tightened `peerDependencies` to React 19 (`^19.0.0`); the components rely on
  React 19's ref-as-prop. **(breaking)**
- `ToastProvider`'s `position` is now the *default* for toasts rather than a
  fixed stack location.

### Fixed

- TextAnimation's `animateText()` was a no-op whenever GSAP hadn't loaded.
- Rating reset button stayed centered under the stars for side/bottom labels;
  heart fill is pink and its reset ✕ is centered.
- Pagination idle underline no longer shows a 1px center speck.
- NavigationMenu no longer dismisses when moving the pointer from a trigger onto
  its (portaled) dropdown panel.
- Table/Breadcrumbs/NavigationMenu backgrounds no longer clip through the dotted
  page background; all Table variants keep a bordered, rounded frame.
- Popover now animates from the panel center, matching the original.
- Body-scroll lock compensates for the scrollbar width to avoid layout shift.
- Hardened `Quote`'s author detection with a stable marker, silencing a dev-only
  invalid `<footer>`-in-`<p>` warning under Fast Refresh.

### Removed

- **Combobox** — use `Select` with the `searchable` prop instead.

### Packaging

- `COMPONENTS.md` now ships in the published tarball (the README links to it).
- Added a `prepublishOnly` build step.

## [0.1.0] — 2026-06-11

- Initial release: a React 19 port of [Pines UI](https://devdojo.com/pines) as
  pure `.tsx` + `.scss` components — no Alpine, no Tailwind, no runtime
  dependencies beyond React.
