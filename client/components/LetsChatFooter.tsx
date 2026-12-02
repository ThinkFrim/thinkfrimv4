'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight } from './Icons';
import { PlaceholderNote } from './Footer';
import { site } from '@/lib/data';

/**
 * Inner-page footer from the Figma file: dark blob with contact links on the left,
 * a phone mock-up with a mini "Let's chat" form sitting on a teal wave on the right.
 */
export default function LetsChatFooter() {
  const [sent, setSent] = useState(false);

  return (
    <footer className='relative mt-16 overflow-hidden sm:mt-24'>
      <div className='relative'>
        {/* background shapes */}
        <div className='absolute inset-x-0 bottom-0 h-[45%] bg-ink-700 md:hidden' aria-hidden>
          <div className='absolute -top-24 left-1/2 h-48 w-[140%] -translate-x-1/2 rounded-[50%] bg-gradient-to-r from-[#0096D6] to-[#2CB385]' />
          <div className='absolute -top-10 left-1/2 h-40 w-[160%] -translate-x-1/2 rounded-[50%] bg-ink-700' />
        </div>
        <svg className='absolute inset-x-0 bottom-0 hidden h-[78%] w-full md:block' viewBox='0 0 1512 520' preserveAspectRatio='none' aria-hidden>
          <defs>
            <linearGradient id='tealWave' x1='0' y1='0' x2='1' y2='0'>
              <stop offset='0' stopColor='#0096D6' />
              <stop offset='1' stopColor='#2CB385' />
            </linearGradient>
          </defs>
          <path d='M755 200C900 120 1180 60 1512 120V520H980C900 430 820 260 755 200Z' fill='url(#tealWave)' />
          <path d='M0 30C260-20 560 40 760 210C900 330 1000 470 1180 470C1320 470 1420 420 1512 380V520H0Z' fill='#1C1B28' />
        </svg>

        <div className='container-site relative grid items-end gap-12 pb-16 md:grid-cols-2 md:pb-10'>
          <div className='order-2 space-y-6 pb-4 font-outfit text-lg text-lagoon sm:space-y-8 sm:pl-10 sm:text-xl md:order-1 md:pb-24 lg:pl-16'>
            <a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`} className='block transition hover:text-white'>
              {site.phone}
            </a>
            <p>{site.address}</p>
            <a href={`mailto:${site.email}`} className='block break-all transition hover:text-white'>
              {site.email}
            </a>
          </div>

          {/* phone */}
          <div className='order-1 flex justify-center md:order-2 md:justify-end md:pr-[8%]'>
            <div className='relative w-[300px] max-w-full translate-y-6 rounded-t-[48px] border-[7px] border-b-0 border-black bg-gradient-to-b from-[#444] to-[#2b2b2b] px-8 pb-16 pt-12 shadow-[0_0_0_3px_#d9d9d9,0_30px_60px_rgba(0,0,0,0.5)] sm:w-[345px] sm:px-10'>
              <div className='absolute left-1/2 top-0 h-7 w-40 -translate-x-1/2 rounded-b-2xl bg-black' />
              <span className='absolute left-6 top-3 font-outfit text-[10px] text-white/80'>12:48 PM</span>
              <h2 className='font-outfit text-3xl font-semibold'>Let&apos;s chat</h2>
              <p className='mt-3 font-outfit text-base leading-relaxed text-white/90'>Fill out the form and we&apos;ll be in touch soon.</p>
              {sent ? (
                <p className='mt-6 rounded-xl bg-white/10 p-4 font-outfit text-sm' role='status'>
                  Thanks! This is a demo form — nothing was sent.
                </p>
              ) : (
                <form
                  className='mt-5 space-y-4'
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <label className='sr-only' htmlFor='chat-email'>
                    Email
                  </label>
                  <input
                    id='chat-email'
                    type='email'
                    required
                    placeholder='EMAIL'
                    className='w-full rounded-full bg-white px-5 py-3 font-outfit text-sm text-ink placeholder:text-ink/60 focus:outline-none focus:ring-2 focus:ring-lagoon'
                  />
                  <label className='sr-only' htmlFor='chat-company'>
                    Company
                  </label>
                  <input
                    id='chat-company'
                    placeholder='COMPANY'
                    className='w-full rounded-full bg-white px-5 py-3 font-outfit text-sm text-ink placeholder:text-ink/60 focus:outline-none focus:ring-2 focus:ring-lagoon'
                  />
                  <button
                    type='submit'
                    className='flex w-full items-center justify-center gap-4 bg-[#0C5A8A] py-4 font-outfit text-base font-semibold tracking-[0.2em] transition hover:bg-[#0e6aa3]'
                  >
                    NEXT <ArrowRight className='h-3 w-5' />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className='border-t border-white/40 bg-ink-700'>
        <div className='container-site flex flex-wrap items-center gap-x-16 gap-y-3 py-5 font-poppins text-sm font-semibold text-lagoon sm:pl-24'>
          <span>© {new Date().getFullYear()} ThinkFrim</span>
          <Link href='#' className='hover:text-white'>
            Privacy Policy
          </Link>
          <Link href='#' className='hover:text-white'>
            Terms &amp; Conditions
          </Link>
        </div>
        <div className='container-site pb-6'>
          <PlaceholderNote />
        </div>
      </div>
    </footer>
  );
}
