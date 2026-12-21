import type { Metadata } from 'next';
import ProjectShowcase from '@/components/ProjectShowcase';
import { Spark } from '@/components/Icons';

export const metadata: Metadata = { title: 'Our work' };

export default function ProjectsPage() {
  return (
    <section className="wrap subpage" id="showcase">
      <p className="eyebrow">
        <Spark />
        Portfolio concepts
      </p>
      <h1>
        Our work<span>.</span>
      </h1>
      <ProjectShowcase />
    </section>
  );
}
