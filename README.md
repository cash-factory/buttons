# Button library

A framework-free library of 88 button treatments with an interactive, responsive showcase.

## Files

```text
buttons/
  button-library.css   Shared button foundation and the 88 namespaced styles
global-variables.css   Semantic theme tokens with standalone fallbacks in the components
showcase.html          Showcase markup
showcase.css           Showcase-only layout and controls
showcase.js            Catalog, filtering, copy actions, and optional pointer motion
```

Open `showcase.html` in a browser to browse the catalog. Filter by family or search
by style name/number, switch the preview surface, and use each card's copy actions
to export its button markup or the shared foundation plus the selected style's CSS. For styles 33, 41 and 45, copy the optional JavaScript as well.

Button classes use `.btn-lib` and `.btn-style-01` through `.btn-style-88`. Include
`global-variables.css` to theme buttons through tokens such as `--color-primary`,
`--font-button`, `--radius-md`, and `--transition-fast`; the library also includes
fallback values so the component stylesheet remains usable independently.

The showcase motion switch gates animated and pointer-driven effects. The operating
system's `prefers-reduced-motion` setting always takes precedence and disables the
switch. Button-specific rules are isolated in `buttons/button-library.css`; showcase
layout rules are prefixed with `.showcase-` so the assets can be composed elsewhere.

## Design refresh

25 previous treatments have been replaced or refined, and 12 Signature & Craft designs added. Class IDs remain supported, but selected treatments intentionally change appearance. Animations are enabled unless the host sets `data-motion="off"` on the HTML element or the OS requests reduced motion. Set `data-surface="dark"` on a container to adapt transparent buttons to a dark background.


## Motion Lab

24 independent CSS-only treatments (65–88), including aperture reveals, folding surfaces, kinetic rails, icon rotation, editorial controls and precision edges. These are original implementations of general interaction mechanisms rather than copied proprietary designs.


## Reference gallery

Open [references/index.html](references/index.html) for 21 imported Codrops examples, five selected Uiverse previews and a searchable index of 1231 Uiverse source files. Attribution and license notices are included. Atheros restricted source was not imported. See [research notes](references/SOURCES.md).
