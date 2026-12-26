const COLORS = [
  ["--bg", "#ffffff / #0f0f0f"],
  ["--bg2", "#F1F6FF / #141B29"],
  ["--bg3", "#E6EFFF / #1B2538"],
  ["--surface", "#ffffff / #121722"],
  ["--text", "#141414 / #f5f5f5"],
  ["--btn-primary-bg", "#141414 / #E8F0FF"],
  ["--btn-primary-text", "#ffffff / #0B1220"],
  ["--muted", "#595959 / #a3a3a3"],
  ["--faint", "#687385 / #7c889c"],
  ["--border", "rgba(0,110,255,.09) / rgba(96,165,250,.14)"],
  ["--border-card-hover", "rgba(0,110,255,.19) / rgba(96,165,250,.26)"],
  ["--border2", "rgba(0,0,0,.12) / rgba(255,255,255,.15)"],
  ["--orange (accent, legacy name)", "#005cd6 / #5ca3ff"],
  ["--green", "#16a34a / #30d158"],
];

export default {
  title: "Tokens/Colors, Radii, Type",
  tags: ["autodocs"],
};

export const Colors = {
  render: () =>
    `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;max-width:760px">
       ${COLORS.map(
         ([name, value]) =>
           `<div>
              <div style="height:56px;border-radius:12px;border:1px solid var(--border2);background:var(${name.split(" ")[0]})"></div>
              <div style="font-family:var(--mono);font-size:11px;margin-top:6px">${name}<br/><span style="color:var(--muted)">${value}</span></div>
            </div>`,
       ).join("")}
     </div>`,
};

export const Radii = {
  render: () =>
    `<div style="display:flex;gap:22px;flex-wrap:wrap;font-family:var(--mono);font-size:11px;color:var(--muted)">
       ${[
         ["999px pill", "var(--r-pill)"],
         ["22px card", "var(--r-card)"],
         ["14px inner (legacy)", "var(--r-inner)"],
         ["8px xs", "var(--r-xs)"],
       ]
         .map(
           ([label, token]) =>
             `<div style="text-align:center"><div style="width:84px;height:64px;background:var(--bg3);border:1px solid var(--border2);border-radius:${token}"></div><div style="margin-top:8px">${label}</div></div>`,
         )
         .join("")}
     </div>`,
};

export const Type = {
  render: () =>
    `<div style="max-width:640px">
       <div style="font-size:clamp(40px,5.4vw,68px);font-weight:800;letter-spacing:-.03em;line-height:1.05">Hero title</div>
       <h2 class="rf-section-title" style="margin-top:18px">Section title</h2>
       <p style="font-size:16px;line-height:1.55;color:var(--muted);max-width:56ch;margin-top:10px">
         Body copy at 16px / 1.55 in muted token. Descriptions stay one idea per two lines.
       </p>
       <div style="font-family:var(--mono);font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--faint);margin-top:16px">
         Mono kicker \u00b7 Geist Mono
       </div>
     </div>`,
};
