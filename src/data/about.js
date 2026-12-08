export const NAV_SECTIONS = [
  { id: 'home', label: 'Home', targetId: 'hero' },
  { id: 'about', label: 'About', targetId: 'about' },
  { id: 'academics', label: 'Academics', targetId: 'academics' },
  { id: 'works', label: 'Works', targetId: 'works' },
  { id: 'skills', label: 'Skills', targetId: 'skills' },
  { id: 'playground', label: 'Playground', targetId: 'playground' },
  { id: 'beyond-coding', label: 'Beyond Coding', targetId: 'beyond-coding' },
  { id: 'journey', label: 'My Journey', targetId: 'journey' },
  { id: 'exploring', label: 'Currently Exploring', targetId: 'exploring' },
  { id: 'achievements', label: 'Achievements', targetId: 'achievements' },
  { id: 'contact', label: 'Contact', targetId: 'contact' },
];

export const PERSONAL_IDENTITY = {
  fullName: 'Sreedharan V A',
  shortName: 'Sreedharan',
  roleLine: 'Developer | Creative Thinker | Lifelong Learner',
  tagline: 'Learning Everything. Building Anything.',
  supportingDescription:
    "I'm an aspiring developer and creative thinker exploring the endless possibilities of technology, design, and innovation.",
  pillars: [
    'Technology enthusiast who enjoys development',
    'Creative thinker drawn to design & visual storytelling',
    'Always curious and passionate about learning new things',
  ],
};

export const HERO_DATA = {
  name: PERSONAL_IDENTITY.fullName,
  identity: PERSONAL_IDENTITY.roleLine,
  headline: PERSONAL_IDENTITY.tagline,
  intro: PERSONAL_IDENTITY.supportingDescription,
  pillars: PERSONAL_IDENTITY.pillars,
  primaryCta: { label: 'Explore My Work', targetId: 'works' },
  secondaryCta: { label: 'Get In Touch', targetId: 'contact' },
};

export const ABOUT_DATA = {
  bracketTag: '[ about me ]',
  title: 'The Human Behind the Screen',
  lead: "I'm Sreedharan V A, a third-year Computer Science and Engineering student at SRM Institute of Science and Technology.",
  quickFacts: [
    { label: 'Focus', value: 'B.Tech CSE · 3rd Year' },
    { label: 'Campus', value: 'SRM Institute of Science & Tech' },
    { label: 'Mindset', value: 'Always Exploring & Building' },
  ],
  cards: [
    {
      bracket: '[ 01 / curiosity ]',
      title: 'Endless Curiosity',
      text: "I'm someone who has an endless curiosity for learning and exploring new things. I enjoy understanding how technology works, experimenting with different tools, and challenging myself to build things beyond what I already know.",
    },
    {
      bracket: '[ 02 / intersection ]',
      title: 'Code Meets Storytelling',
      text: 'My interests go beyond programming. I have a creative side that draws me towards UI/UX design, digital creativity, video editing, and visual storytelling. I love the intersection of technology and creativity, where code becomes a medium to bring imaginative ideas to life.',
    },
    {
      bracket: '[ 03 / craft ]',
      title: 'Technical Playground',
      text: "My technical interests include Java, C++, JavaScript, Python, HTML, CSS, and web development. I'm also exploring creative tools and technologies that help me build more engaging digital experiences.",
    },
    {
      bracket: '[ 04 / growth ]',
      title: 'Lifelong Learning',
      text: "I believe learning should never stop. Every new skill, experiment, mistake, and project is an opportunity to grow. I'm still discovering what I'm capable of, and that's the most exciting part of my journey.",
    },
  ],
  closingStatement: 'Curiosity drives me. Creativity inspires me. Code helps me create.',
};

export const PERSONALITY_DATA = {
  bracketTag: '[ personality ]',
  title: 'A Little More About Me',
  traits: [
    {
      id: 'p-1',
      code: '01',
      text: 'Curious about almost everything.',
      tilt: '-1.5deg',
    },
    {
      id: 'p-2',
      code: '02',
      text: 'Love experimenting with new technologies.',
      tilt: '1.2deg',
    },
    {
      id: 'p-3',
      code: '03',
      text: 'Enjoy creating visually interesting things.',
      tilt: '-1deg',
    },
    {
      id: 'p-4',
      code: '04',
      text: 'Interested in the intersection of design and development.',
      tilt: '1.4deg',
    },
    {
      id: 'p-5',
      code: '05',
      text: 'Believe that creativity has no boundaries.',
      tilt: '-1.2deg',
    },
    {
      id: 'p-6',
      code: '06',
      text: 'Always have something new I want to learn.',
      tilt: '1deg',
    },
  ],
};

export const CONTACT_INFO = {
  sectionTitle: "Let's Make Something!",
  headline: "Have an interesting idea? Let's turn it into something real.",
  email: 'your-email@example.com', // Placeholder — replace with your actual email
  isPlaceholderEmail: true,
  socials: [
    { label: 'GitHub', handle: '@your-github-username', url: 'https://github.com/', isPlaceholder: true },
    { label: 'LinkedIn', handle: 'in/your-linkedin-profile', url: 'https://linkedin.com/', isPlaceholder: true },
    { label: 'Instagram', handle: '@your-instagram-handle', url: 'https://instagram.com/', isPlaceholder: true },
  ],
};

export const FOOTER_DATA = {
  brand: PERSONAL_IDENTITY.fullName,
  tagline: 'Still Learning. Still Experimenting. Just Getting Started.',
  copyright: '© 2026 Sreedharan V A. All rights reserved.',
};
