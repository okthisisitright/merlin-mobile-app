# Validation

20 October 2026.

## Automated checks

| Check | Result |
|---|---|
| `npm test` | 24 tests pass. |
| `npm run typecheck` | Pass. |
| `npm run lint` | Pass, without disabling rules. |
| Expo web export | Pass. |
| Expo Android export | Pass. This checks bundling, not native runtime behavior. |

The tests cover bounded dragging, projected settling, cancellation and prevented navigation, finite contour geometry and continuous tangents at both ends, the retained Calculator engine and invalid inputs, and actual font file weights and distinct native PostScript identifiers. The original source-contract checks were updated for the extracted dock and real Google Sans.

Calculator layout, colors, steps, results, product rules, and calculation logic were preserved. Its intended changes are Google Sans and the shared navigation. Browser checks exercised inputs, retained state after switching tabs, and a completed calculation with a result of 3,222 L water and 806 ml for the tested CRD Mint scenario.

## Browser inspection

Home, Products, About, Guides, Support, and product details were inspected at 360, 390, and 430 point viewport widths. All 18 recorded root widths matched their viewport. See [viewport checks](../artifacts/viewport-checks.json) and [screenshots](../artifacts/after/).

At 390 x 844, Home shows the complete calculator feature, the compact catalog action, and recognizable featured product imagery before scrolling. The before and after screenshots are in [before](../artifacts/before/) and [after](../artifacts/after/).

The browser checks exercised rapid tab selections, multi-tab drags, reversed travel, bounded end behavior, vertical gesture rejection, search and category selection, ordinary-tab filter preservation, explicit catalog reset, English and Urdu accordion content, and Support's empty-message validation. No support message or external handoff was sent.

The [dock recording](../artifacts/dock-motion.gif) contains 60 actual browser screenshots with real capture intervals. It shows contour frames during movement. It does not measure native frame rate or touch latency.

## Remaining runtime validation

No Android device was attached and no Android emulator was configured. An iOS runtime is unavailable on this Windows host. Native touch feel, haptics, keyboard transitions, native Urdu fallback, enlarged system text, and operating-system reduced motion remain unverified. Browser zoom was not treated as a substitute for enlarged system text. Reduced-motion behavior and listener cleanup are implemented, but still need an OS-level check.

The web preview still reports the existing React Native Web pointerEvents deprecation. The SVG non-boolean accessibility attribute warning discovered during inspection was corrected.

## Dependency maintenance

The [dependency audit](../artifacts/dependency-audit.json) reports 31 findings, including 19 high and 12 moderate. These include transitive React Native/Metro dependencies. Automated suggested fixes conflict with the installed Expo SDK compatibility range; no forced SDK downgrade was applied. Export and lint success should not be interpreted as a clean security audit.

## Phase two

The separate [UI audit](UI-AUDIT.md) records findings, proposed treatments, benefit, effort, and priority for each section. Native motion calibration, product-image continuity, filter/search gestures, and a portrait-led About treatment are the strongest next opportunities.
