import { createStudioArtUri } from '../assets/studioArt';
import hotLabelsPhoto from '../assets/illustrations/hot-labels-art.jpg';

const RAW_PROJECTS = [
  {
    slug: 'mondo-fizz',
    name: 'Mondo Fizz',
    client: 'Mondo',
    year: '2026',
    heroAspect: 'landscape',
    paletteStart: 1,
    sceneStart: 0,
    paragraphs: [
      'Mondo came to us with a new line of fruit sodas and a problem most drinks brands have: everything looks the same on a shelf. We built the identity around the moment the can is opened, and let that fizz become the graphic language.',
      'Each flavour gets its own character drawn in thick ink, with bubbles carrying the colour instead of labels. The system had to survive print, cans, and a ten second ad, so the drawings stay simple enough to read at thumbnail size.',
      'The result is a range that looks like it was made by the same hand, while every can still feels like its own small event.',
    ],
    deliverables: [
      'Illustration',
      'Packaging & Label Art',
      'Character Design',
      'Art Direction',
    ],
  },
  {
    slug: 'can-club',
    name: 'Can Club',
    client: 'Mondo',
    year: '2026',
    heroAspect: 'portrait',
    paletteStart: 0,
    sceneStart: 1,
    paragraphs: [
      'Can Club is Mondo’s monthly subscription, a box of drinks that changes flavour every few weeks. It needed a look flexible enough to host a new cast of characters every month without losing its own identity.',
      'We designed the boxes as a series of covers, each one a flat two colour scene with a single hero illustration and a number running along the spine. The typography stays constant so the artwork can do the changing.',
      'Subscribers keep the boxes, which was never the brief but is the nicest result we could have hoped for.',
    ],
    deliverables: [
      'Packaging & Label Art',
      'Illustration',
      'Character Design',
      'Campaign Key Art',
    ],
  },
  {
    slug: 'fly-high',
    name: 'Fly High',
    client: 'Paper Plane',
    year: '2026',
    heroAspect: 'landscape',
    paletteStart: 3,
    sceneStart: 4,
    paragraphs: [
      'Paper Plane needed an overarching campaign world for a seasonal print drop celebrating independent comics and zines. Everything started as loose marker thumbnails pinned across the studio wall.',
      'We developed a troupe of soaring characters and folded-paper motifs rendered in bold two-tone screenprint ink, keeping edges deliberately raw and full of motion.',
      'The visuals scaled from pocket stickers to full storefront window murals across three partner bookshops.',
    ],
    deliverables: [
      'Campaign Key Art',
      'Illustration',
      'Murals & Windows',
      'Type & Lettering',
    ],
  },
  {
    slug: 'paper-cuts',
    name: 'Paper Cuts',
    client: 'Paper Plane',
    year: '2026',
    heroAspect: 'portrait',
    paletteStart: 6,
    sceneStart: 8,
    paragraphs: [
      'Paper Cuts is an anthology series edited by Paper Plane, spotlighting short-form experimental storytelling. The brief called for covers that felt tactile and slightly mischievous.',
      'Using cut-paper silhouettes layered with wet brush lettering, we built an interlocking grid system where every issue reveals a hidden character interaction on the back cover.',
      'Each print run sold out in its opening weekend, setting the visual template for future volumes.',
    ],
    deliverables: [
      'Editorial & Covers',
      'Illustration',
      'Type & Lettering',
    ],
  },
  {
    slug: 'scorch-test',
    name: 'Scorch Test',
    client: 'Night School',
    year: '2026',
    heroAspect: 'landscape',
    paletteStart: 2,
    sceneStart: 5,
    paragraphs: [
      'Scorch Test began as a late-night animation bumper for Night School’s annual film showcase. They wanted something loud, fast, and unmistakably hand-drawn.',
      'We drew frame-by-frame character loops on heavy paper before pushing them through high-contrast color separations and grainy kinetic type.',
      'The ten-second opener kicked off every screening and spawned a run of limited screenprinted posters.',
    ],
    deliverables: [
      'Motion & Animation',
      'Storyboards',
      'Character Design',
    ],
  },
  {
    slug: 'hot-labels',
    name: 'Hot Labels',
    client: 'Hot Sauce Co.',
    year: '2026',
    heroAspect: 'square',
    paletteStart: 2,
    sceneStart: 2,
    customHeroImage: hotLabelsPhoto,
    paragraphs: [
      'Hot Sauce Co. wanted to retire their generic farm-stand bottles in favour of something that screamed off the table at first glance. Heat level needed to read like personality.',
      'We illustrated a rogue’s gallery of pepper beasts—each escalating in expression, eyebrow tension, and sweat drops as the Scoville scale climbs.',
      'Printed on textured uncoated stock, the labels hold up to kitchen spills while giving every bottle a face.',
    ],
    deliverables: [
      'Packaging & Label Art',
      'Brand Mascots',
      'Illustration',
    ],
  },
  {
    slug: 'foam-party',
    name: 'Foam Party',
    client: 'Studio Foam',
    year: '2026',
    heroAspect: 'landscape',
    paletteStart: 7,
    sceneStart: 2,
    paragraphs: [
      'Studio Foam approached us for an identity refresh around their tactile acoustic panels and spatial installations. Rather than sterile architectural renders, we leaned into bouncy character energy.',
      'Soft, puffy ink blobs and playful eyes inhabit the studio’s lookbooks, sample kits, and tote bags, turning technical spec sheets into collectible objects.',
      'The playful direction helped bridge industrial design buyers with creative agency interiors.',
    ],
    deliverables: [
      'Brand Mascots',
      'Illustration',
      'Merch & Apparel',
    ],
  },
  {
    slug: 'bubble-wrap',
    name: 'Bubble Wrap',
    client: 'Studio Foam',
    year: '2026',
    heroAspect: 'portrait',
    paletteStart: 4,
    sceneStart: 3,
    paragraphs: [
      'Created for Studio Foam’s pop-up exhibition, Bubble Wrap explores how packaging protection can double as an interactive artwork.',
      'We illustrated oversized protective sleeves and inflated character graphics that wrapped physical pillars and shipping crates throughout the venue.',
      'Visitors left with custom-stamped wrapping sheets doubling as exhibition posters.',
    ],
    deliverables: [
      'Murals & Windows',
      'Campaign Key Art',
      'Packaging & Label Art',
    ],
  },
  {
    slug: 'night-owl',
    name: 'Night Owl',
    client: 'Night School',
    year: '2026',
    heroAspect: 'portrait',
    paletteStart: 1,
    sceneStart: 5,
    paragraphs: [
      'Night Owl is Night School’s after-hours lecture and workshop program for working illustrators and animators. The identity needed to feel welcoming at 9 PM on a rainy Tuesday.',
      'A wide-eyed nocturnal mascot anchors all posters, lanyards, and motion title cards, rendered in electric cobalt and acid yellow ink.',
      'The character quickly became the unofficial badge for regulars across every term.',
    ],
    deliverables: [
      'Character Design',
      'Editorial & Covers',
      'Motion & Animation',
    ],
  },
  {
    slug: 'late-class',
    name: 'Late Class',
    client: 'Night School',
    year: '2026',
    heroAspect: 'landscape',
    paletteStart: 5,
    sceneStart: 9,
    paragraphs: [
      'For Late Class, Night School wanted a semester-long zine and sticker pack given to every student on day one.',
      'We packed 32 pages with rough ink warmups, wonky margin doodles, and custom hand-drawn lettering that encouraged students to draw right over the spreads.',
      'The kit turned blank notebooks into shared visual diaries by the end of term.',
    ],
    deliverables: [
      'Editorial & Covers',
      'Type & Lettering',
      'Illustration',
    ],
  },
  {
    slug: 'big-bite',
    name: 'Big Bite',
    client: 'Bigmouth',
    year: '2026',
    heroAspect: 'landscape',
    paletteStart: 2,
    sceneStart: 3,
    paragraphs: [
      'Bigmouth opened a late-night burger counter and needed trays, wrappers, and bags that carried attitude without feeling corporate.',
      'We built a loud cast of grinning snack characters directly embossed onto aluminum trays and greaseproof paper wraps in punchy two-color ink.',
      'The packaging became an instant photo magnet across opening month.',
    ],
    deliverables: [
      'Packaging & Label Art',
      'Brand Mascots',
      'Art Direction',
    ],
  },
  {
    slug: 'mouth-full',
    name: 'Mouth Full',
    client: 'Bigmouth',
    year: '2026',
    heroAspect: 'portrait',
    paletteStart: 3,
    sceneStart: 6,
    paragraphs: [
      'Mouth Full was Bigmouth’s capsule merch collection—tees, caps, and enamel pins celebrating oversized appetite and bold comic linework.',
      'Every graphic was inked at oversized brush scale on cartridge paper so the halftone screens retained real bristle texture on heavy cotton garments.',
      'The drop cleared out online within forty-eight hours of launch.',
    ],
    deliverables: [
      'Merch & Apparel',
      'Illustration',
      'Type & Lettering',
    ],
  },
  {
    slug: 'box-fresh',
    name: 'Box Fresh',
    client: 'Cardboard',
    year: '2026',
    heroAspect: 'landscape',
    paletteStart: 0,
    sceneStart: 3,
    paragraphs: [
      'Cardboard builds sustainable shipping systems for independent makers, and wanted a campaign that celebrated the humble corrugated carton.',
      'We turned standard mailer boxes into expressive characters with fold-out ears, ink-stamped grins, and bold delivery instructions.',
      'The illustrations transformed routine unboxing into a memorable brand moment.',
    ],
    deliverables: [
      'Packaging & Label Art',
      'Character Design',
      'Campaign Key Art',
    ],
  },
  {
    slug: 'flat-pack',
    name: 'Flat Pack',
    client: 'Cardboard',
    year: '2026',
    heroAspect: 'portrait',
    paletteStart: 7,
    sceneStart: 9,
    paragraphs: [
      'Flat Pack is an instruction-manual-turned-poster series showing how Cardboard’s interlocking mailers fold together without tape.',
      'Instead of dry technical arrows, tiny ink characters demonstrate every crease, tuck, and tab in sequential comic panels.',
      'Customers routinely pin the fold guides straight onto their packing tables.',
    ],
    deliverables: [
      'Storyboards',
      'Illustration',
      'Packaging & Label Art',
    ],
  },
  {
    slug: 'soft-swirl',
    name: 'Soft Swirl',
    client: 'Soft Serve Social',
    year: '2026',
    heroAspect: 'portrait',
    paletteStart: 6,
    sceneStart: 7,
    paragraphs: [
      'Soft Serve Social needed a flagship mascot and storefront art package for their summer dessert pop-up.',
      'We illustrated a sneaker-wearing soft-serve character with dripping ink contours, paired with window decals and cup wraps in lilac and acid yellow.',
      'The character worked equally well as a giant sidewalk A-frame and a tiny loyalty stamp.',
    ],
    deliverables: [
      'Brand Mascots',
      'Murals & Windows',
      'Packaging & Label Art',
    ],
  },
  {
    slug: 'melt-down',
    name: 'Melt Down',
    client: 'Soft Serve Social',
    year: '2026',
    heroAspect: 'landscape',
    paletteStart: 4,
    sceneStart: 7,
    paragraphs: [
      'Melt Down extended Soft Serve Social’s summer series into short-form animated loops for social channels and in-store screens.',
      'Each loop plays with exaggerated squash-and-stretch physics as cones wobble, drip, and bounce back to a beat.',
      'The motion toolkit gave their small team dozens of modular looping assets.',
    ],
    deliverables: [
      'Motion & Animation',
      'Character Design',
      'Art Direction',
    ],
  },
  {
    slug: 'day-trip',
    name: 'Day Trip',
    client: 'Day Off Club',
    year: '2026',
    heroAspect: 'landscape',
    paletteStart: 3,
    sceneStart: 0,
    paragraphs: [
      'Day Off Club organizes weekend creative retreats and wanted an illustrated field guide and poster system for their coastal trips.',
      'We drew sun-drenched landscapes populated by goofy hikers, oversized backpacks, and hand-lettered route maps.',
      'Every attendee received a screenprinted bandana and pocket sketchbook featuring the artwork.',
    ],
    deliverables: [
      'Campaign Key Art',
      'Editorial & Covers',
      'Merch & Apparel',
    ],
  },
  {
    slug: 'off-duty',
    name: 'Off Duty',
    client: 'Day Off Club',
    year: '2026',
    heroAspect: 'portrait',
    paletteStart: 1,
    sceneStart: 6,
    paragraphs: [
      'Off Duty rounds out Day Off Club’s year with an apparel and sticker capsule built for slow Sundays.',
      'Loose brush characters lounge across embroidered patches, woven labels, and thick risograph postcards.',
      'The capsule cemented the club’s signature tongue-in-cheek visual voice.',
    ],
    deliverables: [
      'Merch & Apparel',
      'Illustration',
      'Brand Mascots',
    ],
  },
];

export const PROJECTS = RAW_PROJECTS.map((project, idx) => {
  const heroImage =
    project.customHeroImage ||
    createStudioArtUri({
      kind: project.sceneStart,
      paletteIndex: project.paletteStart,
      label: project.name,
      subLabel: project.client,
      aspect: project.heroAspect,
    });

  const galleryImages = [
    heroImage,
    createStudioArtUri({
      kind: project.sceneStart + 1,
      paletteIndex: project.paletteStart + 1,
      label: project.name,
      subLabel: '01 / STUDY',
      aspect: 'square',
    }),
    createStudioArtUri({
      kind: project.sceneStart + 2,
      paletteIndex: project.paletteStart + 2,
      label: project.client,
      subLabel: '02 / DETAIL',
      aspect: 'square',
    }),
    createStudioArtUri({
      kind: project.sceneStart + 3,
      paletteIndex: project.paletteStart + 3,
      label: project.name,
      subLabel: '03 / PRINT',
      aspect: 'square',
    }),
    createStudioArtUri({
      kind: project.sceneStart + 4,
      paletteIndex: project.paletteStart + 4,
      label: project.client,
      subLabel: '04 / ARCHIVE',
      aspect: 'square',
    }),
  ];

  const nextProject = RAW_PROJECTS[(idx + 1) % RAW_PROJECTS.length];

  return {
    ...project,
    galleryImages,
    nextSlug: nextProject.slug,
    nextName: nextProject.name,
    nextPreviewImage: createStudioArtUri({
      kind: nextProject.sceneStart,
      paletteIndex: nextProject.paletteStart,
      label: nextProject.name,
      subLabel: nextProject.client,
      aspect: 'landscape',
    }),
  };
});

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}
