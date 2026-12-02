import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import LetsChatFooter from '@/components/LetsChatFooter';
import Reveal from '@/components/Reveal';
import { ArrowLeft, ArrowRight, ChevronDown } from '@/components/Icons';
import { projects } from '@/lib/data';

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const p = projects.find((x) => x.slug === params.slug);
  return { title: p ? `${p.client.replace(' (fictional)', '')} case study` : 'Project' };
}

export default function ProjectPage({ params }: Params) {
  const idx = projects.findIndex((x) => x.slug === params.slug);
  if (idx === -1) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const [title, ...rest] = p.client.replace(' (fictional)', '').split(' ');

  return (
    <>
      <Navbar />
      <main id='main' className='pt-[76px] font-montserrat sm:pt-24 lg:pt-[172px]'>
        {/* Hero */}
        <section className='relative isolate flex min-h-[520px] flex-col justify-end overflow-hidden lg:min-h-[780px]'>
          <Image src={p.photo} alt='' fill priority sizes='100vw' className='-z-10 object-cover' />
          <div className='absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/50 to-ink/30' aria-hidden />
          <Link
            href='/projects'
            className='absolute left-5 top-6 inline-flex items-center gap-4 text-base font-semibold drop-shadow transition hover:text-sun sm:left-8'
          >
            <ArrowLeft className='h-3 w-6' /> Back To Projects
          </Link>
          <div className='container-site pb-20 sm:pb-28'>
            <p className='mb-3 inline-block rounded-full bg-white/10 px-3 py-1 text-xs backdrop-blur'>Sample case study · fictional client</p>
            <h1 className='text-6xl font-bold sm:text-8xl'>{title}</h1>
            <p className='mt-3 text-2xl font-light uppercase sm:text-5xl'>{p.tagline}</p>
          </div>
          <a href='#overview' aria-label='Scroll to overview' className='absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce text-white'>
            <ChevronDown className='h-6 w-10' />
          </a>
        </section>

        {/* Overview */}
        <section id='overview' className='container-site scroll-mt-24 py-16 lg:py-20'>
          <div className='grid gap-10 sm:grid-cols-[1fr_2fr] lg:grid-cols-[280px_1fr]'>
            <div>
              <p className='text-lg'>Client</p>
              <p className='mt-1 text-3xl font-extrabold leading-tight sm:text-4xl'>
                {title}
                <br />
                {rest.join(' ')}
              </p>
            </div>
            <div>
              <p className='text-lg'>Our Role</p>
              <ul className='mt-1 grid gap-x-16 gap-y-1 text-xl font-extrabold sm:grid-cols-2 sm:text-2xl'>
                {p.roles.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
          <Reveal as='p' className='mt-12 max-w-4xl text-lg font-medium leading-[2]'>
            {p.intro}
          </Reveal>
        </section>

        {/* Challenge */}
        <section className='relative overflow-hidden bg-ink-700 py-16 lg:py-24'>
          <div className='dot-grid absolute right-0 top-0 h-full w-1/3' aria-hidden />
          <div className='container-site relative grid items-center gap-12 lg:grid-cols-2'>
            <div className='flex justify-center gap-6 sm:gap-12'>
              <Image src={p.photo} alt='' width={300} height={460} className='h-[300px] w-[44%] max-w-[240px] object-cover shadow-2xl sm:h-[460px]' />
              <Image src={p.cover} alt='' width={300} height={460} className='mt-16 h-[300px] w-[44%] max-w-[240px] object-cover shadow-2xl sm:mt-36 sm:h-[460px]' />
            </div>
            <Reveal>
              <h2 className='text-3xl font-bold sm:text-4xl'>THE CHALLENGE</h2>
              <p className='mt-8 text-xl font-semibold leading-snug sm:text-2xl'>{p.challenge}</p>
            </Reveal>
          </div>
        </section>

        {/* Solution */}
        <section className='container-site grid gap-12 py-16 lg:grid-cols-2 lg:py-24'>
          <div className='hidden lg:block' />
          <Reveal>
            <h2 className='text-3xl font-bold sm:text-4xl'>THE SOLUTION</h2>
            <p className='mt-8 text-xl font-semibold leading-snug sm:text-2xl'>{p.solution}</p>
          </Reveal>
        </section>

        {/* Highlight */}
        <section className='relative overflow-hidden'>
          <div className='dot-grid absolute inset-y-0 left-0 w-full lg:w-1/3' aria-hidden />
          <div className='relative grid items-center lg:grid-cols-[34%_66%]'>
            <Reveal className='container-site py-12 lg:py-0 lg:pl-16'>
              <h2 className='text-3xl font-bold sm:text-4xl'>{p.highlight.title}</h2>
              <p className='mt-8 text-xl font-semibold leading-snug sm:text-2xl'>{p.highlight.body}</p>
            </Reveal>
            <div className='relative aspect-[16/10]'>
              <Image src={p.cover} alt={`${p.name} highlight`} fill sizes='(min-width:1024px) 66vw, 100vw' className='object-cover' />
            </div>
          </div>
        </section>

        {/* Results */}
        <section className='container-site py-16 lg:py-24'>
          <h2 className='text-3xl font-bold sm:text-4xl'>RESULTS</h2>
          <dl className='mt-10 grid gap-6 sm:grid-cols-3'>
            {p.results.map((r, i) => (
              <Reveal key={r.label} delay={i * 100} className='rounded-2xl bg-ink-700 p-8'>
                <dd className='text-5xl font-extrabold' style={{ color: p.accent }}>
                  {r.value}
                </dd>
                <dt className='mt-2 text-white/60'>{r.label}</dt>
              </Reveal>
            ))}
          </dl>
          <div className='mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-center'>
            <p className='text-white/60'>Next project</p>
            <Link
              href={`/projects/${next.slug}`}
              className='group inline-flex items-center gap-6 text-3xl font-extrabold transition hover:text-sun sm:text-4xl'
            >
              {next.name} <ArrowRight className='h-4 w-8 transition group-hover:translate-x-2' />
            </Link>
          </div>
        </section>
      </main>
      <LetsChatFooter />
    </>
  );
}
