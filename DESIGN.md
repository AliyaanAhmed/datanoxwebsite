# Datanox Website Design Handoff

This document describes the current website design and interaction conventions for developers making future changes. Treat the existing shared components and CSS tokens as the source of truth. Extend them before introducing page-specific styles. Preserve existing page content and behavior unless a change is explicitly requested.

## Source of truth

- Global colors, typography, spacing, radii, shadows, motion and focus styles: `app/globals.css`.
- Font loading and global page shell: `app/layout.tsx`.
- Header, navigation and mobile menu: `components/chrome/header.tsx`.
- Shared layout primitives, bands, containers, buttons and cards: `components/ui/primitives.tsx`.
- Reveal-on-scroll behavior: `components/ui/reveal.tsx`.
- Shared form fields, custom select and submit button: `components/page/form-fields.tsx`.
- Contact form: `components/page/contact-form.tsx`.
- Paper request and paper library dialogs: `components/page/paper-gate.tsx`, `components/page/paper-library.tsx`.
- Shared page blocks and section patterns: `components/page/blocks.tsx`, `components/page/segments.tsx`, and `components/page/capabilities.tsx`.
- Navigation and route inventory: `lib/routes.ts`.
- Brand logo asset: `/logos/datanox-navbar.svg`.

If this document and the implementation differ, first check whether a newer approved design decision exists. Update this document when a shared convention intentionally changes.

## Brand and visual direction

Datanox uses a warm, light editorial style: near-white canvas, dark ink typography, restrained orange accents, fine warm borders, rounded surfaces and soft warm shadows. Pages should feel clear, credible and calm. Orange marks emphasis and action; it should not become a large decorative background on every section.

### Color tokens

Use the existing CSS theme tokens instead of copying raw colors into new components.

| Purpose | Token / value |
| --- | --- |
| Main canvas | `canvas` — `#fffdfb` |
| White surface | `surface` — `#ffffff` |
| Warm section surfaces | `warm-1` — `#fdf8f3`; `warm-2` — `#fbf1e7` |
| Peach surfaces | `peach` — `#fff2e4`; `peach-deep` — `#ffe2c8` |
| Main text | `ink` — `#1c1a17` |
| Secondary heading/text | `ink-2` — `#3d3830` |
| Body copy | `body` — `#57514a` |
| Muted copy | `muted` — `#8b8378` |
| Fine borders | `rule` — `#efe6da`; stronger control borders `rule-strong` — `#e3d5c4` |
| Orange accent | `o-500` — `#f0991e`; `flame` — `#f56b1f`; deeper action accent `o-700` — `#e2560f` |

The full orange ramp and additional surface tokens are defined in `app/globals.css`. Use semantic tokens where available. Do not use orange for long passages of text or low-contrast decoration.

### Typography

- The site uses **Inter Tight**, loaded through `next/font` in `app/layout.tsx` and exposed as `--font-inter-tight`.
- Display, sans and mono theme aliases currently resolve to Inter Tight/system sans. Use the existing font classes/tokens; do not add another font for an isolated page.
- Headings use a strong weight (currently 650), compact line height and balanced wrapping. Body copy uses the same family with relaxed line height.
- Current desktop type scale in `app/globals.css`:

| Token | Size / line height | Typical use |
| --- | --- | --- |
| `d1` | 4.75rem / 1.08 | Home hero display |
| `page-title` | 3.75rem / 1.08 | Main page headline |
| `d2` | 3.125rem / 1.1 | Major section heading |
| `d3` | 2.125rem / 1.16 | Section or feature heading |
| `d4` | 1.4375rem / 1.24 | Card/feature heading |
| `lead` | 1.3125rem / 1.6 | Hero or section introduction |
| `body` | 1.0625rem / 1.7 | Standard paragraph |
| `small` | 0.9375rem / 1.62 | Supporting text |
| `eyebrow` | 0.75rem / 1 | Short category label |

Responsive overrides reduce display and body sizes at 1023px and 639px. Keep using these tokens so the type scales consistently. Eyebrows are short, letter-spaced labels; use **Title Case** or sentence case, not all-caps labels/tags.

## Layout and alignment

- Use `Container` for standard page content (`max-width: 76rem`) and `WideContainer` for wide layouts (`max-width: 88rem`). Shared horizontal padding is 1.25rem, 2rem from small screens, and 3rem at large screens.
- Align section headings, body copy, cards, form panels and CTAs to the same container edges. Within multi-column sections, align column starts and keep a consistent gap.
- Use the shared `Band` component to alternate `canvas`, `warm`, `warmer`, `peach` and dark (`ink`) section surfaces. Do not create an arbitrary background color for each section.
- Standard section spacing comes from the `band` spacing token (`clamp(4.5rem, 3rem + 6vw, 8.5rem)`). Use the shared section primitives rather than hand-tuning every page.
- Use the existing radius scale: `sm` 0.625rem, `md` 1rem, `lg` 1.5rem, `xl` 2rem, and `pill` 999px.
- Border and shadow should separate surfaces gently. Shared warm soft/lift/glow shadows are defined in the theme; avoid stacking multiple strong shadows.
- Keep long text measure comfortable and preserve clear vertical rhythm between eyebrow, heading, lead, body and action.

## Page and section structure

Pages are assembled from shared blocks and content-specific section patterns. Preserve this composition and choose the section pattern that matches the content; do not make every page a repeated card grid.

### Main page families

- **Home:** hero; engagement/how-we-work models; products; industries; case studies/proof; closing CTA. The section surfaces currently alternate through canvas, warm, canvas, warmer, canvas and peach.
- **Product and service pages:** breadcrumb; page hero with category eyebrow, headline and lead; product/service explanation; capability or feature sections; use cases/proof; FAQs or related pages where relevant; closing CTA.
- **Industry pages:** breadcrumb and industry hero; challenge/context; relevant capabilities or workflow; proof and use cases; related pages/CTA. Some pages use a feature list/timeline paired with narrative copy.
- **People/staff pages:** hero and engagement information, supporting proof/content, and CTA. Preserve the existing content-led layout.
- **Company, partners and clients:** introductory hero, relevant trust/story content, and related CTA/links.
- **Contact:** two-column introduction and enquiry form on wide screens; stack into one column on narrow screens. Keep the form immediately understandable and aligned with its intro.
- **Resources, case studies and blog:** use the established reading/content layout, breadcrumbs and related-content patterns. Do not substitute generic marketing cards for article structure.
- **Legal and utility pages:** prioritize readable text measure, clear headings, and direct navigation back into the site.

### Section patterns

- Use `SectionHead` for a shared section eyebrow, heading and optional lead.
- `Segments` supports content-driven feature grids and timeline/list variants. The timeline rail must align with its markers; do not position the rail independently from the marker coordinate system.
- `Capabilities` supports grid, list, feature and ledger-style presentations. Pick one based on the relationships in the content.
- Shared blocks include `PageHero`, `Breadcrumbs`, `InsightPanel`, `UseCases`, `FaqSection`, `RelatedPages`, `ProofStrip` and `ClosingCta`.
- Keep decorative illustrations, diagrams and imagery subordinate to the message and aligned to the section grid. Use the existing brand assets and image conventions.

## Header and navigation

- The global header is sticky and sits above page content (current z-index 50). Desktop navigation groups are Products, Platform Services, People, Industries and Company, followed by Talk to sales and Book a demo actions.
- The header is a compact rounded navigation surface and gains its floating position/border/shadow treatment after scrolling. Maintain the current behavior and responsive dimensions in `components/chrome/header.tsx`.
- The brand mark is `/logos/datanox-navbar.svg`; use it rather than recreating or typing the logo.
- Desktop menus must work with pointer and keyboard, close on Escape/outside interaction, and close after navigation. The mobile menu must remain usable at small widths and manage page scrolling while open.
- Overlays and dialogs must layer above the sticky header so their top content and close control are never covered by the navbar.

## Motion and interaction

Motion should explain state or gently guide attention; it must not make the site feel busy or delay use.

- Shared reveal-on-scroll uses a small opacity/vertical offset and a short easing-based entrance. Reveal elements should not move the page layout or cause a noticeable pause before content is usable.
- Existing global motion tokens use an expo/quart easing. Respect the reduced-motion preference; reduced-motion styles disable reveal/transition movement.
- Some existing hero/illustration elements have dedicated, subtle motion. Keep those scoped to the relevant artwork and avoid adding new looping motion without a clear purpose.
- Interactive cards can use a restrained lift/tilt treatment via `data-interactive-card` and `data-rich-card`. The current global treatment is limited to a maximum 2-degree tilt and 2px lift with a short transition. This treatment is for non-form informational cards only.
- Blog reading content and blog post cards stay still on hover. Mark blog content roots/cards with `data-no-interactive-card` so the automatic card enhancer skips them.
- Buttons and links need clear hover, focus and pressed feedback, but keep the feedback quick and modest. Every enabled clickable button uses a pointer cursor.

### Strict no-hover-motion rule for forms

**Any section, card, panel or wrapper containing user input must remain still on hover and focus.** This includes contact forms, paper request forms, search/filter inputs and any future form.

- Do not apply `data-interactive-card`, `data-rich-card`, tilt, lift, translate, scale, hover sheen, hover glow or reveal-on-hover effects to a form or its containing panel.
- Do not animate the form panel when the pointer enters it or when focus moves between its controls.
- Keep input focus feedback visible and static: border/color change and focus ring are allowed; movement or scaling is not.
- A submit button must show `cursor-pointer` while enabled. When submission is pending and the button is disabled, use a waiting cursor and a clear pending state. Submission progress may use a small spinner; do not animate the surrounding form.
- Avoid placing a form inside the generic `Card` primitive while it automatically attaches interactive-card attributes. Use a neutral surface or update the primitive API so form containers are explicitly non-interactive.
- Do not put a hover animation on success/error states or the area where the form changes after submit.

## Forms and custom controls

- Use shared `Field`, `TextArea`, `Select` and `SubmitButton` from `components/page/form-fields.tsx`.
- Labels sit above controls, are clearly associated with their field, and use Title Case/sentence case. Required indicators are small orange/red marks; optional labels use muted text.
- Controls are white with a fine warm border, rounded corners, comfortable padding and a visible orange focus ring. Placeholder text is muted and must remain readable.
- Use the shared custom select/combobox, not the browser's default-looking select. Preserve keyboard support (arrows, Home/End, Enter/Space and Escape), accessible roles/expanded state, outside-click dismissal and correct up/down placement. The menu must not be clipped by a parent or viewport; allow its options to scroll if the list is long.
- Keep field columns, labels, controls and gaps aligned. On smaller screens, stack columns in a logical reading order and make controls full width.
- Submit buttons use the shared orange action treatment. Keep their text in Title Case or sentence case, use a pointer cursor when enabled, and clearly disable while submitting to prevent duplicate submissions.
- Provide inline validation/error feedback and a clear success state without shifting unrelated page elements more than necessary. Retain the privacy note/context around data collection.
- Form data submission behavior is implemented in the relevant form/API components. Do not place secrets in client-side code or change the established storage/email behavior while making visual adjustments.

## Modals and overlays

Modals must be fully usable at all viewport sizes, including when their contents exceed the available height.

- Render dialogs above the sticky navbar (use the existing portal/fixed overlay pattern and a higher stacking level than the header). The modal top and close button must never sit underneath the navbar or be cut off by the viewport.
- Keep the backdrop and dialog separation consistent with the current warm/light visual system. Lock background page scrolling while the modal is open and restore it when closed.
- **The modal may scroll internally when needed, but its scrollbar must not be visible.** Use the existing `modal-scrollbar-hidden` behavior. Scrolling must still work with mouse wheel, touch, keyboard and assistive technology; never hide overflow in a way that clips inaccessible content.
- Put the close/cancel control at the modal's upper-right, visible while reading or scrolling. Give it a clear hit area and accessible name. Do not let headings or form fields overlap it.
- Support Escape to close where appropriate, focus management, an accessible dialog name, `role="dialog"`, `aria-modal="true"`, and a usable focus outline. Preserve outside-click behavior only where it is already intended.
- On short screens, constrain the dialog to the viewport and scroll the dialog content internally. The close control should remain reachable. Avoid making the page behind the dialog scroll.
- Custom dropdown menus inside dialogs must escape clipping and layer above nearby fields while staying within the visible viewport.

## Buttons, links and states

- Use shared `Action` variants for primary and secondary calls to action. Primary actions use the orange gradient/pill treatment; ghost/on-dark variants follow their existing contrast rules.
- Keep action wording concise and use consistent case. All clickable actions show a pointer cursor; disabled actions must visually and behaviorally indicate their disabled state.
- Preserve a strong visible keyboard focus indicator (currently a 2px orange outline with 3px offset). Do not remove it to match a screenshot.
- Provide hover/focus states that do not rely on color alone when the action or state is important.
- Ensure loading, empty, error, success and disabled states are styled where the component can show them.

## Responsive behavior

- Design mobile-first. At the existing 1023px and 639px breakpoints, typography and layout compress through global tokens.
- Multi-column hero/content/form layouts stack at narrow widths with the content order preserved. Keep adequate side padding and avoid horizontal overflow.
- Cards and feature lists become one column when columns would become cramped. Buttons and fields remain easy to tap.
- Header navigation switches to its mobile menu at the existing breakpoint. Dropdowns and dialogs must fit inside the visual viewport, including mobile browser chrome.
- Check that long headings, form labels, dropdown options and modal actions wrap without overlap or clipping.

## Accessibility and content rules

- Keep semantic landmarks/headings in order, descriptive link and button names, field labels, error associations and image alternative text.
- All interactive controls must work by keyboard and show focus. Custom dropdowns must expose their state and options to assistive technology.
- Respect `prefers-reduced-motion`; never make meaning depend on animation.
- Maintain readable contrast across canvas, warm, peach and ink sections. Orange on white is for short accents/large controls only when contrast is sufficient; use the established dark text for body copy.
- Use Title Case or sentence case for labels, tags and section markers. Avoid all-caps labels/tags.
- Keep the existing copy and terminology unless copy change is requested. Do not invent customer claims, testimonials, statistics, bios or product capabilities.

## Adding or changing a page

1. Find the route in `lib/routes.ts` and review nearby pages in the same family.
2. Reuse the shared header, `Band`, `Container`/`WideContainer`, section blocks, typography and form primitives.
3. Choose section layouts that fit the content; preserve the page's existing content and order unless asked to change it.
4. Keep all content aligned to the shared grid and use theme tokens instead of new one-off values.
5. If a page has a form, apply the strict no-hover-motion rule to every ancestor panel and use shared controls.
6. If a page has a modal, keep the overlay above the navbar and hide its scrollbar without disabling internal scrolling.
7. Check desktop, tablet and mobile widths; check keyboard focus, dropdown clipping, modal scrolling and reduced-motion behavior.
8. Update this document when a shared token or convention changes, and update the source component rather than layering a conflicting local override.

## Existing Markdown documentation

There was no previous design-specific Markdown file in the repository when this handoff was written. Existing Markdown files cover project instructions, content, SEO, redirects, verification and operations; they are retained because they serve other purposes. This `DESIGN.md` is the canonical design handoff.
