import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import ProjectCarousel from '@/components/ProjectCarousel';
import ProjectRequestForm from '@/components/ProjectRequestForm';
import { BrandIcon, ChatIcon, DiscordIcon, GithubIcon, InstagramIcon, UxIcon, WebIcon } from '@/components/Icons';
import { projects, services, site, type ServiceIcon } from '@/lib/data';

const serviceIcon: Record<ServiceIcon, JSX.Element> = {
  ux: <UxIcon className='h-11 w-11' />,
  brand: <BrandIcon className='h-11 w-11' />,
  web: <WebIcon className='h-10 w-10' />,
};

export default function HomePage() {
  return (
    <>
      <Navbar variant='home' />
      <main id='main'>
        {/* ---------------- HERO ---------------- */}
        <section className='relative overflow-hidden bg-ink pt-28 sm:pt-32 lg:pt-40'>
          <div className='pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-indigo-soft/10 blur-3xl' aria-hidden />
          <div className='container-site relative grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]'>
            <div className='text-center lg:text-left'>
              <p className='mb-5 inline-block rounded-full px-4 py-1 font-poppins text-sm font-semibold tracking-[0.2em] text-indigo-soft shadow-[0_0_24px_rgba(108,124,245,0.35)] lg:hidden'>
                ThinkFrim
              </p>
              <h1 className='font-poppins text-[2rem] font-semibold leading-[1.3] sm:text-5xl lg:text-[2.6rem] lg:leading-[1.45] xl:text-[3.1rem]'>
                Transform your online image with a professional website.
              </h1>
              <p className='mx-auto mt-5 max-w-md font-poppins text-lg leading-relaxed text-white/90 sm:text-2xl lg:mx-0 lg:mt-4'>
                Get ahead of the competition with a custom-built website
              </p>
            </div>
            <div className='relative mx-auto w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[560px]'>
              <Image
                src='/images/hero-laptop.webp'
                alt='3D illustration of a laptop with analytics charts'
                width={1100}
                height={1100}
                priority
                sizes='(min-width:1024px) 560px, 80vw'
                className='animate-float drop-shadow-[0_30px_60px_rgba(80,90,220,0.25)]'
              />
            </div>
          </div>

          <div className='container-site relative flex flex-col items-stretch gap-8 pb-14 pt-8 sm:flex-row sm:items-center sm:justify-between lg:pb-16 lg:pt-4'>
            <div className='flex flex-col gap-3 sm:flex-row sm:gap-4'>
              <Link
                href='/contact'
                className='inline-flex items-center justify-center gap-3 rounded-md bg-sun px-9 py-4 font-poppins text-lg font-semibold text-ink transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(251,191,95,0.35)] sm:py-5'
              >
                Get In Touch <ChatIcon />
              </Link>
              <Link
                href='/projects'
                className='inline-flex items-center justify-center rounded-md border-2 border-sun px-11 py-4 font-poppins text-lg font-semibold transition hover:bg-sun hover:text-ink sm:py-5'
              >
                Discover
              </Link>
            </div>
            <div className='flex items-center justify-center gap-8 font-outfit text-lg sm:justify-end'>
              <span className='hidden sm:inline'>Follow Us</span>
              <div className='flex items-center gap-6'>
                <a href='#' aria-label='ThinkFrim on Discord' className='transition hover:text-sun'>
                  <DiscordIcon className='h-6 w-6' />
                </a>
                <a href='#' aria-label='ThinkFrim on Instagram' className='transition hover:text-sun'>
                  <InstagramIcon className='h-6 w-6' />
                </a>
                <a href='#' aria-label='ThinkFrim on GitHub' className='transition hover:text-sun'>
                  <GithubIcon className='h-6 w-6' />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- SERVICES ---------------- */}
        <section id='services' className='relative overflow-hidden bg-gradient-to-b from-ink-500 to-[#3a3646] py-20 lg:py-28'>
          <div className='pointer-events-none absolute left-1/4 top-1/3 h-[420px] w-[700px] rounded-full bg-[#6b5a7a]/20 blur-3xl' aria-hidden />
          <div className='container-site relative grid gap-12 lg:grid-cols-2 lg:gap-16'>
            <Reveal className='text-center lg:text-left'>
              <h2 className='font-poppins text-4xl font-semibold sm:text-5xl lg:text-[3.3rem] lg:leading-tight xl:text-[3.9rem]'>Services we provide</h2>
              <p className='mx-auto mt-8 max-w-xl font-outfit text-lg leading-relaxed text-white/75 sm:text-2xl lg:mx-0'>
                We specialize in delivering a diverse array of cutting-edge services that cater to your digital needs. Our expertise extends
                across a spectrum of solutions, including:
              </p>
              <Image
                src='/images/services-chart.webp'
                alt=''
                width={800}
                height={800}
                sizes='300px'
                className='mx-auto mt-6 hidden w-[300px] animate-float lg:ml-16 lg:block'
              />
            </Reveal>
            <ul className='flex flex-col gap-5 lg:gap-10 lg:pt-1'>
              {services.map((s, i) => (
                <Reveal as='li' key={s.title} delay={i * 120}>
                  <div
                    className={`group flex items-center gap-4 rounded-xl border-2 bg-ink-600/90 p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-card sm:p-6 lg:min-h-[150px] ${
                      i === 0 ? 'border-indigo-card' : 'border-transparent'
                    }`}
                  >
                    <div className='flex-1'>
                      <h3 className='font-poppins text-xl font-semibold sm:text-[1.75rem]'>{s.title}</h3>
                      <p className='mt-1 font-outfit text-sm leading-snug text-white/85 sm:text-lg'>{s.blurb}</p>
                    </div>
                    <div className='grid h-16 w-16 shrink-0 place-items-center rounded-lg bg-ink text-white transition group-hover:text-sun sm:h-[100px] sm:w-[100px]'>
                      {serviceIcon[s.icon]}
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- ABOUT ---------------- */}
        <section id='about' className='relative overflow-hidden bg-gradient-to-b from-ink to-[#1a1726] py-20 lg:py-32'>
          <div className='container-site grid items-center gap-12 lg:grid-cols-2'>
            <Reveal>
              <Image
                src='/images/about-desk.webp'
                alt='3D illustration of a cheerful designer at a desk'
                width={900}
                height={900}
                sizes='(min-width:1024px) 520px, 80vw'
                className='mx-auto w-full max-w-[300px] sm:max-w-[420px] lg:max-w-[520px]'
              />
            </Reveal>
            <Reveal delay={120} className='text-center lg:text-left'>
              <p className='font-poppins text-lg font-medium tracking-[0.2em] text-sun-500'>ABOUT US</p>
              <h2 className='mt-5 font-poppins text-4xl font-semibold leading-tight sm:text-5xl'>
                We Bring <span className='text-sun-500'>Creative</span> Ideas To Life.
              </h2>
              <span className='mx-auto mt-6 block h-[3px] w-24 bg-white lg:mx-0' />
              <p className='mt-6 font-poppins text-base text-sun-500'>We Love Creating</p>
              <div className='mx-auto mt-6 max-w-xl space-y-5 font-poppins text-base leading-loose tracking-wide text-white/90 sm:text-lg lg:mx-0'>
                <p>
                  ThinkFrim is a small, senior team of designers and engineers. We partner with ambitious brands to plan, design and build
                  digital products that look sharp and perform even better.
                </p>
                <p>From first sketch to launch day and beyond, we keep things simple: clear communication, honest timelines and craft you can feel.</p>
              </div>
              <Link
                href='/about'
                className='mt-8 inline-block border-2 border-sun px-8 py-3 font-poppins text-sm font-medium tracking-[0.2em] transition hover:bg-sun hover:text-ink'
              >
                READ MORE
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ---------------- PROJECTS ---------------- */}
        <section id='projects' className='overflow-hidden bg-ink-500 py-20 lg:py-28'>
          <div className='container-site'>
            <Reveal className='text-center sm:text-left'>
              <h2 className='font-poppins text-4xl font-semibold sm:text-5xl lg:text-[3.4rem]'>Our Projects</h2>
              <p className='mt-3 font-outfit text-lg tracking-wide text-sun sm:text-2xl sm:tracking-normal sm:text-white/80'>
                showcase of our latest projects
              </p>
            </Reveal>
            <div className='mt-10'>
              <ProjectCarousel items={projects} />
            </div>
          </div>
        </section>

        {/* ---------------- CONTACT ---------------- */}
        <section id='contact' className='relative isolate overflow-hidden'>
          <Image src='/images/waves.webp' alt='' fill sizes='100vw' className='-z-10 object-cover' />
          <div className='absolute inset-0 -z-10 bg-ink/30' aria-hidden />
          <div className='container-site grid lg:grid-cols-2'>
            <div className='flex flex-col justify-between gap-10 py-16 lg:py-28'>
              <h2 className='font-poppins text-4xl font-semibold leading-[1.5] tracking-[0.12em] drop-shadow-lg sm:text-5xl lg:text-[3.6rem] lg:leading-[1.45]'>
                Have a Project ?<br />
                We would love to help
              </h2>
              <a href={`mailto:${site.email}`} className='font-poppins text-lg font-semibold transition hover:text-sun sm:text-xl'>
                {site.email}
              </a>
            </div>
            <div className='-mx-5 bg-black px-6 py-12 sm:-mx-8 sm:px-14 sm:py-16 lg:mx-0 lg:my-0 lg:px-14 lg:py-20'>
              <ProjectRequestForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
