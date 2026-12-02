type P = { className?: string };

export const DiscordIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg viewBox='0 0 24 24' fill='currentColor' className={className} aria-hidden>
    <path d='M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.6 1.3a18.4 18.4 0 0 0-5.6 0L8.6 3a19.7 19.7 0 0 0-4.9 1.4C.6 9 0 13.6.3 18.1a19.9 19.9 0 0 0 6 3l1.3-2.1a12.9 12.9 0 0 1-2-1l.5-.4a14.2 14.2 0 0 0 12 0l.5.4c-.6.4-1.3.7-2 1l1.3 2.1a19.8 19.8 0 0 0 6-3c.5-5.2-.8-9.7-3.6-13.7ZM8.5 15.3c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4Zm7 0c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4Z' />
  </svg>
);

export const InstagramIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' className={className} aria-hidden>
    <rect x='3' y='3' width='18' height='18' rx='5' />
    <circle cx='12' cy='12' r='4' />
    <circle cx='17.5' cy='6.5' r='1' fill='currentColor' stroke='none' />
  </svg>
);

export const GithubIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg viewBox='0 0 24 24' fill='currentColor' className={className} aria-hidden>
    <path d='M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z' />
  </svg>
);

export const SendIcon = ({ className = 'h-6 w-6' }: P) => (
  <svg viewBox='0 0 24 24' fill='currentColor' className={className} aria-hidden>
    <path d='M21.7 2.3a1 1 0 0 0-1.1-.2L2.6 9.6a1 1 0 0 0 0 1.9l7.1 2.7 2.7 7.1a1 1 0 0 0 1.9 0l7.5-18a1 1 0 0 0-.1-1Zm-8.2 15.1-1.8-4.6 4.8-4.8-6.2 3.4-4.6-1.8 13-5.4-5.2 13.2Z' />
  </svg>
);

export const ChatIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg viewBox='0 0 24 24' fill='currentColor' className={className} aria-hidden>
    <path d='M3 3h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8l-4 3v-3H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 4v2h8V7H6Zm13 2h2a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-1v3l-4-3h-6a2 2 0 0 1-2-2v-2h7a4 4 0 0 0 4-4V9Z' />
  </svg>
);

export const ArrowRight = ({ className = 'h-4 w-6' }: P) => (
  <svg viewBox='0 0 26 12' fill='none' stroke='currentColor' strokeWidth='1.6' className={className} aria-hidden>
    <path d='M0 6h24M19 1l5 5-5 5' />
  </svg>
);

export const ArrowLeft = ({ className = 'h-4 w-6' }: P) => (
  <svg viewBox='0 0 26 12' fill='none' stroke='currentColor' strokeWidth='1.6' className={className} aria-hidden>
    <path d='M26 6H2M7 1 2 6l5 5' />
  </svg>
);

export const CircleArrow = ({ dir, className = 'h-9 w-9' }: P & { dir: 'left' | 'right' }) => (
  <svg viewBox='0 0 36 36' className={className} aria-hidden>
    <circle cx='18' cy='18' r='18' fill='white' />
    <path
      d={dir === 'right' ? 'M10 18h12M17 12l6 6-6 6' : 'M26 18H14M19 12l-6 6 6 6'}
      fill='none'
      stroke='#0E0D17'
      strokeWidth='3'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);

export const PaperclipIcon = ({ className = 'h-4 w-4' }: P) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' className={className} aria-hidden>
    <path d='m21 11-8.5 8.5a5.5 5.5 0 0 1-7.8-7.8l9-9a3.7 3.7 0 0 1 5.2 5.2l-9 9a1.8 1.8 0 0 1-2.6-2.6l8.3-8.3' />
  </svg>
);

export const UxIcon = ({ className = 'h-12 w-12' }: P) => (
  <svg viewBox='0 0 48 48' fill='none' className={className} aria-hidden>
    <circle cx='24' cy='24' r='20' stroke='currentColor' strokeWidth='2.5' />
    <text x='24' y='29' textAnchor='middle' fontSize='14' fontWeight='700' fill='currentColor' fontFamily='sans-serif'>
      UX
    </text>
  </svg>
);

export const BrandIcon = ({ className = 'h-12 w-12' }: P) => (
  <svg viewBox='0 0 48 48' fill='currentColor' className={className} aria-hidden>
    <path d='M24 4l4.3 3.1 5.3-.2 1.6 5 4.3 3.1-1.6 5 1.6 5-4.3 3.1-1.6 5-5.3-.2L24 36l-4.3-3.1-5.3.2-1.6-5L8.5 25l1.6-5-1.6-5 4.3-3.1 1.6-5 5.3.2L24 4Z' />
    <path d='M16 34l-3 10 6-3 4 5 1-10m8-2 3 10-6-3-4 5-1-10' />
    <rect x='22.2' y='11' width='3.6' height='11' rx='1.8' fill='#232231' />
    <circle cx='24' cy='26.5' r='2.2' fill='#232231' />
  </svg>
);

export const WebIcon = ({ className = 'h-12 w-12' }: P) => (
  <svg viewBox='0 0 48 48' fill='none' stroke='currentColor' strokeWidth='3' className={className} aria-hidden>
    <rect x='6' y='9' width='36' height='24' rx='2.5' />
    <path d='M18 41h12M24 33v8' strokeLinecap='round' />
  </svg>
);

export const MenuIcon = ({ open, className = 'h-6 w-6' }: P & { open: boolean }) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' className={className} aria-hidden>
    {open ? <path d='M6 6l12 12M18 6 6 18' /> : <path d='M4 7h16M4 12h16M4 17h16' />}
  </svg>
);

export const ChevronDown = ({ className = 'h-10 w-16' }: P) => (
  <svg viewBox='0 0 64 40' fill='none' stroke='currentColor' strokeWidth='6' className={className} aria-hidden>
    <path d='M6 8l26 24L58 8' />
  </svg>
);
