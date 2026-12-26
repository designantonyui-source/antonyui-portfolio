const MAILTO =
  "mailto:designantonyui@gmail.com?subject=Senior%20Product%20Designer%20role";

export default {
  title: "Components/Buttons",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Canonical pair: one solid primary (--btn-primary-bg: #141414 light / ice-white #E8F0FF dark) + one ice-blue secondary (--bg2 + 1px --border hairline). Text buttons carry no SVG icons. On the sky CTA band (.rf-cta-band--sky), secondary flips to frosted white.",
      },
    },
  },
};

export const Primary = {
  render: () => `<a class="rf-btn-primary" href="${MAILTO}">Let's talk</a>`,
};

export const WorkCardCTA = {
  name: "Work Card CTA (.rf-work-cta)",
  render: () => `<span class="rf-work-cta">Explore interactive case study</span>`,
};

export const SecondaryWhite = {
  name: "Secondary",
  render: () =>
    `<a class="rf-btn-soft" href="../assets/Anton-Bozhatarnyk-CV.pdf" download>Download CV</a>`,
};

export const PairInRow = {
  name: "Pair in .rf-actions row",
  render: () =>
    `<div class="rf-actions" style="margin-bottom:0">
       <a class="rf-btn-primary" href="${MAILTO}">Let's talk</a>
       <a class="rf-btn-soft" href="../assets/Anton-Bozhatarnyk-CV.pdf" download>Download CV</a>
       <a class="rf-btn-soft" href="https://www.linkedin.com/in/antonbozhatarnyk/" target="_blank" rel="noopener">LinkedIn</a>
     </div>`,
};

export const OnSkyBand = {
  name: "On sky CTA band (frosted white)",
  render: () =>
    `<div class="rf-cta-band rf-cta-band--sky" style="max-width:640px;padding:32px 28px">
       <div class="rf-actions" style="margin-top:0;margin-bottom:0">
         <a class="rf-btn-primary" href="${MAILTO}">Email me</a>
         <a class="rf-btn-soft" href="../assets/Anton-Bozhatarnyk-CV.pdf" download>Download CV</a>
         <a class="rf-btn-soft" href="https://www.linkedin.com/in/antonbozhatarnyk/" target="_blank" rel="noopener">LinkedIn</a>
       </div>
     </div>`,
};
