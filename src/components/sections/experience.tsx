"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { RESUME_DOWNLOAD_NAME, RESUME_HREF } from "@/components/layout/nav-links";

type Role = {
  company: string;
  title: string;
  period: string;
  location: string;
  description?: string[];
};

const roles: Role[] = [
  {
    company: "easyspecs.ai",
    title: "Backend Engineer",
    period: "Oct 2025 - Present",
    location: "Spain (Remote)",
  },
  {
    company: "Manom",
    title: "Backend Engineer",
    period: "Jul 2024 - Sep 2025",
    location: "Lagos (Remote)",
  },
  {
    company: "Edo State Information and Communication Technology Agency",
    title: "System Administrator (Internship)",
    period: "Aug 2024 - Jan 2025",
    location: "Benin City (On-site)",
  },
  {
    company: "Freelance",
    title: "Backend Engineer",
    period: "Aug 2023 - Present",
    location: "Remote",
  },
];

function renderBold(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 pb-16 sm:scroll-mt-24 sm:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45 }}
        className="max-w-2xl"
      >
        <p className="section-label">Index 02</p>
        <h2 className="section-heading">Experience</h2>
        <p className="prose-body mb-4">
          Building production systems across fintech, enterprise SaaS, and
          developer tooling - from early-stage startups to client engagements.
        </p>
        <Link
          href={RESUME_HREF}
          download={RESUME_DOWNLOAD_NAME}
          className="btn-secondary mb-10"
        >
          Download resume
        </Link>
      </motion.div>

      <ol className="relative ml-1 border-l border-border pl-8 sm:ml-2 sm:pl-10">
        {roles.map((role, index) => (
          <motion.li
            key={`${role.company}-${role.title}`}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.2) }}
            className="relative pb-10 last:pb-0"
          >
            <span
              aria-hidden
              className="absolute left-[calc(-2rem-0.5px)] top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-background sm:left-[calc(-2.5rem-0.5px)]"
            />
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {role.period} &middot; {role.location}
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
              {role.company}
            </h3>
            <p className="mt-1 text-[15px] text-ink-soft sm:text-base">{role.title}</p>
            {role.description && (
              <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-accent sm:text-[15px]">
                {role.description.map((line) => (
                  <li key={line}>{renderBold(line)}</li>
                ))}
              </ul>
            )}
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
