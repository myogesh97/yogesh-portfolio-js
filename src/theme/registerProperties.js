/**
 * Typed custom properties for the ambient light position, so a CSS
 * transition can glide between values. Registered from JS because
 * Emotion's stylis parser drops `@property` rules.
 */
const PROPERTIES = [
  { name: '--lx', syntax: '<percentage>', inherits: true, initialValue: '70%' },
  { name: '--ly', syntax: '<percentage>', inherits: true, initialValue: '10%' },
];

export function registerProperties() {
  if (typeof CSS === 'undefined' || !CSS.registerProperty) return;
  for (const property of PROPERTIES) {
    try {
      CSS.registerProperty(property);
    } catch {
      // Already registered (hot reload). Nothing to do.
    }
  }
}
