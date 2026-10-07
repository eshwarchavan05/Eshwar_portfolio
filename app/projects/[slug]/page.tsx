import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { projects } from "@/lib/data";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} case study`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const { caseStudy } = project;

  const sections = [
    ["Problem", caseStudy.problem],
    ["Solution", caseStudy.solution],
    ["Architecture", caseStudy.architecture],
    ["Challenges", caseStudy.challenges],
  ];

  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-content px-6 py-16 md:py-24">
        <Link href="/#work" className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-ink-50">
          <ArrowLeft size={14} /> All projects
        </Link>

        <h1 className="mt-6 font-display text-3xl font-semibold text-ink-50 md:text-4xl">{project.name}</h1>
        <p className="mt-2 text-ink-400">{project.tagline}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span key={s} className="rounded-sm border border-ink-700 px-2 py-1 font-mono text-[11px] text-ink-300">
              {s}
            </span>
          ))}
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {sections.map(([label, text]) => (
            <section key={label}>
              <h2 className="mb-2 font-mono text-xs uppercase tracking-[0.15em] text-accent">{label}</h2>
              <p className="text-[15px] leading-relaxed text-ink-300">{text}</p>
            </section>
          ))}
        </div>

        <section className="mt-12">
          <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-accent">Outcomes</h2>
          <ul className="space-y-2">
            {caseStudy.outcomes.map((o) => (
              <li key={o} className="flex gap-2 text-sm text-ink-300">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-500" />
                {o}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12 flex gap-3 border-t border-ink-800 pt-6">
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-ink-700 bg-ink-800 px-4 py-2 text-sm font-medium text-ink-50 hover:border-ink-500">
            <Github size={15} /> Repository
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-ink-50 px-4 py-2 text-sm font-medium text-ink-950 hover:bg-ink-100">
              <ExternalLink size={15} /> Live demo
            </a>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
