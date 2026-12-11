// Checks every text colour against every surface it sits on, in both schemes.
// Run: node scripts/contrast-check.mjs   (exits 1 if any pair is under 4.5:1)
import { dark, light } from '../src/theme/palette.js';

const parse = (c) => {
  if (c.startsWith('#')) {
    const h = c.slice(1);
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).concat(1);
  }
  const [r, g, b, a = 1] = c.match(/[\d.]+/g).map(Number);
  return [r, g, b, a];
};

/** Composites a (possibly translucent) colour over an opaque one. */
const over = (top, bottom) => {
  const [r, g, b, a] = parse(top);
  const [R, G, B] = Array.isArray(bottom) ? bottom : parse(bottom);
  return [r * a + R * (1 - a), g * a + G * (1 - a), b * a + B * (1 - a)];
};

const luminance = ([r, g, b]) => {
  const ch = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
};

const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

let failed = 0;
for (const [name, p] of Object.entries({ dark, light })) {
  const surfaces = {
    'background.default': parse(p.background.default),
    'background.paper': parse(p.background.paper),
    'background.raised': parse(p.background.raised),
    'glass card': over(p.glass.tint, p.background.default),
    'glass panel': over(p.glass.panel, p.background.default),
    'work rail': over(p.glass.rail, p.background.default),
  };
  const inks = {
    'text.primary': p.text.primary,
    'text.secondary': p.text.secondary,
    'text.disabled': p.text.disabled,
    'primary.main': p.primary.main,
  };

  console.log(`\n${name}`);
  for (const [surfaceName, surface] of Object.entries(surfaces)) {
    for (const [inkName, ink] of Object.entries(inks)) {
      const r = ratio(over(ink, surface), surface);
      const ok = r >= 4.5;
      if (!ok) failed++;
      console.log(`  ${ok ? 'pass' : 'FAIL'}  ${r.toFixed(2).padStart(5)}  ${inkName} on ${surfaceName}`);
    }
  }
  // Filled buttons and the selected rail chip.
  const pairs = [
    ['primary.contrastText on primary.main', p.primary.contrastText, p.primary.main],
    ['background.default on text.primary (selected chip)', p.background.default, p.text.primary],
  ];
  for (const [label, fg, bg] of pairs) {
    const r = ratio(parse(fg), parse(bg));
    if (r < 4.5) failed++;
    console.log(`  ${r >= 4.5 ? 'pass' : 'FAIL'}  ${r.toFixed(2).padStart(5)}  ${label}`);
  }
}

console.log(failed ? `\n${failed} pair(s) under 4.5:1` : '\nAll pairs pass 4.5:1');
process.exit(failed ? 1 : 0);
