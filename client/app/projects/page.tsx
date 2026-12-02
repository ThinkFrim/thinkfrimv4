import type { Metadata } from 'next';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import LetsChatFooter from '@/components/LetsChatFooter';
import ProjectShowcase from '@/components/ProjectShowcase';
import { projects } from '@/lib/data';

export const metadata: Metadata = { title: 'Projects' };

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main id='main' className='pt-20 font-montserrat sm:pt-24 lg:pt-[180px]'>
        {/* BRANDING hero */}
        <section className='relative grid overflow-hidden lg:grid-cols-[53%_47%]'>
          <div className='relative flex min-h-[300px] items-center overflow-hidden bg-ink-700 sm:min-h-[420px] lg:min-h-[752px]'>
            <span
              className='pointer-events-none absolute left-[10%] top-1/2 -translate-y-1/2 select-none text-[340px] font-bold leading-none text-[#2B2938] sm:text-[480px] lg:left-[17%] lg:text-[620px]'
              aria-hidden
            >
              B
            </span>
          </div>
          <div className='relative grid grid-cols-2 lg:grid-rows-[400px_1fr]'>
            <div className='relative h-48 sm:h-72 lg:h-auto'>
              <Image src='/images/photo-typing.webp' alt='Designer typing on a laptop' fill sizes='(min-width:1024px) 24vw, 50vw' className='object-cover' priority />
            </div>
            <div className='relative h-48 sm:h-72 lg:h-auto'>
              <Image src='/images/photo-brandbook.webp' alt='Close-up of a branding book' fill sizes='(min-width:1024px) 24vw, 50vw' className='object-cover' priority />
            </div>
            <div className='col-span-2 flex flex-col justify-between gap-10 bg-ink-500 px-5 py-10 sm:px-8 lg:py-20 lg:pl-6 lg:pr-12'>
              <p className='max-w-lg text-lg font-medium leading-snug sm:text-[1.4rem]'>
                We fuel the growth of purpose driven brands through strategy activation, design empowerment, and market adoption. From
                cultivating new ideas to connecting the dots for customers or users, these are our core principles.
              </p>
              <a href='#showcase' className='hidden items-center justify-end gap-12 self-end text-xs font-semibold lg:flex' aria-label='Scroll to projects'>
                <svg viewBox='0 0 12 40' className='h-10 w-3 animate-bounce' fill='none' stroke='white' strokeWidth='1.5' aria-hidden>
                  <path d='M6 0v38M1 33l5 5 5-5' />
                </svg>
                <span className='[writing-mode:vertical-rl]'>Scroll</span>
              </a>
            </div>
          </div>
          {/* Split-colour headline over both halves */}
          <h1
            className='pointer-events-none absolute left-0 right-0 top-[150px] text-center text-[13vw] font-bold leading-none tracking-[0.06em] sm:top-[210px] lg:left-[14%] lg:right-auto lg:top-[290px] lg:text-left lg:text-[8.2rem]'
            aria-label='Branding'
          >
            <span className='hidden lg:inline'>
              <span className='text-white'>BRAND</span>
              <span className='text-ink'>ING</span>
            </span>
            <span className='lg:hidden'>BRANDING</span>
          </h1>
        </section>

        <section id='showcase' className='container-site scroll-mt-24 py-16 lg:py-24'>
          <ProjectShowcase items={projects} />
        </section>
      </main>
      <LetsChatFooter />
    </>
  );
}
