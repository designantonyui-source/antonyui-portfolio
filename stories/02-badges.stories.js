export default {
  title: "Components/Badges",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Badge rule: always colored — pastel tint or gradient + saturated bold text, never neutral grey/transparent/outline. Status pill (dot) is an indicator, not a badge.",
      },
    },
  },
};

export const GradientChip = {
  name: "Pill-chip (gradient, default)",
  render: () =>
    `<span class="rf-pill-tag"><span class="rf-pill-chip">LIVE</span> Interactive Case Study</span>`,
};

export const SemanticVariants = {
  render: () =>
    `<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
       ${["--blue", "--lavender", "--mint", "--amber", "--rose", "--sky"]
         .map(
           (v) =>
             `<span class="rf-pill-tag"><span class="rf-pill-chip rf-pill-chip${v}">${v.replace("--", "").toUpperCase()}</span></span>`,
         )
         .join("")}
     </div>`,
};

export const Tags = {
  name: "Tags (solid blue tint)",
  render: () =>
    `<div class="rf-tags" style="display:flex;flex-wrap:wrap;gap:8px">
       <span class="rf-tag">Fintech &amp; Payments</span>
       <span class="rf-tag">67 Live Flows</span>
       <span class="rf-tag">3 Brands × 2 Themes</span>
       <span class="rf-tag">2026</span>
     </div>`,
};

export const StatusPill = {
  name: "Status pill (not a badge)",
  render: () =>
    `<span class="rf-status-pill"><span class="rf-status-dot" aria-hidden="true"></span>Available in Poland / Remote EU</span>`,
};
