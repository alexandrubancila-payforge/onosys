/**
 * The bitten pin, Daniel's logo drawing, in its own units. Shared by the logo (`brand/Pin.astro`) and
 * the pin pattern behind the demo (`brand/TouchGround.astro`): never redraw it.
 */
export const PIN_BOX = { x: 30.75, y: 45.8, size: 112 }

export const PIN_PATH =
  'M95.128 149.175C91.1833 155.231 82.3136 155.231 78.3689 149.175L53.2204 110.561C49.4545 104.569 47.3632 97.6769 47.1641 90.6025C46.965 83.5281 48.6655 76.5296 52.0886 70.3353C55.5116 64.141 60.5321 58.9772 66.6277 55.3812C72.7233 51.7853 79.6712 49.8887 86.7484 49.8887C93.8256 49.8887 100.774 51.7853 106.869 55.3812C112.965 58.9772 117.985 64.141 121.408 70.3353C124.831 76.5296 126.532 83.5281 126.333 90.6025C126.134 97.6769 124.042 104.569 120.276 110.561L95.128 149.175Z'

/** Cut out of the pin: the ring around the dot, then the three circles of the bite. */
export const PIN_CUTS = [
  { cx: 86.75, cy: 89.44, r: 26.25 },
  { cx: 110.2, cy: 46.2, r: 13.2 },
  { cx: 123.4, cy: 59.4, r: 13.2 },
  { cx: 133.96, cy: 75.24, r: 13.2 },
]

/** The dot in the pin's eye. */
export const PIN_DOT = { cx: 86.75, cy: 89.44, r: 17.5 }
