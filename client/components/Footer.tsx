'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { nav, site } from '@/lib/data';
import Logo from './Logo';
import { Chat } from './Icons';

export default function Footer() {
  const onContact = usePathname().startsWith('/contact');
  return (
    <footer className="wrap">
      {!onContact && (
        <section className="signoff row">
          <h2>
            Have a project in mind<span>?</span>
          </h2>
          <Link className="button primary" href="/contact/">
            Let’s talk <Chat />
          </Link>
        </section>
      )}
      <div className="footlinks">
        <Logo />
        <nav aria-label="Footer">
          {nav.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link href="/contact/">Contact</Link>
        </nav>
        <a href={site.github} rel="noreferrer" target="_blank">
          GitHub
        </a>
      </div>
      <div className="footnote">
        <span>© {new Date().getFullYear()} ThinkFrim</span>
        <a href={'mailto:' + site.email}>{site.email}</a>
      </div>
    </footer>
  );
}
