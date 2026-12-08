(() => {
  "use strict";

  const themePresets = {
    "charcoal-sand": { primary: "#27262E", secondary: "#8BA5BE", accent: "#E19C63" },
    "tangerine-grove": { primary: "#F58F20", secondary: "#467434", accent: "#363636" },
    "caramel-sky": { primary: "#C07F45", secondary: "#97C6E0", accent: "#FCEDD6" },
    "moss-iris": { primary: "#9F9D68", secondary: "#FFF8EB", accent: "#7A57CD" },
    "carrot-cobalt": { primary: "#EF8E01", secondary: "#0038BD", accent: "#EEEEEE" },
    "ice-royal": { primary: "#0E2F76", secondary: "#A9C0E0", accent: "#F4FEFF" }
  };

  const families = [
    {
      name: "Primary & fills",
      styles: [
        ["01", "Crisp Primary"],
        ["02", "Soft Elevation"],
        ["03", "Inner Highlight"],
        ["04", "Quiet Gradient"],
        ["05", "Spectrum Blend"],
        ["06", "Frosted Glass"],
        ["07", "Obsidian Control"],
        ["08", "Pill Action"],
        ["09", "Monochrome"],
        ["10", "Tinted Secondary"]
      ]
    },
    {
      name: "Outline & precision",
      styles: [
        ["11", "Hairline Frame"],
        ["12", "Tinted Ghost"],
        ["13", "Double Ring"],
        ["14", "Border Trace"],
        ["15", "Corner Bracket"],
        ["16", "Offset Architecture"],
        ["17", "Split Border"],
        ["18", "Inset Outline"],
        ["19", "Precision Stroke"],
        ["20", "Underline Ghost"]
      ]
    },
    {
      name: "Tactile & depth",
      styles: [
        ["21", "Physical Press"],
        ["22", "Refined Brutalist"],
        ["23", "Soft Surface"],
        ["24", "Stacked Card"],
        ["25", "Top-Lit Control"],
        ["26", "Keycap"],
        ["27", "Inset Rubber"],
        ["28", "Layered Slab"],
        ["29", "Spring Surface"],
        ["30", "Precision Plate"]
      ]
    },
    {
      name: "Icons & interaction",
      styles: [
        ["31", "Arrow Reveal", "arrow"],
        ["32", "Expanding Badge", "arrowBox"],
        ["33", "Magnetic Pull", "arrow"],
        ["34", "Trailing Chevron", "chevron"],
        ["35", "Live Status", null, "Live now"],
        ["36", "Split Icon Action", "arrowBox", "Continue"],
        ["37", "Shimmer Sweep", "spark", "Upgrade plan"],
        ["38", "Orbit Mark", "plus", "Explore"],
        ["39", "Status Dot", null, "All systems normal"],
        ["40", "Circular Trigger", "arrowCircle", "Open workspace"],
        ["41", "Pointer Glow", "spark", "Discover more"],
        ["42", "Compact Tag", "chevron", "View details"]
      ]
    },
    {
      name: "Editorial & modern",
      styles: [
        ["43", "Curtain Fill", "arrow", "See the platform"],
        ["44", "Angled Accent", "arrow", "Explore features"],
        ["45", "Ripple Action", "arrow", "Create project"],
        ["46", "Neon Edge", "spark", "Launch console"],
        ["47", "Utility Keyline", "arrow", "Learn more"],
        ["48", "Dual-Layer Slide", "arrow", "Get started"],
        ["49", "Night Signal", "arrow", "Continue securely"],
        ["50", "Editorial Underline", "arrow", "Read the story"],
        ["51", "Luxury Frame", "arrow", "Discover collection"],
        ["52", "Warm Editorial", "arrow", "View the journal"]
      ]
    },
    {
      name: "Distinctive & utility",
      styles: [
        ["53", "Midnight Capsule", "arrow", "Start session"],
        ["54", "Command Keycap", "spark", "Run command"],
        ["55", "Iridescent Frame", "arrow", "Open workspace"],
        ["56", "Signal Mint", "plus", "Add integration"],
        ["57", "Split Launch", "arrowBox", "Deploy project"],
        ["58", "Terracotta Editorial", "arrow", "Read the journal"],
        ["59", "Terminal Prompt", null, "Execute build"],
        ["60", "Saffron Studio", "chevron", "See collection"]
      ]
    },
    {
      name: "Product & SaaS",
      styles: [
        ["61", "Workspace Surface", "arrowBox", "Open workspace", "soft"],
        ["62", "Pulse Metric", "spark", "Review metrics", "solid"],
        ["63", "Focus Panel", "arrow", "Go to dashboard", "outline"],
        ["64", "Secure Workspace", "arrowCircle", "Open secure space", "soft"],
        ["65", "Pipeline Step", "chevron", "Continue setup", "solid"],
        ["66", "Team Switcher", "plus", "Invite teammate", "outline"],
        ["67", "Launch Console", "spark", "Launch console", "gradient"],
        ["68", "Branch Action", "arrow", "View deployments", "solid"],
        ["69", "Quick Create", "plus", "Create resource", "soft"],
        ["70", "Signal Button", null, "System healthy", "outline"]
      ]
    },
    {
      name: "Commerce & conversion",
      styles: [
        ["71", "Add to Bag", "plus", "Add to bag", "solid"],
        ["72", "Compare Product", "arrowBox", "Compare options", "soft"],
        ["73", "Express Checkout", "arrow", "Checkout securely", "gradient"],
        ["74", "Price Detail", "chevron", "See pricing", "outline"],
        ["75", "Gift Purchase", "spark", "Send as a gift", "soft"],
        ["76", "Reserve Item", "arrow", "Reserve now", "solid"],
        ["77", "Store Locator", "arrowCircle", "Find a store", "outline"],
        ["78", "Wishlist Add", "plus", "Save to favorites", "soft"],
        ["79", "Subscribe Action", "arrow", "Subscribe monthly", "solid"],
        ["80", "Limited Offer", null, "Offer ends today", "outline"]
      ]
    },
    {
      name: "Editorial & creator",
      styles: [
        ["81", "Read Feature", "arrow", "Read feature", "soft"],
        ["82", "Portfolio View", "arrow", "View selected work", "outline"],
        ["83", "Publish Story", "arrow", "Publish story", "gradient"],
        ["84", "Journal Link", "chevron", "Read the journal", "solid"],
        ["85", "Listen Now", "arrowCircle", "Listen now", "soft"],
        ["86", "Gallery Action", "plus", "Open gallery", "outline"],
        ["87", "Artist Profile", "arrowBox", "View artist", "soft"],
        ["88", "Print Edition", "arrow", "Order print edition", "solid"],
        ["89", "Archive Entry", "chevron", "Explore archive", "outline"],
        ["90", "Creator CTA", "spark", "Meet the creator", "gradient"]
      ]
    },
    {
      name: "Utility & data",
      styles: [
        ["91", "Filter Results", "chevron", "Filters", "soft"],
        ["92", "Sort Records", "chevron", "Sort by relevance", "outline"],
        ["93", "View Details", "arrow", "View details", "solid"],
        ["94", "Export Data", "arrowBox", "Export CSV", "soft"],
        ["95", "Refresh Data", "arrowCircle", "Refresh data", "outline"],
        ["96", "Add Record", "plus", "New record", "solid"],
        ["97", "Table Selection", null, "2 records selected", "soft"],
        ["98", "API Request", "arrow", "Run request", "gradient"],
        ["99", "Status Indicator", null, "All checks passed", "outline"],
        ["100", "Pagination Next", "arrow", "Next page", "solid"]
      ]
    },
    {
      name: "Signature & premium",
      styles: [
        ["101", "Sculpted Frame", "arrow", "Explore collection", "outline"],
        ["102", "Ceramic Surface", "arrow", "Discover more", "soft"],
        ["103", "Studio Tag", "plus", "Join the studio", "solid"],
        ["104", "Ribbon Action", "arrowBox", "Get early access", "gradient"],
        ["105", "Halo Button", "spark", "Start a conversation", "soft"],
        ["106", "Serif Signature", "arrow", "View the edit", "outline"],
        ["107", "Precision Capsule", "arrowCircle", "Open experience", "solid"],
        ["108", "Glass Float", "arrow", "Continue with care", "glass"],
        ["109", "Prism Edge", "chevron", "See the details", "gradient"],
        ["110", "Atelier Button", "arrow", "Enter the atelier", "solid"]
      ]
    }
  ];

  const softStyles = new Set([10, 12, 15, 17, 18, 19, 23, 25, 30, 32, 34, 38, 39, 42, 44, 47, 50, 51, 52, 54, 56, 58, 60]);

  function getPaletteTreatment(id, explicitTreatment) {
    const number = Number(id);
    if (explicitTreatment) return explicitTreatment;
    if (number === 6) return "glass";
    if (number === 55) return "frame";
    if ([4, 5].includes(number)) return "gradient";
    if (number >= 11 && number <= 20) return softStyles.has(number) ? "soft" : "outline";
    if (number >= 21 && number <= 30) return number % 2 === 0 ? "soft" : "solid";
    if (softStyles.has(number)) return "soft";
    return "solid";
  }

  function getPaletteRole(treatment) {
    if (treatment === "soft" || treatment === "glass") return "secondary";
    if (treatment === "outline" || treatment === "frame") return "accent";
    return "primary";
  }

  const allStyles = families.flatMap((family) =>
    family.styles.map(([id, name, icon = null, label = "Get started", treatment]) => {
      const paletteTreatment = getPaletteTreatment(id, treatment);
      return {
        id,
        name,
        icon,
        label,
        family: family.name,
        paletteRole: getPaletteRole(paletteTreatment),
        paletteTreatment
      };
    })
  );

  const iconMarkup = {
    arrow: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5"></path></svg>',
    arrowBox: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5"></path></svg>',
    arrowCircle: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8h8M8.5 5l3 3-3 3"></path></svg>',
    chevron: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3.5 4.5 4.5L6 12.5"></path></svg>',
    plus: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3 8h10"></path></svg>',
    spark: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m8 1.8 1.7 4.5 4.5 1.7-4.5 1.7L8 14.2l-1.7-4.5L1.8 8l4.5-1.7L8 1.8Z"></path></svg>'
  };

  const grid = document.querySelector("#button-grid");
  const filterList = document.querySelector("#category-filters");
  const search = document.querySelector("#style-search");
  const colorInputs = {
    primary: document.querySelector("#primary-color"),
    secondary: document.querySelector("#secondary-color"),
    accent: document.querySelector("#accent-color")
  };
  const hexInputs = {
    primary: document.querySelector("#primary-hex"),
    secondary: document.querySelector("#secondary-hex"),
    accent: document.querySelector("#accent-hex")
  };
  const themePreset = document.querySelector("#theme-preset");
  const themeColorError = document.querySelector("#theme-color-error");
  const themeModeToggle = document.querySelector("#theme-mode-toggle");
  const themeModeLabel = document.querySelector("#theme-mode-label");
  const emptyState = document.querySelector("#empty-state");
  const toast = document.querySelector("#copy-toast");
  const styleCount = document.querySelector("#style-count");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let activeFamily = "All styles";
  let themeMode = "light";
  let toastTimer;
  const invalidColorRoles = new Set();
  const motionPreferences = new Map(allStyles.map((style) => [style.id, true]));

  function hexToRgb(hex) {
    const value = hex.replace("#", "");
    return {
      r: Number.parseInt(value.slice(0, 2), 16),
      g: Number.parseInt(value.slice(2, 4), 16),
      b: Number.parseInt(value.slice(4, 6), 16)
    };
  }

  function rgbToHex({ r, g, b }) {
    return `#${[r, g, b].map((channel) => Math.round(channel).toString(16).padStart(2, "0")).join("")}`;
  }

  function mixColors(first, second, amount) {
    const start = hexToRgb(first);
    const end = hexToRgb(second);
    return rgbToHex({
      r: start.r + (end.r - start.r) * amount,
      g: start.g + (end.g - start.g) * amount,
      b: start.b + (end.b - start.b) * amount
    });
  }

  function relativeLuminance(hex) {
    const rgb = hexToRgb(hex);
    const channels = [rgb.r, rgb.g, rgb.b].map((value) => {
      const channel = value / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  }

  function contrastColor(hex) {
    const luminance = relativeLuminance(hex);
    const whiteContrast = 1.05 / (luminance + 0.05);
    const darkContrast = (luminance + 0.05) / 0.05;
    return whiteContrast > darkContrast ? "#ffffff" : "#000000";
  }

  function rgba(hex, alpha) {
    const { r, g, b } = hexToRgb(hex);
    return `rgb(${r} ${g} ${b} / ${alpha})`;
  }

  function selectedColors() {
    return Object.fromEntries(
      Object.entries(colorInputs).map(([role, input]) => [role, input.value.toUpperCase()])
    );
  }

  function websiteThemeTokens(mode, colors) {
    const dark = mode === "dark";
    const canvas = dark ? "#141920" : "#F5F6F7";
    const surface = dark ? "#1D242C" : "#FFFFFF";
    const ink = dark ? "#F1F3F5" : "#24272D";
    const muted = dark ? "#A4AFBB" : "#68727F";
    const subtle = dark ? "#8793A0" : "#89939E";
    const border = dark ? "#343E48" : "#DCE2E7";
    const focus = mixColors(colors.accent, dark ? "#ffffff" : "#000000", dark ? 0.24 : 0.2);

    return {
      "--theme-canvas": canvas,
      "--theme-surface": surface,
      "--theme-surface-raised": dark ? "#232B35" : "#FFFFFF",
      "--theme-surface-muted": dark ? "#252E38" : "#EEF1F4",
      "--theme-ink": ink,
      "--theme-muted": muted,
      "--theme-subtle": subtle,
      "--theme-border": border,
      "--theme-toolbar": rgba(surface, 0.94),
      "--theme-preview": mixColors(colors.primary, canvas, dark ? 0.9 : 0.95),
      "--theme-preview-dot": mixColors(colors.primary, canvas, dark ? 0.72 : 0.86),
      "--theme-brand-weak": mixColors(colors.primary, surface, dark ? 0.82 : 0.9),
      "--theme-primary-soft": mixColors(colors.primary, surface, dark ? 0.82 : 0.9),
      "--theme-brand-ink": ink,
      "--theme-secondary-weak": mixColors(colors.secondary, surface, dark ? 0.84 : 0.9),
      "--theme-accent-weak": mixColors(colors.accent, surface, dark ? 0.84 : 0.9),
      "--theme-focus": focus,
      "--theme-danger": dark ? "#FF938B" : "#B42318",
      "--theme-primary": colors.primary,
      "--theme-secondary": colors.secondary,
      "--theme-accent": colors.accent,
      "--color-primary": colors.primary,
      "--color-secondary": colors.secondary,
      "--color-accent": colors.accent,
      "--color-tertiary": colors.accent,
      "--color-canvas": canvas,
      "--color-surface": surface,
      "--color-ink": ink,
      "--color-muted": muted,
      "--color-border": border,
      "--color-focus-ring": focus,
      "--accent-color": colors.accent
    };
  }

  function buttonThemeTokens(style, mode = themeMode) {
    const colors = selectedColors();
    const fill = colors[style.paletteRole];
    const dark = mode === "dark";
    const onFill = contrastColor(fill);
    const shade = onFill === "#ffffff" ? "#000000" : "#ffffff";
    const softSurface = dark ? "#1d242c" : "#ffffff";
    const outlineText = dark ? "#f1f3f5" : "#2c3038";

    return {
      "--btn-role-fill": fill,
      "--btn-role-on-fill": onFill,
      "--btn-role-hover": mixColors(fill, shade, 0.1),
      "--btn-role-active": mixColors(fill, shade, 0.2),
      "--btn-role-highlight": mixColors(fill, shade, 0.14),
      "--btn-role-soft": mixColors(fill, softSurface, dark ? 0.84 : 0.9),
      "--btn-role-soft-hover": mixColors(fill, softSurface, dark ? 0.78 : 0.84),
      "--btn-role-soft-active": mixColors(fill, softSurface, dark ? 0.72 : 0.77),
      "--btn-role-soft-border": mixColors(fill, dark ? "#ffffff" : "#24272d", dark ? 0.38 : 0.18),
      "--btn-role-soft-ink": dark ? "#f1f3f5" : "#2c3038",
      "--btn-role-outline": mixColors(fill, dark ? "#ffffff" : "#24272d", dark ? 0.42 : 0.12),
      "--btn-role-outline-ink": outlineText,
      "--btn-role-glass": rgba(fill, dark ? 0.3 : 0.13),
      "--btn-role-shadow": rgba(fill, dark ? 0.3 : 0.18),
      "--btn-role-glow": rgba(fill, dark ? 0.38 : 0.26),
      "--btn-role-surface": softSurface,
      "--btn-role-surface-hover": dark ? "#252e38" : "#f4f6f8",
      "--btn-palette-primary": colors.primary,
      "--btn-palette-secondary": colors.secondary,
      "--btn-palette-accent": colors.accent
    };
  }

  function themeStyleAttribute(style) {
    return Object.entries(buttonThemeTokens(style))
      .map(([property, value]) => `${property}:${value}`)
      .join(";");
  }

  function motionEnabled(styleId) {
    return motionPreferences.get(styleId) && !reducedMotion.matches;
  }

  function updateThemeColorError() {
    if (invalidColorRoles.size === 0) {
      themeColorError.textContent = "";
      return;
    }

    const roles = [...invalidColorRoles].join(", ");
    themeColorError.textContent = `Enter a valid six-digit hex code for ${roles} (for example #27262E).`;
  }

  function handleHexInput(role) {
    const value = hexInputs[role].value.trim();
    const match = value.match(/^#?([0-9a-f]{6})$/i);
    if (!match) {
      invalidColorRoles.add(role);
      hexInputs[role].setAttribute("aria-invalid", "true");
      updateThemeColorError();
      return;
    }

    const color = `#${match[1].toUpperCase()}`;
    invalidColorRoles.delete(role);
    hexInputs[role].removeAttribute("aria-invalid");
    colorInputs[role].value = color;
    hexInputs[role].value = color;
    themePreset.value = "custom";
    updateThemeColorError();
    applyTheme();
  }

  function handleColorPickerInput(role) {
    const color = colorInputs[role].value.toUpperCase();
    invalidColorRoles.delete(role);
    hexInputs[role].removeAttribute("aria-invalid");
    hexInputs[role].value = color;
    themePreset.value = "custom";
    updateThemeColorError();
    applyTheme();
  }

  function applyThemePreset() {
    if (themePreset.value === "custom") return;
    const preset = themePresets[themePreset.value];
    if (!preset) return;

    Object.entries(preset).forEach(([role, color]) => {
      colorInputs[role].value = color;
      hexInputs[role].value = color;
      hexInputs[role].removeAttribute("aria-invalid");
    });
    invalidColorRoles.clear();
    updateThemeColorError();
    applyTheme();
  }

  function buttonMarkup(style) {
    const icon = style.icon ? iconMarkup[style.icon] : "";
    const iconClass = style.icon === "arrowBox" || style.icon === "arrowCircle" ? "btn-icon-box" : "";
    const iconPosition = ["32", "38", "40", "42", "54", "61", "66", "72", "77", "86", "91", "92", "95", "97", "101", "108"].includes(style.id) ? "before" : "after";
    const iconElement = icon
      ? `<span class="btn-icon ${iconClass}" aria-hidden="true">${icon}</span>`
      : "";
    const labelElement = `<span class="btn-label">${style.label}</span>`;
    const contents = iconPosition === "before"
      ? `${iconElement}${labelElement}`
      : `${labelElement}${iconElement}`;

    const motion = motionEnabled(style.id) ? "on" : "off";
    return `<button class="btn-lib btn-style-${style.id}" type="button" data-motion="${motion}" data-theme-mode="${themeMode}" data-palette-role="${style.paletteRole}" data-palette-treatment="${style.paletteTreatment}" style="${themeStyleAttribute(style)}">${contents}</button>`;
  }

  function actionIcon(type) {
    if (type === "html") {
      return '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 3 1.8 8l3.7 5M10.5 3l3.7 5-3.7 5M9 2l-2 12"></path></svg>';
    }
    return '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5" y="5" width="8" height="9" rx="1.5"></rect><path d="M10.5 3H4a1.5 1.5 0 0 0-1.5 1.5V11"></path></svg>';
  }

  function cardMarkup(style) {
    const enabled = motionEnabled(style.id);
    const motionLabel = reducedMotion.matches
      ? `Motion disabled by system preference for ${style.name}`
      : `Turn animations ${enabled ? "off" : "on"} for ${style.name}`;

    return `
      <article class="showcase-card" data-style-id="${style.id}" data-family="${style.family}">
        <div class="showcase-preview" data-theme-mode="${themeMode}">
          ${buttonMarkup(style)}
          <button class="showcase-card-action showcase-motion-action" type="button" data-motion-toggle data-style-id="${style.id}" aria-pressed="${enabled}" aria-label="${motionLabel}"${reducedMotion.matches ? " disabled" : ""}>
            <span class="showcase-motion-indicator" aria-hidden="true"></span>
            <span>Motion <strong>${enabled ? "On" : "Off"}</strong></span>
          </button>
        </div>
        <div class="showcase-card-body">
          <div class="showcase-card-heading">
            <h2 class="showcase-card-title"><span class="showcase-style-number">${style.id}</span> ${style.name}</h2>
            <div class="showcase-card-badges">
              <span class="showcase-theme-role" data-role="${style.paletteRole}">${style.paletteRole}</span>
              <span class="showcase-category">${style.family}</span>
            </div>
          </div>
          <div class="showcase-card-actions">
            <button class="showcase-card-action" type="button" data-copy="html" data-style-id="${style.id}">${actionIcon("html")}<span>Copy HTML</span></button>
            <button class="showcase-card-action" type="button" data-copy="css" data-style-id="${style.id}">${actionIcon("css")}<span>Copy CSS</span></button>
          </div>
        </div>
      </article>`;
  }

  function renderFilters() {
    const names = ["All styles", ...families.map((family) => family.name)];
    filterList.innerHTML = names.map((name) => `
      <button class="showcase-filter" type="button" data-family-filter="${name}" aria-pressed="${name === activeFamily}">
        ${name}
      </button>`).join("");
  }

  function renderStyles() {
    const query = search.value.trim().toLowerCase();
    const matched = allStyles.filter((style) => {
      const familyMatch = activeFamily === "All styles" || style.family === activeFamily;
      const queryMatch = !query || style.name.toLowerCase().includes(query) ||
        style.id.includes(query) || style.family.toLowerCase().includes(query);
      return familyMatch && queryMatch;
    });

    grid.innerHTML = matched.map(cardMarkup).join("");
    emptyState.hidden = matched.length !== 0;
  }

  function clearMotionEffects(button) {
    if (button.matches(".btn-style-33, .btn-style-41")) {
      button.style.removeProperty("--mag-x");
      button.style.removeProperty("--mag-y");
      button.style.removeProperty("--glow-x");
      button.style.removeProperty("--glow-y");
    }
    button.querySelectorAll(".btn-ripple").forEach((ripple) => ripple.remove());
  }

  function setButtonMotion(styleId, enabled) {
    motionPreferences.set(styleId, enabled);
    const card = grid.querySelector(`.showcase-card[data-style-id="${styleId}"]`);
    const button = card && card.querySelector(".btn-lib");
    const control = card && card.querySelector("[data-motion-toggle]");
    if (!button || !control) return;

    const effectiveMotion = motionEnabled(styleId);
    button.dataset.motion = effectiveMotion ? "on" : "off";
    control.setAttribute("aria-pressed", String(effectiveMotion));
    control.setAttribute("aria-label", reducedMotion.matches
      ? `Motion disabled by system preference for ${getStyle(styleId).name}`
      : `Turn animations ${effectiveMotion ? "off" : "on"} for ${getStyle(styleId).name}`);
    control.querySelector("strong").textContent = effectiveMotion ? "On" : "Off";
    control.disabled = reducedMotion.matches;
    if (!effectiveMotion) clearMotionEffects(button);
  }

  function refreshMotionControls() {
    grid.querySelectorAll(".showcase-card[data-style-id]").forEach((card) => {
      const style = getStyle(card.dataset.styleId);
      if (style) setButtonMotion(style.id, motionPreferences.get(style.id));
    });
  }

  function applyTheme() {
    const colors = selectedColors();
    document.documentElement.dataset.themeMode = themeMode;
    Object.entries(websiteThemeTokens(themeMode, colors)).forEach(([property, value]) => {
      document.documentElement.style.setProperty(property, value);
    });

    grid.querySelectorAll(".showcase-card[data-style-id]").forEach((card) => {
      const style = getStyle(card.dataset.styleId);
      const button = card.querySelector(".btn-lib");
      const preview = card.querySelector(".showcase-preview");
      if (!style || !button || !preview) return;

      button.dataset.themeMode = themeMode;
      preview.dataset.themeMode = themeMode;
      Object.entries(buttonThemeTokens(style)).forEach(([property, value]) => {
        button.style.setProperty(property, value);
      });
    });

    document.querySelectorAll("[data-theme-sample]").forEach((button) => {
      button.dataset.themeMode = themeMode;
      Object.entries(buttonThemeTokens({ paletteRole: button.dataset.paletteRole })).forEach(([property, value]) => {
        button.style.setProperty(property, value);
      });
    });

    document.querySelector("#theme-preview").dataset.themeMode = themeMode;
    themeModeToggle.setAttribute("aria-pressed", String(themeMode === "dark"));
    themeModeToggle.setAttribute("aria-label", `Switch website theme to ${themeMode === "light" ? "dark" : "light"}`);
    themeModeLabel.textContent = `${themeMode === "light" ? "Dark" : "Light"} site theme`;
  }

  function getStyle(styleId) {
    return allStyles.find((style) => style.id === styleId);
  }

  function collectButtonRules(styleId) {
    const styleClass = `.btn-style-${styleId}`;
    const output = [];
    const keyframes = new Map();
    let foundBase = false;

    function visit(rules) {
      for (const rule of rules) {
        if (rule.cssRules && rule.cssRules.length) {
          if (rule.name && rule.cssText.startsWith("@keyframes")) {
            keyframes.set(rule.name, rule.cssText);
            continue;
          }
          const nested = [];
          visitInto(rule.cssRules, nested);
          if (nested.length) output.push(`${rule.conditionText ? `@media ${rule.conditionText}` : rule.cssText.slice(0, rule.cssText.indexOf("{")).trim()} {\n${nested.join("\n")}\n}`);
          continue;
        }

        if (!rule.selectorText || !rule.style) continue;
        const selectors = rule.selectorText.split(",").map((selector) => selector.trim());
        const isBase = selectors.some((selector) =>
          selector.includes(".btn-lib") && !selector.includes(".btn-style-")
        );
        const isTarget = selectors.some((selector) => selector.includes(styleClass));

        if (isBase || isTarget) {
          output.push(rule.cssText);
          if (isBase) foundBase = true;
        }
      }
    }

    function visitInto(rules, nestedOutput) {
      for (const rule of rules) {
        if (rule.cssRules && rule.cssRules.length) {
          if (rule.name && rule.cssText.startsWith("@keyframes")) {
            keyframes.set(rule.name, rule.cssText);
            continue;
          }
          const children = [];
          visitInto(rule.cssRules, children);
          if (children.length) nestedOutput.push(`${rule.conditionText ? `@media ${rule.conditionText}` : rule.cssText.slice(0, rule.cssText.indexOf("{")).trim()} {\n${children.join("\n")}\n}`);
        } else if (rule.selectorText && rule.style) {
          const selectors = rule.selectorText.split(",").map((selector) => selector.trim());
          const isBase = selectors.some((selector) =>
            selector.includes(".btn-lib") && !selector.includes(".btn-style-")
          );
          const isTarget = selectors.some((selector) => selector.includes(styleClass));
          if (isBase || isTarget) {
            nestedOutput.push(rule.cssText);
            if (isBase) foundBase = true;
          }
        }
      }
    }

    for (const sheet of document.styleSheets) {
      if (!sheet.href || !sheet.href.includes("button-library.css")) continue;
      try {
        visit(sheet.cssRules);
      } catch (error) {
        throw new Error("Could not read the local button stylesheet for copying.", { cause: error });
      }
    }

    if (!foundBase || !output.some((rule) => rule.includes(styleClass))) {
      throw new Error(`Could not find the base or style rules for button ${styleId}.`);
    }
    const usedKeyframes = new Set(output.join("\n").match(/\bbtn-[\w-]+\b/g) || []);
    for (const [name, rule] of keyframes) {
      if (usedKeyframes.has(name)) output.push(rule);
    }
    return output.join("\n\n");
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    if (!copied) throw new Error("Clipboard access is unavailable in this browser.");
  }

  function showToast(message) {
    toast.textContent = message;
    toast.dataset.visible = "true";
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      delete toast.dataset.visible;
    }, 1800);
  }

  async function handleCopy(event) {
    const action = event.target.closest("[data-copy]");
    if (!action) return;

    const style = getStyle(action.dataset.styleId);
    if (!style) return;

    try {
      const content = action.dataset.copy === "html" ? buttonMarkup(style) : collectButtonRules(style.id);
      await copyText(content);
      showToast(`${action.dataset.copy === "html" ? "HTML" : "CSS"} copied for ${style.name}`);
    } catch (error) {
      console.error("Unable to copy button code:", error);
      showToast("Copy failed. Check browser clipboard permissions.");
    }
  }

  function handlePointerMove(event) {
    const button = event.target.closest(".btn-style-33, .btn-style-41");
    if (!button || button.dataset.motion !== "on" || reducedMotion.matches || !button.closest(".showcase-preview")) return;
    const bounds = button.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    if (button.classList.contains("btn-style-33")) {
      button.style.setProperty("--mag-x", `${(x - 0.5) * 7}px`);
      button.style.setProperty("--mag-y", `${(y - 0.5) * 5}px`);
    } else {
      button.style.setProperty("--glow-x", `${x * 100}%`);
      button.style.setProperty("--glow-y", `${y * 100}%`);
    }
  }

  function handlePointerLeave(event) {
    const button = event.target.closest(".btn-style-33, .btn-style-41");
    if (!button) return;
    button.style.removeProperty("--mag-x");
    button.style.removeProperty("--mag-y");
    button.style.removeProperty("--glow-x");
    button.style.removeProperty("--glow-y");
  }

  function handleRipple(event) {
    const button = event.target.closest(".btn-style-45");
    if (!button || button.dataset.motion !== "on" || reducedMotion.matches || !button.closest(".showcase-preview")) return;
    const bounds = button.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "btn-ripple";
    ripple.style.left = `${event.clientX - bounds.left}px`;
    ripple.style.top = `${event.clientY - bounds.top}px`;
    button.append(ripple);
    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
  }

  filterList.addEventListener("click", (event) => {
    const filter = event.target.closest("[data-family-filter]");
    if (!filter) return;
    activeFamily = filter.dataset.familyFilter;
    renderFilters();
    renderStyles();
  });

  search.addEventListener("input", renderStyles);
  grid.addEventListener("click", (event) => {
    const motionControl = event.target.closest("[data-motion-toggle]");
    if (motionControl) {
      const styleId = motionControl.dataset.styleId;
      setButtonMotion(styleId, !motionPreferences.get(styleId));
      return;
    }
    handleCopy(event);
  });
  grid.addEventListener("pointermove", handlePointerMove);
  grid.addEventListener("pointerleave", handlePointerLeave, true);
  grid.addEventListener("pointerdown", handleRipple);

  Object.entries(colorInputs).forEach(([role, input]) => {
    input.addEventListener("input", () => handleColorPickerInput(role));
    hexInputs[role].addEventListener("input", () => handleHexInput(role));
  });

  themePreset.addEventListener("change", applyThemePreset);

  themeModeToggle.addEventListener("click", () => {
    themeMode = themeMode === "light" ? "dark" : "light";
    applyTheme();
  });

  reducedMotion.addEventListener("change", refreshMotionControls);

  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      search.focus();
    }
  });

  styleCount.textContent = `${allStyles.length} styles`;
  renderFilters();
  renderStyles();
  applyTheme();
  refreshMotionControls();
})();
