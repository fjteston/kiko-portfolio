import Link from "next/link";

import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)] [background-image:linear-gradient(180deg,rgba(255,255,255,0.72),rgba(255,255,255,0)_34%)] dark:[background-image:linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0)_34%)]">
      <section className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-center px-6 py-20 sm:px-8">
        <div className="apple-reveal max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-700 dark:text-teal-300">
            Portfolio
          </p>

          <h1 className="mt-5 text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-7xl">
            Francis Jason Teston
          </h1>

          <h2 className="mt-5 text-2xl font-medium text-neutral-600 dark:text-neutral-300">
            Associate Manager - Software Engineering
          </h2>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-neutral-600 dark:text-neutral-300">
            Software engineer with 13+ years of experience building web, mobile,
            and spatial computing applications. Specialized in React.js,
            Swift/iOS, and visionOS development.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              View Projects
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-black/10 px-6 py-3 text-sm font-semibold text-neutral-950 transition duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:border-black/20 hover:bg-black/[0.03] dark:border-white/15 dark:text-white dark:hover:border-white/30 dark:hover:bg-white/10"
            >
              Contact
            </Link>

            <a
              href="/Francis Jason Teston CV.pdf"
              download
              className="inline-flex items-center justify-center rounded-full border border-black/10 px-6 py-3 text-sm font-semibold text-neutral-950 transition duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:border-black/20 hover:bg-black/[0.03] dark:border-white/15 dark:text-white dark:hover:border-white/30 dark:hover:bg-white/10"
            >
              Download Resume
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 sm:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700 dark:text-teal-300">
              Selected work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">
              Project highlights
            </h2>
          </div>

          <Link
            href="/projects"
            className="hidden text-sm font-semibold text-neutral-600 transition hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white sm:inline"
          >
            All projects
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} {...project} index={index} />
          ))}
        </div>
      </section>
    </main>
  );
}
