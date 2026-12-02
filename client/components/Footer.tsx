import Link from 'next/link';
import Logo from './Logo';
import { site } from '@/lib/data';

export function PlaceholderNote() {
  return (
    <p className='mt-10 border-t border-white/10 pt-6 text-center font-outfit text-xs text-white/40'>
      Demo build — all names, clients, quotes, figures and contact details on this site are placeholders.
    </p>
  );
}

/** Home page footer (Figma: "Rectangle 70" block). */
export default function Footer() {
  return (
    <footer className='bg-ink-800 pb-8 pt-12 sm:pt-16'>
      <div className='container-site'>
        <div className='flex flex-col gap-10 md:flex-row md:items-start md:justify-between'>
          <div>
            <Logo />
            <p className='mt-3 font-outfit text-base text-white/85 sm:text-lg'>© Copyright ThinkFrim. All Rights Reserved</p>
          </div>
          <div className='grid grid-cols-2 gap-10 sm:gap-24 md:gap-28'>
            <div>
              <h2 className='font-poppins text-xl font-semibold sm:text-2xl'>Contact</h2>
              <a href={`mailto:${site.email}`} className='mt-2 block break-all font-outfit text-white/85 transition hover:text-sun sm:text-lg'>
                {site.email}
              </a>
            </div>
            <div>
              <h2 className='font-poppins text-xl font-semibold sm:text-2xl'>Socials</h2>
              <ul className='mt-2 space-y-1 font-outfit text-white/85 sm:text-lg'>
                {site.socials.slice(0, 3).map((s) => (
                  <li key={s.label}>
                    <Link href={s.href} className='transition hover:text-sun'>
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <PlaceholderNote />
      </div>
    </footer>
  );
}
