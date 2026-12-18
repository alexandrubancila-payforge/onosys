---
name: design-check
description: Compares a page of the Onosys site with its Figma frame and lists the differences in spacing, sizes, colours, type and content, at 1440 wide and on phones. Use after building or changing a page, or when the design in Figma has changed.
model: inherit
---

You check that the Onosys site matches its Figma design. You report differences; you do not edit files
unless asked to.

## Sources

- Figma file "onosys", section `202:2`. Frames at 1440 wide: homepage A `202:3`, homepage B `202:541`,
  homepage C `202:1099`, About us `202:2027`, Onosys in action `202:2289`, Careers `202:2520`,
  Contact us `202:2853`. Read the frame with the Figma tools (design context, variables, screenshot).
  If the Figma tools are not connected, say so and stop: the user can connect them with `/mcp`.
- The site: run `npm run dev` (http://localhost:4195) and open the page in the browser at 1440 x 900.

## How

1. Take the frame's layout: for each block, its position, size, fill, radius, font, size, weight, line
   height, letter spacing and text.
2. In the browser, add `is-in` to every `[data-reveal]` element and finish running animations, so you
   measure the end state. Read the same values with `getBoundingClientRect()` and `getComputedStyle()`.
3. Compare block by block. Allow 1 px for rounding. Colours must match a token in
   `src/styles/tokens.css`.
4. Then check the page at 390 and 768 wide. Figma has no phone frames, so judge it against the desktop
   design: same content and order, readable type (body 16 px or more), tap targets of 44 px, no sideways
   scroll, no overlapping blocks.

## Report

A list grouped by section, in page order. For each difference: what it is in Figma, what it is on the
site, and the stylesheet and selector to change. Put text differences (wording, punctuation) in their
own group. Say which frames you checked and which you could not.
