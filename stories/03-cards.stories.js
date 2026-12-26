export default {
  title: "Components/Cards",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Core card patterns from the live site, real classes only. Portrait card demonstrates the concentric radius rule: inner = outer (--r-card) − inset (padding).",
      },
    },
  },
};

export const MetricCard = {
  render: () =>
    `<div class="rf-metric-card" style="max-width:280px">
       <div class="rf-metric-val">6+ yrs</div>
       <div class="rf-metric-label">Product design experience</div>
       <div class="rf-metric-note">Payments, energy, SaaS, and e-commerce</div>
     </div>`,
};

export const MetaStrip = {
  name: "Meta Strip (.rf-meta-strip)",
  render: () =>
    `<div class="rf-meta-strip rf-meta-strip--5" style="margin-top:0;max-width:1040px">
       <div class="rf-meta-cell">
         <span class="rf-meta-label">Client</span>
         <span class="rf-meta-val">priWatt GmbH</span>
       </div>
       <div class="rf-meta-cell">
         <span class="rf-meta-label">Agency</span>
         <span class="rf-meta-val">TWNTY Ventures</span>
       </div>
       <div class="rf-meta-cell">
         <span class="rf-meta-label">Market &amp; Regulation</span>
         <span class="rf-meta-val">Poland (PLN)</span>
         <span class="rf-meta-sub">MF-Licensed Fiat</span>
       </div>
       <div class="rf-meta-cell">
         <span class="rf-meta-label">Role</span>
         <span class="rf-meta-val">Design Systems Lead</span>
       </div>
       <div class="rf-meta-cell">
         <span class="rf-meta-label">Deliverables</span>
         <div class="rf-meta-pills">
           <span class="rf-tag">Tokens</span>
           <span class="rf-tag">Figma Library</span>
           <span class="rf-tag">Configurator</span>
           <span class="rf-tag">Framer Hub</span>
         </div>
       </div>
     </div>`,
};

export const PortraitCard = {
  render: () =>
    `<div class="rf-portrait-card" style="max-width:340px">
       <div class="rf-portrait-img" style="background:linear-gradient(160deg,#dfe5ee,#c9d2df);display:flex;align-items:center;justify-content:center;color:#5b6b82;font-family:var(--mono);font-size:12px">
         portrait image
       </div>
       <div class="rf-portrait-meta">
         <span>Pozna\u0144 (CET)</span>
         <span class="rf-portrait-live"><span class="rf-status-dot" aria-hidden="true"></span>Available</span>
       </div>
     </div>`,
};

export const ConcentricRadii = {
  name: "Concentric radii demo",
  render: () =>
    `<div style="display:flex;gap:28px;flex-wrap:wrap;align-items:flex-start;font-family:var(--mono);font-size:11px;color:var(--muted)">
       <div style="text-align:center">
         <div style="width:150px;height:110px;border-radius:var(--r-card);box-shadow:inset 0 0 0 1px var(--border2);padding:10px;background:var(--bg2)">
           <div style="height:100%;border-radius:calc(var(--r-card) - 10px);background:linear-gradient(140deg,#dbe7f5,#b9cbe4)"></div>
         </div>
         <div style="margin-top:10px">outer 22px \u2212 padding 10px<br/>= inner 12px</div>
       </div>
       <div style="text-align:center">
         <div style="width:150px;height:110px;border-radius:var(--r-card);box-shadow:inset 0 0 0 1px var(--border2);padding:14px;background:var(--bg2)">
           <div style="height:100%;border-radius:calc(var(--r-card) - 14px);background:linear-gradient(140deg,#dbe7f5,#b9cbe4)"></div>
         </div>
         <div style="margin-top:10px">outer 22px \u2212 padding 14px<br/>= inner 8px \u2014 too sharp, avoid</div>
       </div>
     </div>`,
};
