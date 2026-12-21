import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { Spark } from '@/components/Icons';
import { site } from '@/lib/data';

export const metadata: Metadata = { title: 'Contact' };
export default function ContactPage() {
  return (
    <section className="wrap subpage split contact">
      <div>
        <p className="eyebrow">
          <Spark />
          Contact
        </p>
        <h1>
          Let’s talk<span>.</span>
        </h1>
        <p className="lead">Tell us what you’re planning, who it’s for and when you’d like to launch.</p>
        <a className="line-link" href={'mailto:' + site.email}>
          {site.email}
        </a>
      </div>
      <ContactForm />
    </section>
  );
}
