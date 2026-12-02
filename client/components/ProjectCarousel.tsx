'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { CircleArrow } from './Icons';
import type { Project } from '@/lib/data';

export default function ProjectCarousel({ items }: { items: Project[] }) {
  const track = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-card]');
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? el.clientWidth) + 32), behavior: 'smooth' });
  };

  return (
    <div>
      <div
        ref={track}
        className='-mx-5 flex snap-x snap-mandatory scroll-pl-5 gap-6 overflow-x-auto scroll-smooth px-5 pb-4 sm:scroll-pl-8 lg:scroll-pl-16 xl:scroll-pl-20 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:-mx-16 lg:gap-8 lg:px-16 xl:-mx-20 xl:px-20 [&::-webkit-scrollbar]:hidden'
        aria-label='Projects carousel'
      >
        {items.map((p) => (
          <article
            key={p.slug}
            data-card
            className='group relative aspect-[4/5] w-[86%] shrink-0 snap-start overflow-hidden rounded-[22px] bg-black sm:aspect-[16/10] sm:w-[78%] lg:w-[62%]'
          >
            <Image
              src={p.cover}
              alt={`${p.name} project preview`}
              fill
              sizes='(min-width:1024px) 60vw, 86vw'
              className='object-cover object-right opacity-80 transition duration-700 group-hover:scale-105'
            />
            <div className='absolute inset-0 bg-gradient-to-r from-black via-black/75 to-transparent' />
            <div className='relative flex h-full max-w-md flex-col justify-end p-6 sm:justify-center sm:p-10 lg:p-14'>
              <h3 className='font-poppins text-3xl font-semibold sm:text-4xl' style={{ color: p.accent }}>
                {p.name}
              </h3>
              <p className='mt-3 font-poppins text-base font-semibold leading-snug sm:text-lg'>{p.tagline}</p>
              <Link
                href={`/projects/${p.slug}`}
                className='mt-6 inline-flex w-fit rounded-md bg-sun px-4 py-2 font-poppins text-xs font-semibold uppercase text-ink transition hover:bg-white'
              >
                View Website
              </Link>
            </div>
          </article>
        ))}
      </div>
      <div className='mt-6 flex gap-4'>
        <button type='button' onClick={() => scroll(-1)} aria-label='Previous project' className='transition hover:scale-110'>
          <CircleArrow dir='left' />
        </button>
        <button type='button' onClick={() => scroll(1)} aria-label='Next project' className='transition hover:scale-110'>
          <CircleArrow dir='right' />
        </button>
      </div>
    </div>
  );
}
