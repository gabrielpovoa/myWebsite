import Image from "next/image";
import clsx from "clsx";
import { FiArrowUpRight } from "react-icons/fi";
import { projectsData } from "@/lib/data";

type ProjectProps = (typeof projectsData)[number] & { featured?: boolean };

export const Project = ({ title, url, problem, decisions, imageUrl, tags, featured = false }: ProjectProps) => {
  const isRepo = url.includes("github.com");

  return (
    <article
      className={clsx(
        "card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-accent-400/60 hover:shadow-xl hover:shadow-accent-500/10",
        featured && "lg:flex-row"
      )}
    >
      <div
        className={clsx(
          "flex items-center justify-center border-b border-zinc-200 bg-gradient-to-br from-accent-100 to-zinc-100 p-5 sm:p-8 dark:border-white/10 dark:from-accent-500/15 dark:to-zinc-900",
          featured && "lg:w-1/2 lg:border-b-0 lg:border-r"
        )}
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-lg shadow-lg ring-1 ring-black/5 dark:ring-white/10">
          <Image
            src={imageUrl}
            alt={`Tela do projeto ${title}`}
            fill
            sizes="(min-width: 1024px) 520px, 90vw"
            className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </div>

      <div className={clsx("flex flex-1 flex-col p-6 sm:p-8", featured && "lg:w-1/2")}>
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 transition hover:border-accent-500 hover:text-accent-600 dark:border-white/15 dark:text-zinc-300 dark:hover:text-accent-300"
          >
            {isRepo ? "Ver código" : "Ver site"}
            <FiArrowUpRight />
            <span className="sr-only"> de {title} (abre em nova aba)</span>
          </a>
        </div>

        <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">{problem}</p>

        <p className="mt-6 font-mono text-xs uppercase tracking-wider text-zinc-500">Decisões técnicas</p>
        <ul className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          {decisions.map((decision) => (
            <li key={decision} className="flex gap-3">
              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
              {decision}
            </li>
          ))}
        </ul>

        <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Stack">
          {tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};
