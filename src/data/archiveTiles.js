import { createStudioArtUri } from '../assets/studioArt';
import hotLabelsPhoto from '../assets/illustrations/hot-labels-art.jpg';

const TITLES = [
  'CRUMB', 'FIZZ POP', 'INK BLOT', 'CHILI BEAST', 'OWL EYES', 'SOFT DRIP',
  'CAN STACK', 'NOODLE', 'TAPE DECK', 'SNACK PACK', 'WOLF HOWL', 'DAY DREAM',
  'PAPER BIRD', 'SKULL CAP', 'MIGHTY MOUTH', 'CRATE KID', 'ZINE 04', 'MELT',
  'GUMDROP', 'SUNNY', 'FIZZLE', 'SCRIBBLE', 'JUICY 09', 'FOAM HEAD',
];

// Aspect ratios matching reference unzoomed tiles (~56px to ~134px wide at 100px tall)
const ASPECT_SPECS = [
  { aspect: 'portrait', ratio: 0.78 },
  { aspect: 'square', ratio: 1.0 },
  { aspect: 'landscape', ratio: 1.32 },
  { aspect: 'portrait', ratio: 0.68 },
  { aspect: 'square', ratio: 0.94 },
  { aspect: 'landscape', ratio: 1.24 },
];

export const ARCHIVE_COLS = 12;
export const ARCHIVE_ROWS = 10;

// Build 120 unique tiles; center tile (col 6, row 5 => index 66) is CRUMB matching reference spotlight
export const ARCHIVE_TILES = Array.from(
  { length: ARCHIVE_COLS * ARCHIVE_ROWS },
  (_, index) => {
    const col = index % ARCHIVE_COLS;
    const row = Math.floor(index / ARCHIVE_COLS);
    const isCenterSpotlight = row === 5 && col === 6;

    if (isCenterSpotlight) {
      return {
        id: `tile-${index}`,
        index,
        col,
        row,
        title: 'CRUMB',
        ratio: 0.8, // 414x518 spotlight proportion
        src: createStudioArtUri({
          kind: 4,
          paletteIndex: 2,
          label: 'CRUMB',
          subLabel: 'ISSUE 01',
          aspect: 'portrait',
        }),
        isInitialSpotlight: true,
      };
    }

    const spec = ASPECT_SPECS[index % ASPECT_SPECS.length];
    const title = TITLES[(index * 7 + row) % TITLES.length];
    const usePhoto = index % 19 === 5;

    return {
      id: `tile-${index}`,
      index,
      col,
      row,
      title,
      ratio: usePhoto ? 1.0 : spec.ratio,
      src: usePhoto
        ? hotLabelsPhoto
        : createStudioArtUri({
            kind: (index + row * 3) % 10,
            paletteIndex: (index * 3 + col) % 8,
            label: title,
            subLabel: `#${String(index + 1).padStart(3, '0')}`,
            aspect: spec.aspect,
          }),
      isInitialSpotlight: false,
    };
  }
);
