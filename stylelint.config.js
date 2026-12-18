// Stylelint: catches mistakes in the stylesheets (unknown properties and units, invalid values, broken
// selectors, duplicate properties). Run with `npm run lint`. The project's own CSS rules (cascade layers,
// class prefixes, no photos in CSS) are checked by tests/conventions.test.ts.
export default {
  extends: ['stylelint-config-recommended'],
  rules: {
    // The stylesheets group rules by concern (layout first, then pointer depth, entrance motion, hover),
    // each under its own comment, so one selector can appear twice on purpose.
    'no-duplicate-selectors': null,
    // Flags selectors for different elements that only share a class name. Within one cascade layer the
    // order it asks for buys nothing here.
    'no-descending-specificity': null,
  },
}
