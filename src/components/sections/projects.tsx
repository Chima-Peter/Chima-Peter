"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  isPrimaryProjectLink,
  projectLinks,
  projects,
  type Project,
} from "@/data/projects";

function ProjectMedia({ project }: { project: Project }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!project.image) return;
    let cancelled = false;
    const probe = new window.Image();
    probe.onload = () => {
      if (!cancelled) setReady(true);
    };
    probe.src = project.image;
    return () => {
      cancelled = true;
    };
  }, [project.image]);

  return (
    <div className="hud-scanlines hud-grid relative aspect-[16/9] overflow-hidden border border-accent/30 bg-ink/[0.04] dark:bg-ink/[0.08]">
      {project.image && ready ? (
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 1024px) 100vw, 640px"
          className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.04]"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-start justify-end gap-1 p-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            {project.image ? "Loading visual" : "No visual feed"}
          </span>
          <span className="font-display text-2xl font-semibold text-ink/30">
            {project.image ? project.title : "API node // headless"}
          </span>
        </div>
      )}
    </div>
  );
}

function ExternalIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M14 4h6m0 0v6m0-6L10 14"
      />
    </svg>
  );
}

function Brackets() {
  const base = "pointer-events-none absolute h-3.5 w-3.5 border-accent";
  return (
    <>
      <span aria-hidden className={`${base} -left-px -top-px border-l-2 border-t-2`} />
      <span aria-hidden className={`${base} -right-px -top-px border-r-2 border-t-2`} />
      <span aria-hidden className={`${base} -bottom-px -left-px border-b-2 border-l-2`} />
      <span aria-hidden className={`${base} -bottom-px -right-px border-b-2 border-r-2`} />
    </>
  );
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function ProjectEntry({
  project,
  index,
  total,
  active,
  onActivate,
}: {
  project: Project;
  index: number;
  total: number;
  active: boolean;
  onActivate: (i: number) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const links = projectLinks(project);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center", "end start"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [14, 0, -10]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.93, 1, 0.96]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.15, 1, 1, 0.25]);

  return (
    <div className="[perspective:1400px]">
      <motion.article
        ref={ref}
        id={`project-${index + 1}`}
        style={reduce ? undefined : { rotateX, scale, opacity }}
        onViewportEnter={() => onActivate(index)}
        viewport={{ margin: "-45% 0px -45% 0px" }}
        className={`group relative origin-center border bg-surface/70 p-4 backdrop-blur-sm transition-[border-color,box-shadow] duration-500 sm:p-6 ${
          active
            ? "border-accent/60 shadow-[0_0_40px_-12px_rgb(var(--accent)/0.55)]"
            : "border-border"
        }`}
      >
        <Brackets />

        <div className="mb-4 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:text-[11px]">
          <span>
            <span className="text-accent">PRJ-{pad(index + 1)}</span>
            <span className="mx-2 text-border">//</span>
            {project.category}
          </span>
          <span className="flex items-center gap-2">
            <span
              aria-hidden
              className="hud-blink h-1.5 w-1.5 rounded-full bg-accent"
            />
            {links.length > 0 ? "Online" : "Internal"}
          </span>
        </div>

        <ProjectMedia project={project} />

        <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {project.title}
        </h3>

        <div className="mt-4 grid gap-4 text-sm leading-relaxed sm:text-[15px] md:grid-cols-2 md:gap-6">
          <div className="border-l border-accent/40 pl-4">
            <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              Problem
            </p>
            <p className="text-ink-soft">{project.problem}</p>
          </div>
          <div className="border-l border-accent/40 pl-4">
            <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              Solution
            </p>
            <p className="text-muted">{project.description}</p>
          </div>
        </div>

        <div className="mt-5">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Modules [{pad(project.tech.length)}]
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span key={tech} className="tech-chip">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 border-t border-dashed border-border pt-5">
          {links.length > 0 ? (
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    isPrimaryProjectLink(item)
                      ? "btn-primary w-full sm:w-auto"
                      : "btn-secondary w-full sm:w-auto"
                  }
                >
                  {item.label}
                  <ExternalIcon />
                </Link>
              ))}
            </div>
          ) : (
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Access restricted - internal API, no public website or repo
            </p>
          )}
        </div>

        <p className="mt-4 text-right font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          Entry {pad(index + 1)} / {pad(total)}
        </p>
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const total = projects.length;
  const current = projects[active];

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 60%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const jumpTo = (i: number) => {
    document
      .getElementById(`project-${i + 1}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="projects" className="scroll-mt-20 pb-16 sm:scroll-mt-24 sm:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45 }}
        className="mb-10 max-w-2xl sm:mb-14"
      >
        <p className="section-label">Index 02</p>
        <h2 className="section-heading">Selected work</h2>
        <p className="prose-body">
          Production systems across AI tooling, commerce, and SaaS. Scroll the
          archive - each entry shows the problem it solved and where to open it.
        </p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
        {/* HUD rail */}
        <aside className="sticky top-14 z-20 -mx-4 border-y border-border bg-background/85 px-4 py-3 backdrop-blur-md sm:top-16 sm:-mx-6 sm:px-6 lg:top-28 lg:z-0 lg:mx-0 lg:self-start lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
          <div className="flex items-center gap-4 lg:block">
            <div className="flex items-baseline gap-2 lg:block">
              <span className="font-display text-4xl font-semibold tabular-nums text-accent sm:text-5xl lg:text-7xl">
                {pad(active + 1)}
              </span>
              <span className="font-mono text-xs text-muted lg:ml-0 lg:block">
                / {pad(total)}
              </span>
            </div>

            <div className="min-w-0 flex-1 lg:mt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Now viewing
              </p>
              <p className="truncate font-display text-base font-semibold text-ink lg:whitespace-normal">
                {current.title}
              </p>
            </div>
          </div>

          {/* mobile progress */}
          <div className="mt-3 h-px bg-border lg:hidden">
            <motion.div
              style={{ scaleX: progress }}
              className="h-full origin-left bg-accent"
            />
          </div>

          {/* desktop vertical rail */}
          <div className="relative mt-8 hidden lg:block">
            <div className="absolute inset-y-1 left-[5px] w-px bg-border" />
            <motion.div
              style={{ scaleY: progress }}
              className="absolute inset-y-1 left-[5px] w-px origin-top bg-accent"
            />
            <ul className="relative space-y-3">
              {projects.map((project, i) => (
                <li key={project.title}>
                  <button
                    type="button"
                    onClick={() => jumpTo(i)}
                    aria-current={i === active}
                    className={`flex w-full items-center gap-4 text-left font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      i === active ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`h-[11px] w-[11px] shrink-0 border transition-colors ${
                        i === active
                          ? "border-accent bg-accent"
                          : i < active
                            ? "border-accent bg-background"
                            : "border-border bg-background"
                      }`}
                    />
                    <span className="truncate">
                      {pad(i + 1)} {project.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              <span className="hud-blink text-accent">&#9679;</span> Archive
              link stable
            </p>
          </div>
        </aside>

        {/* scroll-driven dossier list */}
        <div ref={listRef} className="space-y-10 sm:space-y-14">
          {projects.map((project, index) => (
            <ProjectEntry
              key={project.title}
              project={project}
              index={index}
              total={total}
              active={index === active}
              onActivate={setActive}
            />
          ))}
        </div>
      </div>

      <div className="mt-12">
        <Link
          href="https://github.com/chima-peter"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          View all on GitHub
          <ExternalIcon />
        </Link>
      </div>
    </section>
  );
}
