"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Exchange = {
  question: string;
  answer: string;
  chips?: string[];
  link?: { label: string; href: string };
  reaction?: string;
};

/** When I started building software professionally: August 2023. */
const START_YEAR = 2023;
const START_MONTH = 7; // 0-indexed (August)

function yearsSinceStart() {
  const now = new Date();
  let years = now.getFullYear() - START_YEAR;
  if (now.getMonth() < START_MONTH) years -= 1;
  return Math.max(years, 1);
}

const YEARS_EXPERIENCE = yearsSinceStart();

const exchanges: Exchange[] = [
  {
    question: "So, who are you?",
    answer:
      "I'm a **Software Engineer** who enjoys turning complex ideas into software that actually works. I spend most of my time building backend systems, fintech products, developer tools, and AI-powered applications.",
    reaction: "👋",
  },
  {
    question: "How long have you been doing this?",
    answer: `About **${YEARS_EXPERIENCE}+ years** of building software professionally, since August ${START_YEAR}. It started with freelance client work, then moved through fintech at Manom and an IT internship with the Edo State ICT Agency, and now backend engineering at easyspecs.ai.`,
    link: { label: "See the full timeline", href: "#experience" },
    reaction: "⏳",
  },
  {
    question: "What do you work with?",
    answer:
      "My everyday toolkit revolves around **TypeScript, Python, and Go**. I build APIs, design backend architectures, work with databases, and build distributed systems. I'm also comfortable with Kafka, RabbitMQ, Redis, Docker, and cloud infrastructure.",
    chips: ["TypeScript", "Python", "Go", "Kafka", "RabbitMQ", "Redis", "Docker"],
  },
  {
    question: "What have you been building?",
    answer:
      "Quite a few things! **EasySpecs** is a developer tool for orchestrating AI coding agents and workflows. **Manom** is a fintech platform built to support businesses across Africa. I've also worked on AI applications involving RAG pipelines, LLM integrations, and multi-agent orchestration.",
    link: { label: "Open the project archive", href: "#projects" },
    reaction: "🚀",
  },
  {
    question: "What gets you excited about engineering?",
    answer:
      "Solving problems that aren't immediately obvious. I enjoy figuring out how different pieces of a system fit together, making architectures more reliable, and finding better ways to build and ship software.",
    reaction: "🧩",
  },
  {
    question: "What's beyond writing code?",
    answer:
      "I like understanding the bigger picture: **system design, infrastructure, scalability**, and the decisions that make software reliable in production. I enjoy taking ownership of products from the initial idea to deployment.",
  },
  {
    question: "Anything else?",
    answer:
      "I'm always exploring something new, breaking things (occasionally on purpose), and learning how to build better systems. There's usually another interesting engineering rabbit hole waiting to be explored.",
    reaction: "🕳️",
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

function TypingDots() {
  return (
    <div
      className="flex items-center gap-1.5 px-1 py-2"
      aria-label="Chima is typing"
      role="status"
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-accent"
          animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.15,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function Avatar() {
  return (
    <span
      aria-hidden
      className="relative mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-accent/50 bg-accent/10 font-mono text-[10px] font-semibold tracking-wider text-accent sm:h-9 sm:w-9"
    >
      CP
      <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-background bg-accent" />
    </span>
  );
}

function ExchangeRow({ item, index }: { item: Exchange; index: number }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"idle" | "typing" | "done">(
    reduce ? "done" : "idle",
  );
  const started = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);

  const start = () => {
    if (started.current) return;
    started.current = true;
    if (reduce) {
      setPhase("done");
      return;
    }
    // question lands, then Chima "types" for a beat proportional to the answer
    timers.current.push(setTimeout(() => setPhase("typing"), 450));
    const typingFor = Math.min(600 + item.answer.length * 4, 1900);
    timers.current.push(setTimeout(() => setPhase("done"), 450 + typingFor));
  };

  const time = `${String(9 + Math.floor(index / 2)).padStart(2, "0")}:${String(
    (index * 17 + 4) % 60,
  ).padStart(2, "0")}`;

  return (
    <motion.li
      onViewportEnter={start}
      viewport={{ margin: "0px 0px -20% 0px", once: true }}
      className="space-y-4"
    >
      {/* visitor question */}
      <motion.div
        initial={reduce ? false : { opacity: 0, x: 28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className="flex flex-col items-end"
      >
        <div className="max-w-[85%] border border-ink/15 bg-ink px-4 py-2.5 text-sm text-surface sm:text-[15px]">
          {item.question}
        </div>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          you &middot; {time}
        </span>
      </motion.div>

      {/* Chima's reply */}
      <div className="flex min-h-[3.25rem] items-start gap-3">
        <Avatar />
        <div className="min-w-0 max-w-[92%] sm:max-w-[85%]">
          <AnimatePresence mode="wait" initial={false}>
            {phase === "typing" && (
              <motion.div
                key="typing"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                className="inline-block origin-left border border-border bg-surface/80 px-3"
              >
                <TypingDots />
              </motion.div>
            )}

            {phase === "done" && (
              <motion.div
                key="answer"
                initial={reduce ? false : { opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 26 }}
                className="origin-left"
              >
                <div className="relative border border-border bg-surface/80 px-4 py-3 text-[15px] leading-relaxed text-ink-soft backdrop-blur-sm sm:text-base">
                  <span
                    aria-hidden
                    className="absolute -left-px top-0 h-full w-0.5 bg-accent"
                  />
                  <p>{renderBold(item.answer)}</p>

                  {item.chips && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.chips.map((chip, i) => (
                        <motion.span
                          key={chip}
                          initial={reduce ? false : { opacity: 0, scale: 0.7 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.15 + i * 0.05 }}
                          className="tech-chip"
                        >
                          {chip}
                        </motion.span>
                      ))}
                    </div>
                  )}

                  {item.link && (
                    <Link
                      href={item.link.href}
                      className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent underline-offset-4 hover:underline"
                    >
                      {item.link.label}
                      <span aria-hidden>&rarr;</span>
                    </Link>
                  )}

                  {item.reaction && (
                    <motion.span
                      initial={reduce ? false : { scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        delay: 0.5,
                        type: "spring",
                        stiffness: 420,
                        damping: 12,
                      }}
                      aria-hidden
                      className="absolute -bottom-3 right-3 border border-border bg-background px-1.5 py-0.5 text-sm leading-none"
                    >
                      {item.reaction}
                    </motion.span>
                  )}
                </div>
                <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  chima &middot; {time}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.li>
  );
}

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 pb-16 sm:scroll-mt-24 sm:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45 }}
        className="grid gap-8 border-t border-border pt-10 md:grid-cols-[8rem_1fr] md:gap-12 lg:grid-cols-[10rem_1fr]"
      >
        <p className="section-label md:pt-1">Index 00</p>
        <div className="min-w-0 max-w-2xl">
          <h2 className="section-heading">About</h2>
          <p className="prose-body mb-8">
            Skip the bio. Here&apos;s the conversation people usually end up
            having with me.
          </p>

          <div className="border border-border bg-surface/40">
            {/* chat window chrome */}
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:text-[11px]">
              <span className="flex items-center gap-2">
                <span
                  aria-hidden
                  className="hud-blink h-1.5 w-1.5 rounded-full bg-accent"
                />
                chat &middot; chima.peter
              </span>
              <span className="text-accent">online</span>
            </div>

            <ol className="space-y-8 p-4 sm:space-y-10 sm:p-6">
              {exchanges.map((item, i) => (
                <ExchangeRow key={item.question} item={item} index={i} />
              ))}
            </ol>

            {/* fake input bar that actually goes somewhere */}
            <Link
              href="#contact"
              className="group flex items-center justify-between gap-3 border-t border-border px-4 py-3 font-mono text-xs text-muted transition-colors hover:bg-accent/5 hover:text-ink sm:text-sm"
            >
              <span className="flex items-center gap-2">
                <span aria-hidden className="text-accent">
                  &gt;
                </span>
                Ask me something else
                <span
                  aria-hidden
                  className="hud-blink inline-block h-4 w-1.5 bg-accent"
                />
              </span>
              <span className="uppercase tracking-[0.16em] transition-transform group-hover:translate-x-0.5">
                Send &rarr;
              </span>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
