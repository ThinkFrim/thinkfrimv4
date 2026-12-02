'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { MenuIcon, SendIcon } from './Icons';
import { nav } from '@/lib/data';

/**
 * Two looks from the Figma file:
 *  - "home": compact Outfit links next to the logo with a sun underline on the active item.
 *  - "inner": large right-aligned Montserrat links ending in "Contact Us" + paper plane.
 */
export default function Navbar({ variant = 'inner' }: { variant?: 'home' | 'inner' }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) => {
    const base = href.split('#')[0];
    if (href.includes('#')) return false;
    return pathname === base || (base !== '/' && pathname.startsWith(base));
  };

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-ink/85 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className={`container-site flex items-center justify-between ${scrolled ? 'py-3' : 'py-5 lg:py-8'} transition-all`}>
        {variant === 'home' ? (
          <div className='flex items-center gap-14 xl:gap-24'>
            <Logo />
            <nav aria-label='Main' className='hidden items-center gap-4 font-outfit text-lg md:flex'>
              {nav.map((item) => {
                const active = isActive(item.href) || (pathname === '/' && item.label === 'About');
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`relative pb-2 transition-colors ${active ? 'font-semibold text-white' : 'text-white/75 hover:text-white'}`}
                  >
                    {item.label}
                    {active && <span className='absolute bottom-0 left-1/2 h-[3px] w-6 -translate-x-1/2 rounded-full bg-sun' />}
                  </Link>
                );
              })}
            </nav>
          </div>
        ) : (
          <>
            <Logo />
            <nav aria-label='Main' className='hidden items-center gap-10 font-montserrat text-2xl font-medium md:flex lg:gap-14 lg:text-[28px]'>
              {nav
                .filter((n) => n.label !== 'Contact')
                .map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`transition-colors hover:text-sun ${isActive(item.href) ? 'text-sun' : 'text-white'}`}
                  >
                    {item.label}
                  </Link>
                ))}
              <Link href='/contact' className={`group flex items-center gap-3 hover:text-sun ${isActive('/contact') ? 'text-sun' : ''}`}>
                Contact Us
                <SendIcon className='h-7 w-7 -rotate-12 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1' />
              </Link>
            </nav>
          </>
        )}

        <button
          type='button'
          onClick={() => setOpen((o) => !o)}
          className='grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 md:hidden'
          aria-expanded={open}
          aria-controls='mobile-menu'
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <MenuIcon open={open} />
        </button>
      </div>
    </header>

      {/* Mobile menu (outside the header: its backdrop-filter would trap a fixed child) */}
      <div
        id='mobile-menu'
        className={`fixed inset-0 z-40 overflow-y-auto bg-ink/95 backdrop-blur-lg transition-all duration-300 md:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav aria-label='Mobile' className='container-site flex flex-col gap-2 pb-10 pt-28'>
          {nav.map((item, i) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${i * 50}ms` : '0ms' }}
              className={`border-b border-white/10 py-4 font-poppins text-3xl font-semibold transition-all duration-300 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
              } ${isActive(item.href) ? 'text-sun' : 'text-white'}`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href='/contact'
            onClick={() => setOpen(false)}
            className='mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-sun px-6 py-4 font-poppins font-semibold text-ink'
          >
            Get In Touch
          </Link>
        </nav>
      </div>
    </>
  );
}
