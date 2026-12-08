# Button library

A framework-free library of 110 button treatments with an interactive, responsive showcase.

## Files

```text
buttons/
  button-library.css   Shared button foundation and the 110 namespaced styles
global-variables.css   Semantic theme tokens with standalone fallbacks in the components
showcase.html          Showcase markup
showcase.css           Showcase-only layout and controls
showcase.js            Catalog, palette controls, filtering, copy, and per-button motion
```

Open `showcase.html` in a browser to browse the catalog. Choose a curated website
palette or enter custom primary, secondary, and accent hex codes. The live site
preview updates its surfaces and semantic button variants in light or dark mode.
Solid and gradient styles use the primary role, soft and glass styles use secondary,
and outline or framed styles use accent. Each catalog button has its own motion
control. Filter by family or search by style name/number. Each card exports its
button markup or the shared foundation plus only that style's CSS.

Button classes use `.btn-lib` and `.btn-style-01` through `.btn-style-110`. The
showcase applies semantic palette roles and contrast-aware foregrounds to every
treatment; copied markup carries the selected theme values, light/dark mode, and
that button's motion state. Include `global-variables.css` for the default theme
tokens and typography, radius, and transition values.

The preset palettes are rebalanced into website roles from the color combinations
in [the supplied reference post](https://www.instagram.com/p/DghuG-DjWBz/):
Charcoal & Sand, Tangerine Grove, Caramel Sky, Moss & Iris, Carrot & Cobalt, and
Ice & Royal Blue. The post's imagery and layouts are not included.

The operating system's `prefers-reduced-motion` setting always takes precedence
over per-button motion controls. Button-specific rules are isolated in
`buttons/button-library.css`; showcase layout rules are prefixed with `.showcase-`
so the assets can be composed elsewhere.