'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight } from './Icons';
import type { Project } from '@/lib/data';

/** "Our Projects:" list + large preview from the Projects page design. */
export default function ProjectShowcase({ items }: { items: Project[] }) {
  const [active, setActive] = useState(0);
  const p = items[active];

  return (
    <div className='grid gap-10 lg:grid-cols-[360px_1fr] lg:gap-0'>
      <div className='lg:pr-0'>
        <h2 className='font-playfair text-3xl font-bold'>Our Projects:</h2>
        <ul className='mt-8 flex gap-6 overflow-x-auto pb-2 [scrollbar-width:none] lg:mt-14 lg:block lg:space-y-10 lg:overflow-visible [&::-webkit-scrollbar]:hidden'>
          {items.map((it, i) => {
            const on = i === active;
            return (
              <li key={it.slug} className='shrink-0'>
                <button
                  type='button'
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className='relative block w-full text-left'
                >
                  <span
                    className={`block font-montserrat text-xl font-extrabold transition-colors sm:text-[1.75rem] ${
                      on ? 'text-white' : 'text-white/30 hover:text-white/60'
                    }`}
                  >
                    {it.name}
                  </span>
                  <span className='mt-1 flex items-baseline gap-2'>
                    <span className='font-playfair text-xs text-white/40 lg:absolute lg:-left-8'>{String(i + 1).padStart(3, '0')}</span>
                    <span className={`font-montserrat text-xs font-semibold sm:text-sm ${on ? 'text-white/60' : 'text-white/25'}`}>
                      {it.tagline}
                    </span>
                  </span>
                  <span
                    className={`mt-4 block h-px bg-bronze transition-all duration-500 ${on ? 'w-full lg:w-[calc(100%+2rem)]' : 'w-0'}`}
                    aria-hidden
                  />
                </button>
              </li>
            );
          })}
        </ul>
        <Link
          href='/projects/lumen-studio'
          className='mt-12 hidden w-fit items-center gap-6 border-b border-bronze pb-4 font-montserrat text-sm font-bold tracking-[0.12em] text-bronze transition hover:text-sun lg:flex'
        >
          VIEW ALL PROJECTS <ArrowRight className='h-3 w-5' />
        </Link>
      </div>

      <div>
        <div className='relative aspect-[16/11] overflow-hidden bg-ink-700'>
          {items.map((it, i) => (
            <Image
              key={it.slug}
              src={it.photo}
              alt={`${it.name} — project imagery`}
              fill
              sizes='(min-width:1024px) 62vw, 100vw'
              className={`object-cover transition-all duration-700 ${i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
            />
          ))}
          <span className='absolute bottom-4 left-4 rounded-full bg-ink/70 px-3 py-1 font-montserrat text-xs backdrop-blur'>
            {p.category} · {p.year}
          </span>
        </div>
        <div className='mt-10 grid gap-8 font-montserrat sm:grid-cols-[auto_1fr] lg:grid-cols-[200px_1fr_auto] lg:items-start lg:pl-20'>
          <div>
            <h3 className='text-lg font-medium'>Our Role</h3>
            <ul className='mt-3 space-y-1 font-playfair text-sm text-white/45'>
              {p.roles.map((r) => (
                <li key={r}>- {r}</li>
              ))}
            </ul>
          </div>
          <p className='max-w-sm text-sm leading-relaxed text-white/90'>{p.summary} Sample copy — swap in the real project story.</p>
          <Link
            href={`/projects/${p.slug}`}
            className='inline-flex w-fit items-center gap-6 rounded-[18px] bg-bronze px-7 py-5 text-sm font-bold tracking-[0.12em] transition hover:-translate-y-0.5 hover:bg-sun hover:text-ink'
          >
            VIEW PROJECT <ArrowRight className='h-3 w-5' />
          </Link>
        </div>
      </div>
    </div>
  );
}
