// A small set of consistent line-art plate illustrations, standing in for
// photography. One shared plate/ring frame, with a simple centered motif
// per dish so the whole book feels hand-drawn and of a piece.

function plateIllustration(iconName, accent) {
  const colors = {
    terracotta: "#C1502E",
    forest: "#2F3B2C",
    gold: "#B8863B",
  };
  const stroke = colors[accent] || colors.terracotta;
  const motifs = {
    pasta: `
      <path d="M74 96c8-18 8-34-2-40s-24 4-22 18 20 18 30 6 4-30-10-34" />
      <circle cx="100" cy="70" r="3" fill="${stroke}" stroke="none"/>
      <circle cx="112" cy="86" r="2.5" fill="${stroke}" stroke="none"/>
      <path d="M60 118h80" stroke-dasharray="2 6"/>
    `,
    caesar: `
      <path d="M70 60c-4 24 2 48 30 56 28-8 34-32 30-56-14 10-46 10-60 0z" />
      <path d="M78 66c10 6 34 6 44 0" />
      <path d="M84 78c8 4 24 4 32 0" />
      <circle cx="100" cy="112" r="4" fill="${stroke}" stroke="none"/>
    `,
    fish: `
      <path d="M56 100c14-16 34-24 54-20-4 8-4 12 0 20-20 4-40-4-54-20-2 8-2 12 0 20z" />
      <circle cx="98" cy="92" r="2.5" fill="${stroke}" stroke="none"/>
      <path d="M112 82c8-6 16-6 22-2-4 8-4 10 0 16-6 4-14 4-22-2" />
    `,
    soup: `
      <path d="M58 92c0 20 18 32 42 32s42-12 42-32H58z" />
      <path d="M70 92c0-4 4-6 4-10s-4-6-4-10" />
      <path d="M92 92c0-4 4-6 4-10s-4-6-4-10" />
      <path d="M114 92c0-4 4-6 4-10s-4-6-4-10" />
      <path d="M64 92h72" />
    `,
    corn: `
      <path d="M100 50c14 0 22 24 22 46s-8 40-22 40-22-18-22-40 8-46 22-46z" />
      <path d="M84 62c10 4 22 4 32 0M80 76c12 5 28 5 40 0M78 90c13 5 31 5 44 0M80 104c11 5 26 5 40 0" />
    `,
    mole: `
      <path d="M62 100c0-22 18-36 38-36s38 14 38 36" />
      <path d="M62 100h76" />
      <path d="M78 100c2-10 10-16 22-16s20 6 22 16" />
      <circle cx="100" cy="80" r="2" fill="${stroke}" stroke="none"/>
    `,
    cactus: `
      <path d="M100 118V70c0-8 6-14 14-14M100 92c0-8-6-14-14-14M100 106V80" />
      <path d="M90 118h20" />
      <circle cx="100" cy="60" r="1.6" fill="${stroke}" stroke="none"/>
      <circle cx="118" cy="70" r="1.6" fill="${stroke}" stroke="none"/>
      <circle cx="88" cy="82" r="1.6" fill="${stroke}" stroke="none"/>
    `,
  };
  const motif = motifs[iconName] || motifs.pasta;
  return `
    <svg viewBox="0 0 200 200" class="dish-illustration" role="img" aria-hidden="true"
         xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="92" fill="none" stroke="${stroke}" stroke-width="1" opacity="0.35"/>
      <circle cx="100" cy="100" r="78" fill="none" stroke="${stroke}" stroke-width="1.5" opacity="0.6"/>
      <g fill="none" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        ${motif}
      </g>
    </svg>
  `;
}
