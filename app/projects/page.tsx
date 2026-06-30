import Link from "next/link";

import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const unstable_instant = { prefetch: "static" };

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] px-6 py-10 text-[var(--foreground)] sm:px-8">
      <section className="mx-auto max-w-6xl">
        <nav className="apple-reveal flex items-center justify-between py-4">
          <Link
            href="/"
            className="text-sm font-semibold text-neutral-600 transition hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
          >
            Francis Jason Teston
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-neutral-950 transition duration-300 hover:-translate-y-0.5 hover:bg-black/[0.03] dark:border-white/15 dark:text-white dark:hover:bg-white/10"
            >
              Contact
            </Link>

            <a
              href="/Francis Jason Teston CV.pdf"
              download
              className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-neutral-950 transition duration-300 hover:-translate-y-0.5 hover:bg-black/[0.03] dark:border-white/15 dark:text-white dark:hover:bg-white/10"
            >
              Resume
            </a>
          </div>
        </nav>

        <header className="apple-reveal py-16 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-700 dark:text-teal-300">
            Projects
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-7xl">
            Product-minded engineering across web, mobile, and spatial apps.
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-neutral-600 dark:text-neutral-300">
            A focused view of the systems, platforms, and product experiences I
            have helped build across React, Swift, and Apple spatial computing.
          </p>
        </header>

        <div className="grid gap-5 pb-20 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} {...project} index={index} />
          ))}
        </div>
      </section>
    </main>
  );
}
