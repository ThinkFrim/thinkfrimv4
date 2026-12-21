'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Logo from './Logo';
import { Chat } from './Icons';
import { nav } from '@/lib/data';

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [service, setService] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setOpen(false);
    const section = document.getElementById('services');
    if (!section) {
      setService(false);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setService(entry.isIntersecting), {
      rootMargin: '-10% 0px -40%',
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, [path]);
  const current = service ? '/#services' : path.startsWith('/projects') ? '/projects/' : path;
  return (
    <header
      className="top"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a')) setOpen(false);
        }}
      >
        <Logo />
        <div className="bar-actions">
          <Link href="/contact/" className="button talk">
            Let’s talk <Chat />
          </Link>
          <button
            type="button"
            ref={trigger}
            className="menu"
            aria-controls="primary"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <i />
            <i />
          </button>
        </div>
        <nav id="primary" aria-label="Main" className={open ? 'expanded' : ''}>
          {nav.map((item) => (
            <Link href={item.href} key={item.href} aria-current={current === item.href ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
