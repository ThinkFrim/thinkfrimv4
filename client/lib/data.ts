export const site = {
  name: 'ThinkFrim',
  email: 'aramistamboulian961@gmail.com',
  github: 'https://github.com/ThinkFrim',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/projects/' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/about/' },
];

export const services = [
  {
    title: 'UI/UX design',
    blurb:
      'We map out how people move through your product, then turn the key screens into a clickable prototype you can test before development.',
    details: 'User flows, wireframes, prototypes and design systems',
  },
  {
    title: 'Brand identity',
    blurb:
      'We design your logo, choose type and color, and put them to work on the things your customers see, from a profile icon to a shopfront.',
    details: 'Art direction, logos, brand guidelines and packaging',
  },
  {
    title: 'Web development',
    blurb:
      'We build websites and web apps that work on a phone as well as a desktop. We also set up editing tools so your team can publish without calling a developer.',
    details: 'Marketing sites, e-commerce, dashboards and CMS integration',
  },
];
export const projectTypes = [...services.map((s) => s.title), 'Mobile apps', 'SaaS', 'Other'];

// Portfolio concepts from the original ThinkFrim v4 project. Keep the concept
// labels until there is approved client work to publish.
export type Project = {
  slug: string;
  name: string;
  category: string;
  year: string;
  cover: string;
  roles: string[];
  intro: string;
  challenge: string;
  solution: string;
  detail: string;
  accent: string;
  foreground: string;
  alt: string;
};

export const projects: Project[] = [
  {
    slug: 'lumen-studio',
    name: 'Lumen Studio',
    category: 'Web design',
    year: '2025',
    cover: '/images/lumen.webp',
    alt: 'Lumen wordmark over sunlit concrete architecture',
    roles: ['Digital strategy', 'UI/UX design', 'Web development'],
    intro: 'A portfolio that gives a creative studio’s architectural photography the whole screen.',
    challenge:
      'Visitors had to open a series of menus before they could see a building. The studio wanted to lead with the photography and let the details follow.',
    solution:
      'A continuous gallery puts each commission on the home page. Opening a photograph reveals the brief, team credits and a sequence of details, with a direct route into the next project.',
    detail:
      'The type takes its proportions from the building façades. A restrained palette keeps the focus on light, shadow and material.',
    accent: '#c6b29e',
    foreground: '#211a16',
  },
  {
    slug: 'ledgerly',
    name: 'Ledgerly',
    category: 'Product design',
    year: '2025',
    cover: '/images/ledgerly.webp',
    alt: 'Ledgerly balance and finance graph on a mobile screen',
    roles: ['Product strategy', 'Dashboard design', 'Front-end development'],
    intro:
      'A mobile finance dashboard that answers a founder’s first question. How much cash do we have today?',
    challenge:
      'Account balances, recent expenses and forecasts all competed for attention. A founder checking in between meetings needed a way to spot changes quickly.',
    solution:
      'The opening screen pairs a large balance with a trend line. A tap changes the date range, and the transaction list below explains each change.',
    detail:
      'Positive and negative figures always carry a sign as well as a color. Charts share the same labels across mobile and desktop.',
    accent: '#c9fb69',
    foreground: '#10170f',
  },
  {
    slug: 'cedar-and-salt',
    name: 'Cedar & Salt',
    category: 'Brand identity',
    year: '2024',
    cover: '/images/cedar.webp',
    alt: 'Olive green and cream takeaway boxes with a Cedar and Salt logo',
    roles: ['Brand identity', 'Packaging', 'Web development'],
    intro: 'A visual identity and ordering experience for a Mediterranean kitchen.',
    challenge:
      'A family placing an order on a phone and a guest carrying a takeaway box should recognize the same restaurant. The identity had to work at both sizes.',
    solution:
      'A compact cedar symbol fits on a tiny order sticker. The full two-line wordmark fills the lid of a box. On the menu, the same olive ink marks the current category and the checkout action.',
    detail: 'One ink color and natural paper carry the identity across boxes, bags and printed menus.',
    accent: '#f5dfb2',
    foreground: '#3a4006',
  },
  {
    slug: 'harbor-realty',
    name: 'Harbor Realty',
    category: 'Web development',
    year: '2024',
    cover: '/images/harbor.webp',
    alt: 'A hillside home and pool overlooking the Mediterranean at dusk',
    roles: ['UX research', 'UI/UX design', 'Web development'],
    intro: 'A coastal property directory designed around the way agents work between viewings.',
    challenge:
      'Agents recorded new properties in spreadsheets and stored photos separately. Finding the latest price or availability meant checking both before every call.',
    solution:
      'A single listing editor collects the location, price, photographs and availability. The same record powers the map and list views, so buyers can switch views without losing their filters.',
    detail: 'A buyer can compare floor area, bedrooms and parking before opening the complete photo gallery.',
    accent: '#b1d4f4',
    foreground: '#142938',
  },
  {
    slug: 'bulb',
    name: 'Bulb',
    category: 'Product design',
    year: '2023',
    cover: '/images/bulb.webp',
    alt: 'Bulb lettering on a violet flower against a pink backdrop',
    roles: ['Digital strategy', 'UI/UX design', 'Web development'],
    intro: 'A portfolio builder for students publishing their first collection of creative work.',
    challenge:
      'Starting from a blank canvas makes it hard to decide what to show. Students also needed to see how their pages would look on a recruiter’s phone.',
    solution:
      'An editor starts with one project and a short introduction. Creators can reorder image and text blocks, preview the mobile layout and publish when the first page feels complete.',
    detail:
      'Photography templates favor large images. Writing templates use narrower columns, generous spacing and a simple contents list.',
    accent: '#4821de',
    foreground: '#fbd2fa',
  },
];
