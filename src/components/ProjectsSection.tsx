"use client";

import projectsData from "@/data/projects.json";
import type { Project } from "@/types/project";
import { motion, useReducedMotion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

const projects = projectsData as Project[];
const featured = projects.filter((p) => p.featured);
const more = projects.filter((p) => !p.featured);

const GITHUB_PROFILE = "https://github.com/nonlooped";

const EASE = [0.22, 1, 0.36, 1] as const;

function StackPills({ stack, compact = false }: { stack: string[]; compact?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
      {stack.map((tech) => (
        <li
          key={tech}
          className={`stack-pill ${compact ? "stack-pill-sm" : ""}`}
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const base =
    "focus-ring group/link inline-flex items-center gap-2 font-mono font-semibold uppercase min-h-11 transition-colors";
  const size = compact
    ? "text-[0.65rem] tracking-[0.18em]"
    : "text-xs tracking-[0.2em]";

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
      {project.website && (
        <a
          href={project.website}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} ${size} text-primary hover:text-foreground`}
        >
          Visit site
          <span
            aria-hidden
            className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          >
            ↗
          </span>
          <span className="sr-only"> for {project.name} (opens in new tab)</span>
        </a>
      )}
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${size} ${
          project.website
            ? "text-muted-foreground hover:text-primary"
            : "text-primary hover:text-foreground"
        }`}
      >
        Source on GitHub
        <span
          aria-hidden
          className="transition-transform duration-200 group-hover/link:translate-x-0.5"
        >
          →
        </span>
        <span className="sr-only"> for {project.name} (opens in new tab)</span>
      </a>
    </div>
  );
}

function ProjectShowcase({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const href = project.website ?? project.github;

  return (
    <motion.article
      id={`project-${project.slug}`}
      aria-labelledby={`project-${project.slug}-title`}
      className="project-row group relative grid gap-4 border-t border-border-theme py-10 md:grid-cols-[3.5rem_minmax(0,1fr)] md:gap-x-10 md:py-12"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <span
        className="font-mono text-xs font-semibold tabular-nums text-primary/70 transition-colors group-hover:text-primary md:pt-1.5"
        aria-hidden
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="flex min-w-0 flex-col gap-3 md:gap-4">
        <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
          {project.category}
        </p>
        <h3
          id={`project-${project.slug}-title`}
          className="text-display text-2xl font-black uppercase leading-[0.95] text-foreground md:text-3xl"
        >
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring transition-colors hover:text-primary"
          >
            {project.name}
          </a>
        </h3>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground text-prose md:text-lg">
          {project.description}
        </p>
        <div className="mt-1">
          <StackPills stack={project.stack} />
        </div>
        <ProjectLinks project={project} />
      </div>
    </motion.article>
  );
}

function OpenSourceCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const href = project.website ?? project.github;

  return (
    <motion.li
      id={`project-${project.slug}`}
      className="oss-card group flex flex-col gap-3 p-6"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: EASE }}
    >
      <p className="font-mono text-[0.625rem] font-semibold uppercase tracking-[0.24em] text-primary/80">
        {project.category}
      </p>
      <h4 className="text-display text-lg font-black uppercase leading-tight text-foreground">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring transition-colors hover:text-primary"
        >
          {project.name}
        </a>
      </h4>
      <p className="text-sm leading-relaxed text-muted-foreground text-prose">
        {project.description}
      </p>
      <div className="mt-auto flex flex-col gap-2 pt-2">
        <StackPills stack={project.stack} compact />
        <ProjectLinks project={project} compact />
      </div>
    </motion.li>
  );
}

export default function ProjectsSection() {
  return (
    <section
      className="section-y px-6"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className="section-wrap">
        <header className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
          <h2
            id="projects-heading"
            className="text-display mb-5 text-4xl font-black uppercase leading-[0.95] text-foreground md:text-6xl"
          >
            Shipped{" "}
            <span className="text-primary">work</span>
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground text-prose">
            Four public builds across agentic workspaces, desktop apps, Roblox
            Luau tooling, and realtime systems.
          </p>
        </header>

        <div className="mx-auto max-w-3xl border-b border-border-theme">
          {featured.map((project, index) => (
            <ProjectShowcase
              key={project.slug}
              project={project}
              index={index}
            />
          ))}
        </div>

        {more.length > 0 && (
          <div
            className="mx-auto mt-20 max-w-5xl md:mt-28"
            role="region"
            aria-labelledby="more-oss-heading"
          >
            <div className="mb-8 flex items-center gap-4 md:mb-10">
              <h3
                id="more-oss-heading"
                className="shrink-0 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-foreground"
              >
                More open source
              </h3>
              <span className="h-px flex-1 bg-border-theme" aria-hidden />
              <span
                className="font-mono text-xs tabular-nums text-muted-foreground"
                aria-hidden
              >
                {String(more.length).padStart(2, "0")}
              </span>
            </div>
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
              {more.map((project, index) => (
                <OpenSourceCard
                  key={project.slug}
                  project={project}
                  index={index}
                />
              ))}
            </ul>
          </div>
        )}

        <div className="mt-14 flex justify-center md:mt-20">
          <a
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring btn-secondary inline-flex items-center gap-3"
          >
            <FaGithub className="h-4 w-4" aria-hidden />
            All repos on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
