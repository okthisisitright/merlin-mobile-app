# Merlin UI audit

20 October 2026. Phase one implements the agreed Home, sculpted navigation, and targeted polish. The ideas below are choices for a subsequent phase, not additional changes already made.

## Direction and completed work

The app serves poultry farmers, farm managers, and veterinary staff. The direction is a practical mobile tool with precise, restrained motion. Google Sans and the existing company logo remain fixed. Design variance is 5, motion intensity 6 for direct manipulation and feedback, and visual density 4. The existing light appearance is retained.

The dock now uses a single SVG perimeter with continuous shoulder and corner tangents. One shared position drives its contour, selection capsule, and visual selection. Direct dragging, projected settling, cancellation, bounded edges, accessible selection, keyboard visibility, and light selection haptics replace the previous independent springs and wraparound.

Home now opens with a compact graphite calculator feature, a catalog action, and visible product imagery. Revised screens opt into neutral surfaces; Calculator retains its original colors. Decorative chips, numbering, location/status eyebrows, and repeated promotional introductions have been removed where agreed. Product information, biographies, bilingual answers, and external handoff services are preserved.

The catalog keeps filters and search during ordinary tab navigation. Explicit Home catalog/category shortcuts clear the old search and open the requested category. This distinction was verified after reproducing an old empty search surviving a “browse all” action.

## Opportunities for phase two

Priority 1 means a strong next candidate; Priority 2 is a useful refinement; Priority 3 is exploratory. Small effort covers one component, medium covers a screen or reusable interaction, and large crosses screens or changes data persistence. These are relative estimates, not schedules.

| Section | Finding | Proposed treatment | Benefit | Priority / effort |
|---|---|---|---|---|
| Navigation | Browser gestures are verified; native touch feel and haptics still need device evidence. | Test slow scrubbing, flicks, interruption, keyboard opening, and high text scaling on physical Android and iOS devices before adjusting the spring. | Calibrates the animation against actual touch latency and frame delivery. | 1 / medium |
| Home | The featured rail scrolls freely between card positions. | Add card-aligned settling with native deceleration and an intentionally visible portion of the next card. Keep manual scrolling and avoid automatic rotation. | Makes product browsing feel deliberate without adding decoration. | 1 / small |
| Home | The calculator shortcut is distinctive but does not indicate an existing session. | Consider a functional “Resume calculation” action when a calculation is in progress, using the existing flow state. Do not add sample values or promotional badges. | Reduces repeated navigation for returning users. | 2 / medium |
| Home | Care categories are currently a small fixed set. | Reconsider their order using actual usage data or farmer feedback; retain recognizable icons and direct entry. | Prioritizes useful tasks rather than adding more tiles. | 2 / small |
| Catalog to detail | The product image loses its spatial relationship when the detail screen opens. | Prototype a shared image transition keyed by product ID, with a matching reverse path and reduced-motion fade. Preserve list offset. | Gives the app a stronger sense of continuity. | 1 / large |
| Catalog | The two-column cards favor spacious presentation over scan speed. | Compare the current proportions with a shorter image stage and slightly denser card. Keep product names and use information readable. | Shows more products per screen without creating a crowded grid. | 2 / medium |
| Catalog | Applying a filter replaces the grid immediately. | Add a short result crossfade or stable-key layout transition. Avoid replaying a long entrance stagger for every filter. | Explains the change while keeping selection responsive. | 2 / medium |
| Catalog | Labels such as Acidifiers and Bone & Shell appear in product data but are not direct filter options. | Review which categories are primary care needs and which are supporting tags; align filter coverage with that decision. | Makes the catalog's classification easier to understand. | 2 / medium |
| Search | Search is a separate full-screen modal while filters use a bottom sheet. | Prototype a compact search surface anchored to the magnifier, with a reliable keyboard handoff and the same dismissal language as filters. | Reduces context changes during quick lookup. | 1 / medium |
| Filters | The sheet has native slide presentation and a handle, but no direct drag-to-dismiss interaction. | Add an interruptible vertical gesture with velocity handoff, safe-area constraints, and a solid backdrop transition. Preserve pending versus applied selection. | Makes the handle's appearance match its behavior. | 1 / medium |
| Product details | Long compositions and several information panels produce a substantial reading distance. | Consider expandable composition or benefits sections while keeping dosage, essential safety information, and pack selection immediately available. | Makes scanning faster without deleting product content. | 1 / medium |
| Product details | Composition has a clear two-column structure, but repeated “USP” and long ingredient names affect rhythm. | Tune column proportions and amount alignment at large text sizes. Retain every unit and standard. | Improves technical readability. | 2 / small |
| Product details | Product art is limited to a compact stage. | Offer a deliberate tap-to-expand image with a source-anchored return, if the source artwork supports useful enlargement. | Helps users recognize packaging without permanent extra screen space. | 2 / medium |
| About | The first portrait is now visible sooner, but three full biographies still make the screen long. | Compare a portrait-led opening and expandable biographies. Preserve names, leadership order, complete statements, and contact access. | Gives the people more visual presence while reducing initial reading load. | 1 / medium |
| About | Portraits currently enter as ordinary page content. | Use a subtle one-time image reveal or an image-to-biography transition. Keep the portraits still while reading. | Adds character with little distraction. | 3 / small |
| Guides | Six long questions can still require scanning several screens. | Add question/answer search if users repeatedly look for particular products or procedures. Keep language selection persistent during a visit. | Shortens lookup time for specific problems. | 1 / medium |
| Guides | Urdu uses platform glyph fallback and has different apparent size and rhythm from Latin text. | Tune Urdu font size, line spacing, and question alignment on real devices with native Urdu readers. Keep Google Sans for Latin UI. | Improves bilingual readability without changing the font identity. | 1 / medium |
| Support | The composer is simpler, but the keyboard and message field need physical-device testing. | Prototype a keyboard-aware, growing composer and deliberate focus transition while keeping the submit action reachable. | Improves long-message entry with fewer scroll adjustments. | 1 / medium |
| Support | Contact channels sit below the main composer. | Compare the current layout with an immediately available compact contact-action row. Use channel names, not decorative status indicators. | Gives repeat users quicker access to their preferred channel. | 2 / medium |
| Launch | A custom 680 ms logo screen follows native splash/font loading. | Measure cold and warm starts, then consider a single brand-to-Home handoff tied to readiness. Retain the logo and avoid progress theatrics. | Removes potentially redundant waiting. | 2 / medium |
| Shared layout | The app supports tablets, but the current composition is designed around phone widths. | Define a tablet content-width limit and a deliberate rail/grid arrangement rather than stretching phone cards across the display. | Keeps hierarchy intentional on wider portrait screens. | 2 / medium |
| Assets and startup | The export contains all product brochures and several icon fonts. | Profile startup and bundle use before considering narrower icon imports or an optional brochure download/cache policy. Keep offline availability an explicit product choice. | Offers a measurable loading improvement if the current bundle is a bottleneck. | 2 / large |

## Suggested next selection

The strongest visual options are the product-image transition, the filter/search interaction, and the portrait-led About screen. For a readability-focused round, choose the Urdu typography work and product-information density instead. Native-device calibration should precede claims about frame rate or Apple-level physical feel.

## Review material

- [Home before](../artifacts/before/home-390.png) and [Home after](../artifacts/after/home-390.png).
- [Actual browser dock-motion recording](../artifacts/dock-motion.gif), sampled from 60 screenshots with their real capture intervals. This is not a native-device frame-rate measurement.
- [Screenshots at 360, 390, and 430 points](../artifacts/after/).
- [Validation details and remaining limits](VALIDATION.md).

## Phase two update

The selected phase-two work is implemented. See [phase-two delivery and validation](PHASE-TWO.md) for completed treatments, screenshots, exports, performance measurements, and outstanding native-device checks. The opportunity table above records the earlier audit and should be read as historical context.

