import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import LetsChatFooter from '@/components/LetsChatFooter';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id='main' className='pt-24 font-montserrat sm:pt-28 lg:pt-40'>
        <div className='grid gap-12 lg:grid-cols-[minmax(0,615px)_1fr] lg:gap-[75px] lg:pl-8'>
          <section className='relative overflow-hidden bg-ink-700 px-5 py-12 sm:px-12 lg:min-h-[918px]'>
            <div className='dot-grid absolute bottom-10 left-6 top-48 w-[85%]' aria-hidden />
            <div className='relative'>
              <h1 className='text-2xl font-bold sm:text-3xl'>Contact Us:</h1>
              <h2 className='mt-14 text-5xl font-bold leading-[1.15] sm:text-6xl lg:mt-24 lg:text-[5rem]'>
                Let&apos;s Work
                <br />
                Together
              </h2>
              <p className='mt-6 text-xl leading-snug sm:text-[1.95rem] sm:leading-[1.35]'>
                Like What you see?
                <br />
                Send us a message to get in touch!
              </p>
            </div>
          </section>
          <section className='container-site lg:mx-0 lg:max-w-[680px] lg:px-0 lg:pr-10 lg:pt-10'>
            <ContactForm />
          </section>
        </div>
      </main>
      <LetsChatFooter />
    </>
  );
}
