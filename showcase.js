(() => {
  "use strict";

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
    }
  ];

  const allStyles = families.flatMap((family) =>
    family.styles.map(([id, name, icon = null, label = "Get started"]) => ({
      id,
      name,
      icon,
      label,
      family: family.name
    }))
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
  const motionToggle = document.querySelector("#motion-toggle");
  const motionState = document.querySelector("#motion-state");
  const motionNote = document.querySelector("#motion-note");
  const surfaceToggle = document.querySelector("#surface-toggle");
  const surfaceLabel = document.querySelector("#surface-label");
  const emptyState = document.querySelector("#empty-state");
  const toast = document.querySelector("#copy-toast");
  const styleCount = document.querySelector("#style-count");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let activeFamily = "All styles";
  let activeSurface = "light";
  let toastTimer;
  let requestedMotion = true;

  function buttonMarkup(style) {
    const icon = style.icon ? iconMarkup[style.icon] : "";
    const iconClass = style.icon === "arrowBox" || style.icon === "arrowCircle" ? "btn-icon-box" : "";
    const iconPosition = ["32", "38", "40", "42"].includes(style.id) ? "before" : "after";
    const iconElement = icon
      ? `<span class="btn-icon ${iconClass}" aria-hidden="true">${icon}</span>`
      : "";
    const labelElement = `<span class="btn-label">${style.label}</span>`;
    const contents = iconPosition === "before"
      ? `${iconElement}${labelElement}`
      : `${labelElement}${iconElement}`;

    return `<button class="btn-lib btn-style-${style.id}" type="button">${contents}</button>`;
  }

  function actionIcon(type) {
    if (type === "html") {
      return '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 3 1.8 8l3.7 5M10.5 3l3.7 5-3.7 5M9 2l-2 12"></path></svg>';
    }
    return '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5" y="5" width="8" height="9" rx="1.5"></rect><path d="M10.5 3H4a1.5 1.5 0 0 0-1.5 1.5V11"></path></svg>';
  }

  function cardMarkup(style) {
    return `
      <article class="showcase-card" data-style-id="${style.id}" data-family="${style.family}">
        <div class="showcase-preview" data-surface="${activeSurface}">${buttonMarkup(style)}</div>
        <div class="showcase-card-body">
          <div class="showcase-card-heading">
            <h2 class="showcase-card-title"><span class="showcase-style-number">${style.id}</span>${style.name}</h2>
            <span class="showcase-category">${style.family}</span>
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

  function setMotion(enabled) {
    requestedMotion = enabled;
    const effectiveMotion = enabled && !reducedMotion.matches;
    document.documentElement.dataset.motion = effectiveMotion ? "on" : "off";
    motionToggle.setAttribute("aria-checked", String(effectiveMotion));
    motionState.textContent = effectiveMotion ? "On" : "Off";
    motionNote.textContent = reducedMotion.matches ? "Reduced by your system preference" : "";
    motionToggle.setAttribute(
      "aria-label",
      reducedMotion.matches ? "Motion is off because reduced motion is enabled in your system settings" : `Animations ${effectiveMotion ? "on" : "off"}`
    );
    motionToggle.disabled = reducedMotion.matches;
    if (!effectiveMotion) clearMotionEffects();
  }

  function clearMotionEffects() {
    document.querySelectorAll(".btn-style-33, .btn-style-41").forEach((button) => {
      button.style.removeProperty("--mag-x");
      button.style.removeProperty("--mag-y");
      button.style.removeProperty("--glow-x");
      button.style.removeProperty("--glow-y");
    });
    document.querySelectorAll(".btn-ripple").forEach((ripple) => ripple.remove());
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
        if (rule.cssRules) {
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
        if (rule.cssRules) {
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
    if (document.documentElement.dataset.motion !== "on" || reducedMotion.matches) return;
    const button = event.target.closest(".btn-style-33, .btn-style-41");
    if (!button || !button.closest(".showcase-preview")) return;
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
    if (document.documentElement.dataset.motion !== "on" || reducedMotion.matches) return;
    const button = event.target.closest(".btn-style-45");
    if (!button || !button.closest(".showcase-preview")) return;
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
  grid.addEventListener("click", handleCopy);
  grid.addEventListener("pointermove", handlePointerMove);
  grid.addEventListener("pointerleave", handlePointerLeave, true);
  grid.addEventListener("pointerdown", handleRipple);

  motionToggle.addEventListener("click", () => {
    if (reducedMotion.matches) return;
    setMotion(document.documentElement.dataset.motion !== "on");
  });
  reducedMotion.addEventListener("change", () => setMotion(requestedMotion));

  surfaceToggle.addEventListener("click", () => {
    activeSurface = activeSurface === "light" ? "dark" : "light";
    surfaceToggle.setAttribute("aria-pressed", String(activeSurface === "dark"));
    surfaceLabel.textContent = activeSurface === "light" ? "Dark surface" : "Light surface";
    document.querySelectorAll(".showcase-preview").forEach((preview) => {
      preview.dataset.surface = activeSurface;
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      search.focus();
    }
  });

  styleCount.textContent = `${allStyles.length} styles`;
  renderFilters();
  renderStyles();
  setMotion(true);
})();
