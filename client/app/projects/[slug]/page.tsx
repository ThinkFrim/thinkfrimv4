import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/lib/data';

type Params = { params: { slug: string } };
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export function generateMetadata({ params }: Params): Metadata {
  const p = projects.find((item) => item.slug === params.slug);
  return { title: p?.name, description: p?.intro };
}
export default function ProjectPage({ params }: Params) {
  const idx = projects.findIndex((item) => item.slug === params.slug);
  if (idx === -1) notFound();
  const p = projects[idx],
    next = projects[(idx + 1) % projects.length];
  return (
    <article className="wrap subpage study">
      <div className="crumbs">
        <Link href="/projects/" className="line-link">
          All projects
        </Link>
        <span>Concept project &nbsp; / &nbsp; {p.year}</span>
      </div>
      <h1>
        {p.name}
        <span>.</span>
      </h1>
      <div className="summary">
        <p>{p.intro}</p>
        <ul>
          {p.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
      </div>
      <Image priority width={1536} height={1024} src={p.cover} alt={p.alt} className="cover" />
      <div className="story" id="overview">
        <div>
          <h2>
            The challenge<span>.</span>
          </h2>
          <p>{p.challenge}</p>
        </div>
        <div>
          <h2>
            The approach<span>.</span>
          </h2>
          <p>{p.solution}</p>
        </div>
      </div>
      <aside style={{ background: p.accent, color: p.foreground }}>
        <p>Design detail</p>
        <blockquote>{p.detail}</blockquote>
      </aside>
      <Link href={'/projects/' + next.slug + '/'} className="nextproject">
        <div>
          <p>Next project</p>
          <h2>
            {next.name}
            <span>.</span>
          </h2>
        </div>
        <Image width={360} height={240} src={next.cover} alt="" />
      </Link>
    </article>
  );
}
