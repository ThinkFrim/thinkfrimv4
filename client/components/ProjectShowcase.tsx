'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { projects } from '@/lib/data';

const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
export default function ProjectShowcase({ featured = false }: { featured?: boolean }) {
  const [filter, setFilter] = useState('All');
  const items = featured
    ? projects.slice(0, 2)
    : projects.filter((p) => filter === 'All' || p.category === filter);
  return (
    <>
      {!featured && (
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((name) => (
            <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
      )}
      <div className="projects" aria-live="polite">
        {items.map((p, index) => (
          <Link className="project" key={p.slug} href={'/projects/' + p.slug + '/'}>
            <figure>
              <Image
                src={p.cover}
                fill
                alt={p.alt}
                priority={index < 2}
                sizes="(min-width: 760px) 45vw, 90vw"
              />
              <span>View project</span>
            </figure>
            <div className="caption">
              <h3>{p.name}</h3>
              <p>
                {p.category} <span> / </span> Concept
              </p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
