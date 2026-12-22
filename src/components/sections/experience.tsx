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
    description: [
      "Co-built the **EasySpecs headless CLI** (TypeScript, Node.js, Commander.js), surpassing **5,000 installs**, with a Factory → Pipeline → Workstation architecture orchestrating AI agent workflows across six pipelines, supporting up to **64 concurrent agents** through adaptive duration-based scaling.",
      "Engineered **isolated Git worktree execution** with JSON snapshot persistence, interruption recovery, and automated stale-worktree cleanup, reducing redundant executions and saving up to **30% in rerun compute costs**.",
      "Architected an **event-driven AI content generation platform** integrating FastAPI, PostgreSQL, and Neo4j, implementing a CDC-driven transactional outbox with Kafka to ensure reliable event propagation and consistency across relational and graph databases.",
      "Implemented schema-validated **JSON Patch (RFC 6902)** for incremental LLM-powered document editing, **reducing token consumption by 60%**, and built bidirectional REST API cloud synchronization with batch uploads/downloads, authentication, and context caching.",
      "Provisioned **AWS infrastructure** (ECS/Fargate, Lambda, S3) using Pulumi and implemented **GitLab CI/CD pipelines** for reproducible deployments across development, staging, and production.",
    ],
  },
  {
    company: "Manom",
    title: "Backend Engineer",
    period: "Jul 2024 - Sep 2025",
    location: "Lagos (Remote)",
    description: [
      "Engineered a modular **NestJS/TypeScript fintech platform** enabling multi-currency wallet management, organization-wide payroll, and invoicing for freelancers and SMEs, alongside accounting, subscriptions, CRM, and analytics.",
      "Integrated **Paystack, NOWPayments, and Finecore** to expand payment capabilities across fiat and cryptocurrency transactions, virtual accounts, bank transfers, foreign exchange, wallet operations, and identity verification.",
      "Automated end-to-end **invoice processing**, enabling partial payments, fiat/crypto checkout, on-demand PDF generation, Supabase cloud storage, scheduled invoice delivery, and automated overdue reminders.",
      "Developed a **Gemini-powered financial assistant** using LangGraph and FastAPI, automating six business workflows, including invoice generation, onboarding, subscription management, FAQs, and financial-data retrieval, with persistent MongoDB chat history.",
      "Delivered **production-ready infrastructure on Azure VPS**, enabling real-time customer-group-based SSE notifications and automated deployments through Docker Swarm and GitHub Actions, with Nginx, automated TLS, structured logging, health checks, rolling deployments, and rollback protection.",
    ],
  },
  {
    company: "Edo State Information and Communication Technology Agency",
    title: "System Administrator (Internship)",
    period: "Aug 2024 - Jan 2025",
    location: "Benin City (On-site)",
    description: [
      "Supported **enterprise IT operations** through **Microsoft 365** and **Active Directory** administration.",
      "Assisted with **user account provisioning**, **access control**, permission assignment, and authorization management for government staff.",
      "Configured **network connectivity** and integrated new and existing workstations into the organization's network.",
      "Set up, deployed, and maintained **end-user devices**, ensuring proper system configuration and network access.",
      "Supported day-to-day **IT infrastructure operations**, **identity management**, and end-user computing services.",
    ],
  },
  {
    company: "Freelance",
    title: "Freelancer",
    period: "Aug 2022 - Present",
    location: "Remote",
    description: [
      "Developed an **AI-powered study platform** combining document ingestion, hybrid search, and personalized RAG tutoring with long-term memory. Automated generation of chapter summaries, study notes, mnemonics, and quizzes, alongside timed practice exams and real-time WebSocket/SSE interactions.",
      "Built a **podcast-driven logistics media platform** consolidating episodes, video interviews, documentaries, and articles into a unified content experience. Delivered paginated APIs, editorial moderation, guest applications, multi-platform podcast distribution, and SEO-driven content discovery.",
      "Engineered a **multi-market e-commerce platform** integrating catalogue management, checkout, order processing, Paystack payments and refunds, multi-warehouse inventory, fulfillment, shipment tracking, promotions, and loyalty programs. Implemented scoped RBAC and real-time notifications to support customer and staff operations.",
    ],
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
              className="absolute -left-[2.05rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-canvas sm:-left-[2.55rem]"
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
