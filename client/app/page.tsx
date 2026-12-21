import Image from 'next/image';
import Link from 'next/link';
import ProjectShowcase from '@/components/ProjectShowcase';
import Showreel from '@/components/Showreel';
import { Grid, Spark } from '@/components/Icons';
import { services } from '@/lib/data';

export default function HomePage() {
  return (
    <>
      <section className="wrap hero">
        <div className="intro">
          <p className="eyebrow">
            <Spark />
            Independent digital agency
          </p>
          <h1>
            <span className="headline-line">
              We design<span>.</span>
            </span>{' '}
            <span className="headline-line">
              We develop<span>.</span>
            </span>
          </h1>
          <p className="lead">
            ThinkFrim is a Beirut-based digital agency crafting brand identities, websites, and digital
            products.
          </p>
          <div className="actions">
            <a href="#work" className="button primary">
              <Grid />
              View our work
            </a>
            <Showreel />
          </div>
        </div>
        <div className="sculpture" aria-hidden="true">
          <Image
            src="/images/form.webp"
            width="1254"
            height="1254"
            priority
            alt=""
            sizes="(max-width: 760px) 90vw, 48vw"
          />
        </div>
      </section>
      <section className="wrap section selected" id="work">
        <div className="row">
          <h2>
            Selected work<span>.</span>
          </h2>
          <Link href="/projects/" className="line-link">
            View all projects
          </Link>
        </div>
        <ProjectShowcase featured />
      </section>
      <section className="wrap section split" id="services">
        <h2>
          Our services<span>.</span>
        </h2>
        <div className="services">
          {services.map((s) => (
            <details key={s.title}>
              <summary>
                {s.title}
                <i aria-hidden="true" />
              </summary>
              <p>{s.blurb}</p>
              <small>{s.details}</small>
            </details>
          ))}
        </div>
      </section>
      <section id="about" className="wrap section agency">
        <Image
          src="/images/photo-studio.webp"
          width={900}
          height={1200}
          alt="Daylight streaming into a design studio"
        />
        <div>
          <p className="eyebrow">
            <Spark />
            About ThinkFrim
          </p>
          <h2>
            From first sketch to launch<span>.</span>
          </h2>
          <p className="lead">
            Our designers and developers work together from the start. You can try a prototype early, shape
            the details and see the site take form as we build.
          </p>
          <Link href="/about/" className="line-link">
            About the agency
          </Link>
        </div>
      </section>
    </>
  );
}
