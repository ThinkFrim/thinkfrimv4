import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Spark } from '@/components/Icons';
import { services } from '@/lib/data';

export const metadata: Metadata = { title: 'About the agency' };
export default function AboutPage() {
  return (
    <article className="wrap subpage about">
      <p className="eyebrow">
        <Spark />
        About the agency
      </p>
      <h1>
        We’re ThinkFrim<span>.</span>
      </h1>
      <p className="lead">
        An independent design and development team based in Beirut. We build digital products and the
        identities behind them.
      </p>
      <div className="photos">
        <Image
          src="/images/photo-studio.webp"
          width={900}
          height={1200}
          priority
          alt="A sunlit studio workspace"
        />
        <Image src="/images/photo-typing.webp" width={867} height={1300} priority alt="Working on a laptop" />
      </div>
      <section id="team" className="section split">
        <div>
          <h2>
            Our team<span>.</span>
          </h2>
          <Link href="/projects/" className="line-link">
            Explore our work
          </Link>
        </div>
        <div className="people">
          <p>
            Brand designers, product designers and developers work on the same brief. You speak directly with
            the people drawing the layouts and writing the code.
          </p>
          {services.map((s) => (
            <div key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.details}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section agency">
        <Image
          src="/images/photo-brandbook.webp"
          width={867}
          height={1300}
          alt="Typography and printed brand guidelines"
        />
        <div>
          <h2>
            How we work<span>.</span>
          </h2>
          <p className="lead">
            First, we pick one task your customer needs to finish, like booking a viewing or placing an order.
            We sketch the shortest route through it and test it on a phone.
          </p>
          <p className="lead">
            Once that flow feels right, we build out the remaining screens, check accessibility and walk your
            team through the tools you’ll use after launch.
          </p>
        </div>
      </section>
    </article>
  );
}
