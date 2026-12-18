/**
 * Position of an element in a staggered entrance. base.css turns `--i` into a delay.
 * Use it as the style of an element that has `data-reveal`:
 *   <p data-reveal style={stagger(1)}>…</p>
 *   <div data-reveal style={{ ...stagger(2), background: 'var(--moss)' }}>…</div>
 */
export const stagger = (i: number) => ({ '--i': String(i) })

/**
 * Place of an element in a feature story on the homepage (FeaturesSection). home.css turns `--d` into a
 * delay once the story's tab is open. Halves are fine: step(2.5).
 */
export const step = (i: number) => ({ '--d': String(i) })
