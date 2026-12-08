/**
 * Generates original vector studio illustrations and packaging compositions
 * styled with thick wet-ink outlines, flat screenprint colors, and playful characters.
 */

const PALETTES = [
  { bg: '#242428', ink: '#141317', accent: '#A690BA', mid: '#D9CFE3' },
  { bg: '#A690BA', ink: '#1B1920', accent: '#36353D', mid: '#EDE7F2' },
  { bg: '#323139', ink: '#141317', accent: '#C3B0D4', mid: '#87729B' },
  { bg: '#574868', ink: '#17151B', accent: '#D5C9E0', mid: '#2B2A30' },
  { bg: '#B9A6CB', ink: '#1D1C22', accent: '#484552', mid: '#F0ECF5' },
  { bg: '#1D1D22', ink: '#0E0E11', accent: '#9B84B0', mid: '#CFCAD6' },
  { bg: '#413E49', ink: '#16151A', accent: '#C9B5D9', mid: '#EAE4F0' },
  { bg: '#8B75A1', ink: '#18161D', accent: '#28272D', mid: '#DFD7E8' },
];

function encodeSvg(svg) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    svg.replace(/\s+/g, ' ').trim()
  )}`;
}

function drawScene(kind, palette, label, subLabel) {
  const { bg, ink, accent, mid } = palette;
  const safeLabel = (label || 'JUICY').replace(/[<>&"]/g, '');
  const safeSub = (subLabel || '2026').replace(/[<>&"]/g, '');

  switch (kind % 10) {
    case 0: // Billboard / Campaign Key Art (800x500)
      return {
        vbW: 800,
        vbH: 500,
        content: `
          <rect width="800" height="500" fill="${mid}"/>
          <circle cx="660" cy="85" r="46" fill="${accent}"/>
          <rect x="65" y="70" width="670" height="295" rx="14" fill="${bg}" stroke="${ink}" stroke-width="10"/>
          <rect x="190" y="365" width="28" height="135" fill="${ink}"/>
          <rect x="582" y="365" width="28" height="135" fill="${ink}"/>
          <path d="M120 275 Q230 140 360 235 T620 185" stroke="${accent}" stroke-width="26" fill="none" stroke-linecap="round"/>
          <circle cx="535" cy="215" r="74" fill="${mid}" stroke="${ink}" stroke-width="9"/>
          <ellipse cx="513" cy="200" rx="11" ry="15" fill="${ink}"/>
          <ellipse cx="557" cy="200" rx="11" ry="15" fill="${ink}"/>
          <path d="M505 237 Q535 262 565 237" stroke="${ink}" stroke-width="9" fill="none" stroke-linecap="round"/>
          <text x="108" y="172" font-family="Barlow Semi Condensed, sans-serif" font-weight="900" font-size="60" fill="${ink}">${safeLabel.toUpperCase()}</text>
          <text x="112" y="325" font-family="Delicious Handrawn, cursive" font-size="34" fill="${ink}">${safeSub}</text>
        `,
      };

    case 1: // Soda Can / Beverage Character (600x600)
      return {
        vbW: 600,
        vbH: 600,
        content: `
          <rect width="600" height="600" fill="${bg}"/>
          <circle cx="120" cy="120" r="18" fill="${accent}"/><circle cx="490" cy="150" r="24" fill="${mid}"/>
          <circle cx="470" cy="460" r="16" fill="${accent}"/><circle cx="140" cy="430" r="26" fill="${mid}"/>
          <path d="M210 115 L390 115 L408 155 L408 470 L385 505 L215 505 L192 470 L192 155 Z" fill="${mid}" stroke="${ink}" stroke-width="12" stroke-linejoin="round"/>
          <ellipse cx="300" cy="115" rx="90" ry="18" fill="${accent}" stroke="${ink}" stroke-width="10"/>
          <path d="M192 250 Q300 225 408 250 L408 395 Q300 420 192 395 Z" fill="${accent}" stroke="${ink}" stroke-width="10"/>
          <circle cx="268" cy="308" r="22" fill="${mid}" stroke="${ink}" stroke-width="8"/>
          <circle cx="332" cy="308" r="22" fill="${mid}" stroke="${ink}" stroke-width="8"/>
          <circle cx="272" cy="310" r="8" fill="${ink}"/><circle cx="328" cy="310" r="8" fill="${ink}"/>
          <path d="M255 358 Q300 390 345 358 Z" fill="${ink}"/>
          <text x="300" y="216" text-anchor="middle" font-family="Barlow Semi Condensed, sans-serif" font-weight="900" font-size="36" fill="${ink}">${safeLabel.toUpperCase()}</text>
        `,
      };

    case 2: // Monster Mascot Portrait (600x600)
      return {
        vbW: 600,
        vbH: 600,
        content: `
          <rect width="600" height="600" fill="${mid}"/>
          <path d="M60 540 C60 220, 150 90, 300 90 C450 90, 540 220, 540 540 Z" fill="${bg}" stroke="${ink}" stroke-width="14" stroke-linejoin="round"/>
          <path d="M165 110 L130 40 L225 90 M435 110 L470 40 L375 90" fill="${accent}" stroke="${ink}" stroke-width="12" stroke-linejoin="round"/>
          <ellipse cx="230" cy="255" rx="44" ry="52" fill="#FFFFFF" stroke="${ink}" stroke-width="10"/>
          <ellipse cx="370" cy="255" rx="44" ry="52" fill="#FFFFFF" stroke="${ink}" stroke-width="10"/>
          <circle cx="242" cy="260" r="18" fill="${ink}"/><circle cx="358" cy="260" r="18" fill="${ink}"/>
          <path d="M180 355 Q300 435 420 355 Q385 470 300 470 Q215 470 180 355 Z" fill="${ink}"/>
          <path d="M225 368 L245 402 L265 375 M335 375 L355 402 L375 368" fill="#FFFFFF"/>
          <text x="300" y="520" text-anchor="middle" font-family="Barlow Semi Condensed, sans-serif" font-weight="900" font-size="32" fill="${ink}">${safeLabel.toUpperCase()}</text>
        `,
      };

    case 3: // Packaging Box & Aluminum Tray Mockup (600x600)
      return {
        vbW: 600,
        vbH: 600,
        content: `
          <rect width="600" height="600" fill="${bg}"/>
          <rect x="85" y="135" width="430" height="330" rx="42" fill="${mid}" stroke="${ink}" stroke-width="12"/>
          <rect x="115" y="165" width="370" height="270" rx="26" fill="${accent}" stroke="${ink}" stroke-width="8"/>
          <circle cx="300" cy="282" r="92" fill="${bg}" stroke="${ink}" stroke-width="10"/>
          <path d="M250 262 Q270 242 288 262 M312 262 Q330 242 350 262" stroke="${ink}" stroke-width="9" fill="none" stroke-linecap="round"/>
          <path d="M255 312 C280 342, 320 342, 345 312" stroke="${ink}" stroke-width="10" fill="none" stroke-linecap="round"/>
          <text x="300" y="416" text-anchor="middle" font-family="Barlow Semi Condensed, sans-serif" font-weight="900" font-size="30" fill="${ink}">${safeLabel.toUpperCase()}</text>
        `,
      };

    case 4: // Editorial Zine / Poster Cover (500x680)
      return {
        vbW: 500,
        vbH: 680,
        content: `
          <rect width="500" height="680" fill="${ink}"/>
          <rect x="28" y="28" width="444" height="624" rx="18" fill="${bg}"/>
          <path d="M28 240 Q250 180 472 260 L472 652 L28 652 Z" fill="${accent}" stroke="${ink}" stroke-width="10"/>
          <circle cx="250" cy="370" r="115" fill="${mid}" stroke="${ink}" stroke-width="12"/>
          <path d="M185 345 L230 355 L185 368 M315 345 L270 355 L315 368" stroke="${ink}" stroke-width="10" fill="none" stroke-linecap="round"/>
          <path d="M205 415 Q250 458 295 415" stroke="${ink}" stroke-width="10" fill="none" stroke-linecap="round"/>
          <text x="58" y="135" font-family="Barlow Semi Condensed, sans-serif" font-weight="900" font-size="78" fill="${ink}">${safeLabel.slice(0, 7).toUpperCase()}</text>
          <text x="60" y="185" font-family="Delicious Handrawn, cursive" font-size="34" fill="${ink}">[ ${safeSub} ]</text>
        `,
      };

    case 5: // Howling Wolf / Creature Sticker Sheet (600x600)
      return {
        vbW: 600,
        vbH: 600,
        content: `
          <rect width="600" height="600" fill="${accent}"/>
          <path d="M120 490 L165 200 L145 95 L235 165 L355 150 L425 85 L440 215 L495 310 L425 365 L470 490 Z" fill="${bg}" stroke="${ink}" stroke-width="14" stroke-linejoin="round"/>
          <circle cx="275" cy="245" r="22" fill="${mid}" stroke="${ink}" stroke-width="8"/>
          <circle cx="365" cy="235" r="22" fill="${mid}" stroke="${ink}" stroke-width="8"/>
          <circle cx="280" cy="245" r="8" fill="${ink}"/><circle cx="360" cy="235" r="8" fill="${ink}"/>
          <path d="M285 320 Q335 280 390 325 Q355 385 285 320 Z" fill="${ink}"/>
          <path d="M298 326 L312 346 L326 324 M346 324 L360 346 L372 326" fill="#FFFFFF"/>
          <circle cx="115" cy="120" r="36" fill="${mid}" stroke="${ink}" stroke-width="8"/>
          <text x="115" y="130" text-anchor="middle" font-family="Barlow Semi Condensed, sans-serif" font-weight="900" font-size="24" fill="${ink}">AWO</text>
        `,
      };

    case 6: // Skate / Apparel Merch Drop (600x600)
      return {
        vbW: 600,
        vbH: 600,
        content: `
          <rect width="600" height="600" fill="${mid}"/>
          <rect x="200" y="45" width="200" height="510" rx="100" fill="${bg}" stroke="${ink}" stroke-width="14"/>
          <path d="M200 220 L400 180 L400 320 L200 360 Z" fill="${accent}" stroke="${ink}" stroke-width="10"/>
          <circle cx="300" cy="270" r="54" fill="${mid}" stroke="${ink}" stroke-width="10"/>
          <circle cx="282" cy="260" r="7" fill="${ink}"/><circle cx="318" cy="260" r="7" fill="${ink}"/>
          <path d="M276 286 Q300 306 324 286" stroke="${ink}" stroke-width="8" fill="none" stroke-linecap="round"/>
          <circle cx="245" cy="145" r="14" fill="${ink}"/><circle cx="355" cy="145" r="14" fill="${ink}"/>
          <circle cx="245" cy="455" r="14" fill="${ink}"/><circle cx="355" cy="455" r="14" fill="${ink}"/>
        `,
      };

    case 7: // Dripping Ice Cream / Food Mascot (600x600)
      return {
        vbW: 600,
        vbH: 600,
        content: `
          <rect width="600" height="600" fill="${bg}"/>
          <path d="M225 320 L375 320 L300 530 Z" fill="${accent}" stroke="${ink}" stroke-width="12" stroke-linejoin="round"/>
          <path d="M170 300 C150 215, 220 120, 300 120 C380 120, 450 215, 430 300 C420 345, 390 320, 375 355 C360 390, 330 325, 300 345 C270 365, 240 315, 215 350 C190 385, 180 345, 170 300 Z" fill="${mid}" stroke="${ink}" stroke-width="12"/>
          <ellipse cx="265" cy="235" rx="14" ry="22" fill="${ink}"/><ellipse cx="335" cy="235" rx="14" ry="22" fill="${ink}"/>
          <path d="M265 280 Q300 305 335 280" stroke="${ink}" stroke-width="10" fill="none" stroke-linecap="round"/>
          <circle cx="300" cy="100" r="24" fill="${accent}" stroke="${ink}" stroke-width="9"/>
        `,
      };

    case 8: // Typography & Scribble Study (600x600)
      return {
        vbW: 600,
        vbH: 600,
        content: `
          <rect width="600" height="600" fill="${ink}"/>
          <rect x="34" y="34" width="532" height="532" rx="28" fill="${mid}"/>
          <text x="65" y="210" font-family="Barlow Semi Condensed, sans-serif" font-weight="900" font-size="140" fill="${ink}">${safeLabel.slice(0, 5).toUpperCase()}</text>
          <path d="M60 320 C160 250, 260 400, 360 310 C430 250, 490 340, 540 295" stroke="${accent}" stroke-width="26" fill="none" stroke-linecap="round"/>
          <circle cx="455" cy="445" r="78" fill="${bg}" stroke="${ink}" stroke-width="10"/>
          <path d="M425 435 L445 435 M465 435 L485 435 M430 468 Q455 488 480 468" stroke="${ink}" stroke-width="8" stroke-linecap="round" fill="none"/>
        `,
      };

    default: // Motion Keyframe / Comic Panel (600x600)
      return {
        vbW: 600,
        vbH: 600,
        content: `
          <rect width="600" height="600" fill="${accent}"/>
          <rect x="44" y="44" width="245" height="245" rx="18" fill="${bg}" stroke="${ink}" stroke-width="10"/>
          <rect x="311" y="44" width="245" height="245" rx="18" fill="${mid}" stroke="${ink}" stroke-width="10"/>
          <rect x="44" y="311" width="512" height="245" rx="18" fill="${mid}" stroke="${ink}" stroke-width="10"/>
          <circle cx="166" cy="166" r="64" fill="${mid}" stroke="${ink}" stroke-width="10"/>
          <path d="M370 166 L435 110 L495 166 L435 222 Z" fill="${bg}" stroke="${ink}" stroke-width="10"/>
          <text x="300" y="455" text-anchor="middle" font-family="Barlow Semi Condensed, sans-serif" font-weight="900" font-size="72" fill="${ink}">${safeLabel.toUpperCase()}</text>
        `,
      };
  }
}

export function createStudioArtUri({
  kind = 0,
  paletteIndex = 0,
  label = 'JUICY',
  subLabel = '2026',
  aspect = 'square',
}) {
  const palette = PALETTES[paletteIndex % PALETTES.length];
  let targetW = 600;
  let targetH = 600;
  if (aspect === 'landscape') {
    targetW = 800;
    targetH = 500;
  } else if (aspect === 'portrait') {
    targetW = 500;
    targetH = 680;
  }

  const { vbW, vbH, content } = drawScene(kind, palette, label, subLabel);

  // Nested <svg> with preserveAspectRatio="xMidYMid slice" guarantees full-bleed cover with zero gaps
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${targetW} ${targetH}"><svg x="0" y="0" width="${targetW}" height="${targetH}" viewBox="0 0 ${vbW} ${vbH}" preserveAspectRatio="xMidYMid slice">${content}</svg></svg>`;
  return encodeSvg(svg);
}
