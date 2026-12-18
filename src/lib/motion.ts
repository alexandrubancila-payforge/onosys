/**
 * Position of an element in a staggered entrance. base.css turns `--i` into a delay.
 * Use it as the style of an element that has `data-reveal`:
 *   <p data-reveal style={stagger(1)}>…</p>
 *   <div data-reveal style={{ ...stagger(2), background: 'var(--moss)' }}>…</div>
 */
export const stagger = (i: number) => ({ '--i': String(i) })
