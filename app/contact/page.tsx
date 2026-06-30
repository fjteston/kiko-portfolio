import Link from "next/link";

export const unstable_instant = { prefetch: "static" };

const contactMethods = [
  {
    label: "Email",
    value: "fjteston@yahoo.com",
    href: "mailto:fjteston@yahoo.com",
    action: "Send email",
  },
  {
    label: "Phone",
    value: "+63 998 994 6485",
    href: "tel:+639989946485",
    action: "Call now",
  },
];

export default function ContactPage() {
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

          <Link
            href="/projects"
            className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-neutral-950 transition duration-300 hover:-translate-y-0.5 hover:bg-black/[0.03] dark:border-white/15 dark:text-white dark:hover:bg-white/10"
          >
            Projects
          </Link>
        </nav>

        <header className="apple-reveal py-16 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-700 dark:text-teal-300">
            Contact
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-7xl">
            Let&apos;s build something focused, useful, and polished.
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-neutral-600 dark:text-neutral-300">
            Reach out for software engineering leadership, React work, iOS
            development, or visionOS product experiences.
          </p>
        </header>

        <div className="grid gap-5 pb-20 md:grid-cols-2">
          {contactMethods.map((method, index) => (
            <a
              key={method.label}
              href={method.href}
              className="apple-card group flex min-h-64 flex-col justify-between rounded-[2rem] border border-black/10 bg-white/80 p-7 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl transition duration-500 ease-out hover:-translate-y-2 hover:scale-[1.01] hover:shadow-[0_32px_100px_rgba(15,23,42,0.14)] dark:border-white/10 dark:bg-white/[0.07] dark:shadow-[0_24px_80px_rgba(0,0,0,0.26)]"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700 dark:text-teal-300">
                  {method.label}
                </p>
                <p className="mt-6 break-words text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                  {method.value}
                </p>
              </div>

              <span className="mt-8 text-sm font-semibold text-neutral-600 transition group-hover:text-neutral-950 dark:text-neutral-300 dark:group-hover:text-white">
                {method.action}
              </span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
