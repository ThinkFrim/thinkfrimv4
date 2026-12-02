import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import LetsChatFooter from '@/components/LetsChatFooter';
import Reveal from '@/components/Reveal';
import { stats, team, testimonials } from '@/lib/data';

export const metadata: Metadata = { title: 'About' };

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id='main' className='font-montserrat'>
        {/* Hero */}
        <section className='relative pt-32 sm:pt-40 lg:pt-56'>
          <div className='dot-grid pointer-events-none absolute left-0 top-56 h-[440px] w-[60%] max-w-[420px] lg:top-80' aria-hidden />
          <div className='relative grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]'>
            <h1 className='pl-0 text-center text-[22vw] font-bold leading-none tracking-tight sm:text-[9rem] lg:-ml-2 lg:text-left lg:text-[10.5rem]'>
              ABOUT
            </h1>
            <Reveal className='container-site lg:mx-0 lg:max-w-none lg:pl-0 lg:pr-12'>
              <p className='text-xl font-semibold leading-snug sm:text-2xl lg:text-[2rem] lg:leading-[1.2]'>
                ThinkFrim Agency is a premium design agency. We utilize technology and an unmatched work ethic to elevate your brand through
                the web channel.
              </p>
              <p className='mt-6 text-lg leading-snug text-white/90 sm:text-2xl'>
                We&apos;re based out of Beirut, Lebanon with a consultative &amp; digital production presence across the region and beyond.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Stats */}
        <section className='container-site mt-24 lg:mt-40'>
          <dl className='grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-4'>
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80} className='flex flex-col-reverse bg-ink-700 px-6 py-8 text-center'>
                <dt className='mt-2 text-sm text-white/60'>{s.label}</dt>
                <dd className='text-4xl font-bold text-sun-500 sm:text-5xl'>{s.value}</dd>
              </Reveal>
            ))}
          </dl>
          <p className='mt-3 text-center text-xs text-white/40'>Figures are placeholders.</p>
        </section>

        {/* Team */}
        <section id='team' className='container-site scroll-mt-28 pt-24 lg:pt-36'>
          <Reveal className='flex flex-col justify-between gap-4 md:flex-row md:items-end'>
            <div>
              <p className='font-poppins text-lg font-medium tracking-[0.2em] text-sun-500'>OUR TEAM</p>
              <h2 className='mt-3 text-4xl font-bold sm:text-5xl'>The people behind the pixels</h2>
            </div>
            <p className='max-w-md text-white/70'>A tight-knit crew of strategists, designers and engineers. (Names and roles below are placeholders.)</p>
          </Reveal>
          <ul className='mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
            {team.map((m, i) => (
              <Reveal as='li' key={m.name} delay={i * 100}>
                <article className='group relative overflow-hidden rounded-2xl bg-ink-700 p-6 transition duration-300 hover:-translate-y-1'>
                  <div className='dot-grid absolute inset-0 opacity-40' aria-hidden />
                  <div
                    className='relative grid aspect-square w-full place-items-center rounded-xl text-6xl font-extrabold text-ink transition duration-500 group-hover:scale-[1.03]'
                    style={{ background: `linear-gradient(135deg, ${m.color}, ${m.color}99)` }}
                    aria-hidden
                  >
                    {m.initials}
                  </div>
                  <h3 className='relative mt-5 text-xl font-semibold'>{m.name}</h3>
                  <p className='relative mt-1 text-sm text-white/60'>{m.role}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* Testimonials */}
        <section className='mt-24 bg-ink-700 py-20 lg:mt-36 lg:py-28'>
          <div className='container-site'>
            <Reveal>
              <p className='font-poppins text-lg font-medium tracking-[0.2em] text-sun-500'>KIND WORDS</p>
              <h2 className='mt-3 text-4xl font-bold sm:text-5xl'>What clients say</h2>
            </Reveal>
            <ul className='mt-12 grid gap-6 lg:grid-cols-3'>
              {testimonials.map((t, i) => (
                <Reveal as='li' key={t.name} delay={i * 120}>
                  <figure className='flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-ink p-8'>
                    <blockquote className='text-lg leading-relaxed text-white/90'>
                      <span className='mb-3 block font-playfair text-6xl leading-none text-bronze'>&ldquo;</span>
                      {t.quote}
                    </blockquote>
                    <figcaption className='mt-8 border-t border-white/10 pt-5'>
                      <p className='font-semibold'>{t.name}</p>
                      <p className='text-sm text-white/55'>{t.role}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <LetsChatFooter />
    </>
  );
}
