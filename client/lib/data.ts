// ---------------------------------------------------------------------------
// PLACEHOLDER CONTENT
// Every name, client, quote, number and contact detail below is invented demo
// copy. Replace it with real ThinkFrim content before launch.
// ---------------------------------------------------------------------------

export const site = {
  name: 'ThinkFrim',
  email: 'hello@thinkfrim.example',
  phone: '+1 (555) 014-2290',
  address: '00 Placeholder Street, Beirut',
  socials: [
    { label: 'Discord', href: '#' },
    { label: 'Instagram', href: '#' },
    { label: 'Twitter', href: '#' },
    { label: 'GitHub', href: '#' },
  ],
};

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Team', href: '/about#team' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

export type ServiceIcon = 'ux' | 'brand' | 'web';

export const services: { title: string; blurb: string; icon: ServiceIcon }[] = [
  { title: 'UI UX Design', blurb: 'Transforming ideas into intuitive interfaces', icon: 'ux' },
  { title: 'Brand Identity', blurb: 'We Make Your Brand Stand Out and Connect.', icon: 'brand' },
  {
    title: 'Web Development',
    blurb: 'Building Your Digital Future, Expert Web Development Solutions for a Seamless Online Journey.',
    icon: 'web',
  },
];

export type Project = {
  slug: string;
  name: string;
  client: string;
  tagline: string;
  summary: string;
  category: string;
  year: string;
  cover: string;
  photo: string;
  accent: string;
  roles: string[];
  intro: string;
  challenge: string;
  solution: string;
  highlight: { title: string; body: string };
  results: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: 'lumen-studio',
    name: 'LUMEN STUDIO',
    client: 'Lumen Studio (fictional)',
    tagline: 'Crafting Digital Experiences, Beyond Imagination.',
    summary: 'A moody, motion-rich portfolio site for an imaginary creative agency.',
    category: 'Web Design',
    year: '2025',
    cover: '/images/project-nova.webp',
    photo: '/images/photo-typing.webp',
    accent: '#6C7CF5',
    roles: ['Digital Strategy', 'UX/UI Design', 'Web Development'],
    intro:
      'Lumen Studio is a made-up creative collective used here as sample content. The brief: replace a static portfolio with an immersive site that feels as bold as the work it shows — without slowing down on mobile.',
    challenge:
      'Their old site buried the best work three clicks deep, loaded in over six seconds and looked nothing like the studio in person. New leads were bouncing before they saw a single case study.',
    solution:
      'We rebuilt the experience around a single scrolling showcase, art-directed every project page and shipped a lightweight Next.js front end with image streaming and subtle motion.',
    highlight: {
      title: 'BRANDING LUMEN',
      body: 'A refreshed wordmark, a cobalt-and-ink palette and a type system built for big, confident headlines across web and social.',
    },
    results: [
      { value: '3.4×', label: 'more enquiries (sample)' },
      { value: '1.1s', label: 'median load time (sample)' },
      { value: '62%', label: 'lower bounce rate (sample)' },
    ],
  },
  {
    slug: 'ledgerly',
    name: 'LEDGERLY',
    client: 'Ledgerly Inc. (fictional)',
    tagline: 'Your ultimate companion in the journey towards business success.',
    summary: 'A clean analytics dashboard for a pretend fintech start-up.',
    category: 'SaaS Product',
    year: '2025',
    cover: '/images/project-ledger.webp',
    photo: '/images/photo-coder.webp',
    accent: '#22C3A6',
    roles: ['Product Strategy', 'Dashboard Design', 'Front-end Build'],
    intro:
      'Ledgerly is an invented bookkeeping platform for small teams. They needed a dashboard that turns messy finance data into something a founder can read in ten seconds.',
    challenge:
      'Dozens of charts, no hierarchy and a sign-up flow with eleven steps. Trial users rarely made it to the first report.',
    solution:
      'We distilled the product to four key metrics, designed a calm dark UI with clear status colours and cut onboarding to three steps with sensible defaults.',
    highlight: {
      title: 'DESIGN SYSTEM',
      body: 'Forty reusable components, accessible colour tokens and chart guidelines so the in-house team can keep shipping consistently.',
    },
    results: [
      { value: '+48%', label: 'trial-to-paid (sample)' },
      { value: '3', label: 'onboarding steps (sample)' },
      { value: '4.8/5', label: 'user rating (sample)' },
    ],
  },
  {
    slug: 'cedar-and-salt',
    name: 'CEDAR & SALT',
    client: 'Cedar & Salt Kitchen (fictional)',
    tagline: 'Delicious Speaks For Itself',
    summary: 'Brand identity and ordering site for a fictional Mediterranean kitchen.',
    category: 'Branding',
    year: '2024',
    cover: '/images/photo-stationery.webp',
    photo: '/images/photo-brandbook.webp',
    accent: '#F9A43F',
    roles: ['Brand Identity', 'Packaging', 'Web Development'],
    intro:
      'Cedar & Salt is a sample restaurant brand. The owners wanted an identity that felt handmade yet premium, plus a site that makes ordering effortless.',
    challenge: 'A generic logo, inconsistent menus across platforms and no way to order directly.',
    solution:
      'A warm, hand-drawn mark, a recipe-card style menu system and a fast ordering flow integrated with their (imaginary) kitchen display.',
    highlight: {
      title: 'PACKAGING',
      body: 'Takeaway boxes, stickers and bags that carry the brand home — designed to be photographed and shared.',
    },
    results: [
      { value: '27%', label: 'direct orders (sample)' },
      { value: '2 wks', label: 'to launch (sample)' },
      { value: '9k', label: 'new followers (sample)' },
    ],
  },
  {
    slug: 'harbor-realty',
    name: 'HARBOR REALTY',
    client: 'Harbor Realty Group (fictional)',
    tagline: 'Service. Integrity. Results.',
    summary: 'A listings platform for an invented coastal real-estate firm.',
    category: 'Web Platform',
    year: '2024',
    cover: '/images/photo-meeting.webp',
    photo: '/images/photo-desk.webp',
    accent: '#1FA6C9',
    roles: ['UX Research', 'UX/UI Design', 'Web Development'],
    intro: 'Harbor Realty is a placeholder agency used for this case study. They wanted to own their listings instead of relying on portals.',
    challenge: 'Listings lived in spreadsheets and third-party sites, with no consistent photography or search.',
    solution: 'A searchable listings site with map view, saved searches and a simple admin for agents to publish in minutes.',
    highlight: {
      title: 'AGENT TOOLS',
      body: 'An admin panel that lets agents upload, tag and publish a property from their phone at the viewing.',
    },
    results: [
      { value: '2.1×', label: 'more leads (sample)' },
      { value: '15 min', label: 'to publish a listing (sample)' },
      { value: '94', label: 'Lighthouse score (sample)' },
    ],
  },
  {
    slug: 'bulb',
    name: 'BULB',
    client: 'Bulb Portfolios (fictional)',
    tagline: 'Digital Portfolios For All',
    summary: 'A no-code portfolio builder for an imaginary creator platform.',
    category: 'SaaS Product',
    year: '2023',
    cover: '/images/photo-studio.webp',
    photo: '/images/photo-coder.webp',
    accent: '#EF5350',
    roles: ['Digital Strategy', 'UX/UI Design', 'Web Development'],
    intro: 'Bulb is a sample start-up helping students publish a portfolio in an afternoon.',
    challenge: 'Templates looked dated and the editor was confusing on small screens.',
    solution: 'A mobile-first editor with drag-and-drop blocks and a set of modern, accessible templates.',
    highlight: {
      title: 'TEMPLATES',
      body: 'Twelve flexible starting points, each tuned for a different discipline — from photography to code.',
    },
    results: [
      { value: '18k', label: 'portfolios built (sample)' },
      { value: '41%', label: 'mobile edits (sample)' },
      { value: '4.7/5', label: 'app rating (sample)' },
    ],
  },
];

export const team = [
  { name: 'Alex Placeholder', role: 'Founder & Creative Director', initials: 'AP', color: '#F9A43F' },
  { name: 'Jordan Sample', role: 'Lead Product Designer', initials: 'JS', color: '#6C7CF5' },
  { name: 'Sam Example', role: 'Senior Full-stack Developer', initials: 'SE', color: '#1FA6C9' },
  { name: 'Riley Demo', role: 'Brand Strategist', initials: 'RD', color: '#EF5350' },
];

export const testimonials = [
  {
    quote:
      'ThinkFrim turned a vague idea into a site our customers actually enjoy using. Launch day was the calmest we have ever had.',
    name: 'Morgan Fictional',
    role: 'CEO, Lumen Studio (sample client)',
  },
  {
    quote: 'Clear process, sharp design and they shipped a week early. Our trial conversions jumped within the first month.',
    name: 'Casey Notreal',
    role: 'Head of Product, Ledgerly (sample client)',
  },
  {
    quote: 'They understood our brand better than we did. The new identity finally feels like us.',
    name: 'Taylor Madeup',
    role: 'Owner, Cedar & Salt (sample client)',
  },
];

export const stats = [
  { value: '120+', label: 'Projects shipped' },
  { value: '8', label: 'Years in business' },
  { value: '30+', label: 'Happy clients' },
  { value: '12', label: 'Countries served' },
];

export const projectTypes = ['UI\\UX', 'Mobile Dev', 'Saas Project', 'Web Dev'];
