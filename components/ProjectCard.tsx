type Props = {
  title: string;
  role: string;
  tech: string[];
  description: string;
  impact: string;
  index?: number;
};

export default function ProjectCard({
  title,
  role,
  tech,
  description,
  impact,
  index = 0,
}: Props) {
  return (
    <article
      className="apple-card group flex min-h-80 flex-col justify-between rounded-[2rem] border border-black/10 bg-white/80 p-7 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl transition duration-500 ease-out hover:-translate-y-2 hover:scale-[1.01] hover:shadow-[0_32px_100px_rgba(15,23,42,0.14)] dark:border-white/10 dark:bg-white/[0.07] dark:shadow-[0_24px_80px_rgba(0,0,0,0.26)]"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <div>
        <div className="mb-8 flex items-center justify-between gap-4">
          <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
            {role}
          </p>
          <span className="rounded-full border border-black/10 px-3 py-1 text-xs font-medium text-neutral-600 transition group-hover:border-black/20 group-hover:text-black dark:border-white/10 dark:text-neutral-300 dark:group-hover:border-white/25 dark:group-hover:text-white">
            {impact}
          </span>
        </div>

        <h3 className="max-w-lg text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">
          {title}
        </h3>

        <p className="mt-5 text-base leading-7 text-neutral-600 dark:text-neutral-300">
          {description}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full bg-neutral-100 px-3 py-1 text-sm font-medium text-neutral-700 dark:bg-white/10 dark:text-neutral-200"
          >
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}
