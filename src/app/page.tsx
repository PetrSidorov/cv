"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const CV_URL =
  "https://docs.google.com/document/d/17WJqDpGHLVUhniuVABfYv54Kn4zcs9_hIxtMfcJ4e0g/export?format=pdf";
const DEMO_URL = "https://easy-connect-app.vercel.app/demo";

const experience = [
  {
    company: "Easy Connect",
    period: "OCT 2023 — PRESENT",
    role: "Frontend Developer · product engineering",
    context: "Independent product · SaaS",
    intro:
      "Building an AI-powered customer support platform from the ground up, connecting real-time conversations, AI assistance, and human handover.",
    achievements: [
      "Engineered a live messaging experience with automated handover from AI to human agents.",
      "Created a reusable UI kit to make the product faster to extend and more consistent.",
      "Built the type-safe client–server layer with tRPC, Drizzle, and Zod.",
    ],
    stack: ["Next.js", "TypeScript", "React", "tRPC", "PostgreSQL"],
    href: DEMO_URL,
    linkLabel: "Explore the live product",
  },
  {
    company: "Lincoln Labs",
    period: "JUL 2022 — SEP 2023",
    role: "Frontend Developer",
    context: "US-based venture studio · distributed team across 7+ countries",
    intro:
      "Worked across client products, from conversion-focused interfaces to internal tools used across a large network of websites.",
    achievements: [
      "Improved conversion by 5% through adaptive interfaces, dynamic forms, and Core Web Vitals work.",
      "Built a React contact management tool used across 100+ websites and led a gradual legacy code migration.",
      "Started working directly with clients after four months to clarify needs and prioritize features; mentored three developers through reviews and planning.",
    ],
    stack: ["React", "TypeScript", "Core Web Vitals", "Client collaboration"],
  },
  {
    company: "Navsy GPS Navigation Systems",
    period: "JAN 2021 — JUL 2022",
    role: "Frontend Developer",
    context: "50% market share in a 5M+ city · partners included Mercedes-Benz and BMW",
    intro:
      "Built operational interfaces for navigation and vehicle tracking, where clear information and reliable geospatial behavior mattered.",
    achievements: [
      "Implemented polygon geofencing for route zones, reducing fuel use by 30% across more than 10 districts.",
      "Upgraded a dealership dashboard tracking 50+ vehicle events, including collisions, theft, and geofence breaches.",
    ],
    stack: ["React", "Maps", "Geofencing", "Data visualization"],
  },
  {
    company: "Freelance",
    period: "JUN 2020 — JAN 2021",
    role: "Frontend Developer",
    context: "Independent client work",
    intro:
      "Delivered focused web experiences for early-stage products and high-traffic businesses.",
    achievements: [
      "Shipped 20+ SEO-focused landing pages for a B2B iGaming platform serving 30M+ users.",
      "Built a proptech landing page that helped attract 200K+ users and supported a €1.2M fundraise.",
    ],
    stack: ["JavaScript", "HTML", "CSS", "SEO"],
  },
];

const expertise = [
  {
    name: "Interfaces",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "SCSS", "Tailwind CSS", "Storybook"],
  },
  {
    name: "Application systems",
    items: ["Node.js", "NestJS", "tRPC", "REST APIs", "WebSockets", "SSR / SSG / ISR", "Caching"],
  },
  {
    name: "Data & state",
    items: ["PostgreSQL", "Drizzle ORM", "Redis", "TanStack Query", "Redux", "Zod", "next-intl"],
  },
  {
    name: "Architecture & security",
    items: ["Legacy migration", "Auth / refresh flows", "CORS", "CSP", "Client–server architecture"],
  },
  {
    name: "Quality & delivery",
    items: ["Vitest", "React Testing Library", "Cypress", "Playwright", "Core Web Vitals", "Git", "GitHub Actions", "Docker", "Webpack", "Vite", "Babel", "AWS", "Sentry", "Husky"],
  },
];

const chapterNames = [
  "Introduction",
  "Easy Connect",
  "Lincoln Labs",
  "Navsy GPS",
  "Freelance",
  "Technical expertise",
  "Contact",
];

const chapterEmblems = ["tower", "aphex", "vinyl", "burial", "umbrella", "star", "smile"] as const;

type ChapterEmblem = (typeof chapterEmblems)[number];

const emblemLabels: Record<ChapterEmblem, string> = {
  tower: "radio tower",
  aphex: "Aphex Twin inspired face",
  vinyl: "vinyl record",
  burial: "Burial inspired cross",
  umbrella: "umbrella",
  star: "geometric star",
  smile: "closed-eye smile",
};

function HeroEmblem({ kind }: { kind: ChapterEmblem }) {
  const shared = {
    className: "hero-emblem",
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.65,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    focusable: false,
    "aria-hidden": true as const,
  };

  switch (kind) {
    case "tower":
      return (
        <svg {...shared}>
          <circle cx="32" cy="7" r="2" fill="currentColor" stroke="none" />
          <path d="M32 11v44M27 17l-7 38M37 17l7 38M24 28h16M22 40h20M20 52h24" />
          <path d="M26 16c-4-3-6-7-6-12M38 16c4-3 6-7 6-12M20 21c-7-5-10-11-10-18M44 21c7-5 10-11 10-18" />
        </svg>
      );
    case "aphex":
      return (
        <svg {...shared}>
          <path d="M32 9c13 0 22 10 22 23S45 55 32 55 10 45 10 32 19 9 32 9Z" />
          <path d="M19 25c2-4 7-5 10-1M35 24c3-4 8-3 10 1M19 36c5 0 8 8 13 8s8-8 13-8" />
          <circle cx="24" cy="28" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="40" cy="28" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      );
    case "vinyl":
      return (
        <svg {...shared}>
          <circle cx="32" cy="32" r="25" />
          <circle cx="32" cy="32" r="20" />
          <circle cx="32" cy="32" r="14" />
          <circle cx="32" cy="32" r="7.5" />
          <circle cx="32" cy="32" r="1.5" fill="currentColor" stroke="none" />
          <path d="M32 24.5v-4M37.5 32h4" />
        </svg>
      );
    case "burial":
      return (
        <svg {...shared}>
          <path d="M29 7 35 25 53 12 40 29 58 32 40 36 52 53 35 40 32 58 28 40 11 52 24 35 6 32 24 28 12 11 29 24Z" />
          <path d="M31 17 33 27 45 18 37 30 48 32 37 34 45 45 34 37 32 48 30 37 19 45 27 34 16 32 27 30 19 19 30 27Z" />
        </svg>
      );
    case "umbrella":
      return (
        <svg {...shared}>
          <path d="M8 31a24 24 0 0 1 48 0H8Z" />
          <path d="M16 31c0 5 7 5 8 0 1 5 8 5 8 0 0 5 7 5 8 0 1 5 8 5 8 0M32 8v41c0 7-10 7-10 1" />
          <path d="M28 8c-5 2-9 7-10 13M36 8c5 2 9 7 10 13" />
        </svg>
      );
    case "star":
      return (
        <svg {...shared}>
          <path d="m32 6 7.6 17.1L58 25l-14 12.6L48 56 32 46l-16 10 4-18.4L6 25l18.4-1.9L32 6Z" />
          <path d="m14 16 36 32M50 16 14 48M8 32h48M32 7v50" />
        </svg>
      );
    case "smile":
      return (
        <svg {...shared}>
          <path d="M13 25c1 6 9 6 10 0M41 25c1 6 9 6 10 0M12 39c6 9 14 13 20 13s14-4 20-13" />
          <path d="M16 17c4-4 8-5 13-4M35 13c5-1 9 0 13 4" />
        </svg>
      );
  }
}

export default function Home() {
  const shellRef = useRef<HTMLElement>(null);
  const inversionTriggerRef = useRef<HTMLButtonElement>(null);
  const inversionOrbRef = useRef<HTMLDivElement>(null);
  const inversionRippleRef = useRef<SVGCircleElement>(null);
  const chapterContentRef = useRef<HTMLDivElement>(null);
  const chapterIndexRef = useRef(0);
  const moveToChapterRef = useRef<(targetIndex: number) => void>(() => {});
  const isInvertedRef = useRef(false);
  const isAnimatingRef = useRef(false);
  const hasEnteredRef = useRef(false);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isInverted, setIsInverted] = useState(false);

  const moveToChapter = (targetIndex: number) => {
    const trigger = inversionTriggerRef.current;
    const orb = inversionOrbRef.current;
    const ripple = inversionRippleRef.current;
    const rippleSvg = ripple?.ownerSVGElement;

    if (
      !trigger ||
      !orb ||
      !ripple ||
      !rippleSvg ||
      isAnimatingRef.current ||
      targetIndex === chapterIndexRef.current
    ) return;

    isAnimatingRef.current = true;
    const nextInverted = targetIndex % 2 === 1;
    const expand = nextInverted !== isInvertedRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduceMotion ? 0 : targetIndex === 5 ? 1.02 : targetIndex === 6 ? 0.98 : 0.9;
    const bounds = trigger.getBoundingClientRect();
    const originX = bounds.left + bounds.width / 2;
    const originY = bounds.top + bounds.height / 2;
    const initialClip = `circle(8px at ${originX}px ${originY}px)`;
    const expandedRadius = Math.hypot(window.innerWidth, window.innerHeight) + 2;
    const nextClip = expand
      ? `circle(${expandedRadius}px at ${originX}px ${originY}px)`
      : initialClip;
    const nextRadius = expand ? expandedRadius : 8;

    if (expand) {
      gsap.set(orb, { display: "block", clipPath: initialClip });
      gsap.set(ripple, { attr: { cx: originX, cy: originY, r: 8 } });
      gsap.set(rippleSvg, { visibility: "visible" });
    }

    const swapChapter = () => {
      const content = chapterContentRef.current;
      const update = () => {
        chapterIndexRef.current = targetIndex;
        setChapterIndex(targetIndex);
      };

      if (!content || duration === 0) {
        update();
        return;
      }

      gsap.set(content, { transformPerspective: 1200, transformOrigin: "50% 50%" });
      gsap.to(content, {
        autoAlpha: 0,
        scale: 0.965,
        z: -70,
        y: 12,
        filter: "blur(3px)",
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          update();
          gsap.fromTo(
            content,
            { autoAlpha: 0, scale: 0.96, z: -110, y: 8, filter: "blur(5px)" },
            {
              autoAlpha: 1,
              scale: 1,
              z: 0,
              y: 0,
              filter: "blur(0px)",
              duration: 0.42,
              ease: "power3.out",
              clearProps: "filter,transform",
            },
          );
        },
      });
    };

    gsap.timeline({
      onComplete: () => {
        shellRef.current?.classList.toggle("theme-light", nextInverted);
        isInvertedRef.current = nextInverted;
        setIsInverted(nextInverted);
        gsap.set(orb, { display: "none" });
        gsap.set(rippleSvg, { visibility: "hidden" });
        isAnimatingRef.current = false;
      },
    })
      .to(orb, { clipPath: nextClip, duration, ease: "power3.inOut" }, 0)
      .to(ripple, { attr: { r: nextRadius }, duration, ease: "power3.inOut" }, 0)
      .call(swapChapter, [], duration * 0.3);
  };

  moveToChapterRef.current = moveToChapter;

  const goForward = () => {
    moveToChapter((chapterIndexRef.current + 1) % chapterNames.length);
  };

  const goBack = () => {
    if (chapterIndexRef.current > 0) {
      moveToChapter(chapterIndexRef.current - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;

      const target = event.target instanceof HTMLElement ? event.target : null;
      if (target?.isContentEditable || target?.closest("input, textarea, select, [contenteditable='true']")) return;

      if (event.key === "ArrowRight") {
        event.preventDefault();
        moveToChapterRef.current((chapterIndexRef.current + 1) % chapterNames.length);
      } else if (event.key === "ArrowLeft") {
        if (chapterIndexRef.current > 0) {
          event.preventDefault();
          moveToChapterRef.current(chapterIndexRef.current - 1);
        }
      } else if (event.code === "Space" && !target?.closest("button, a")) {
        event.preventDefault();
        moveToChapterRef.current((chapterIndexRef.current + 1) % chapterNames.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useLayoutEffect(() => {
    if (!hasEnteredRef.current) {
      hasEnteredRef.current = true;
      return;
    }

    const content = chapterContentRef.current;
    const title = content?.querySelector<HTMLElement>(".chapter-title");
    if (!content || !title || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const supportingContent = content.querySelectorAll<HTMLElement>(
      ".chapter-lead, .role-context, .chapter-achievements li, .intro-facts, .chapter-links, .role-bottom, .expertise-grid, .education-line, .language-line, .contact-links a",
    );

    gsap.fromTo(
      title,
      { autoAlpha: 0, y: 16 },
      { autoAlpha: 1, y: 0, duration: 0.36, delay: 0.04, ease: "power3.out", clearProps: "transform,opacity,visibility" },
    );
    if (supportingContent.length) {
      gsap.fromTo(
        supportingContent,
        { autoAlpha: 0, y: 9 },
        { autoAlpha: 1, y: 0, duration: 0.32, delay: 0.13, stagger: 0.045, ease: "power2.out", clearProps: "transform,opacity,visibility" },
      );
    }
  }, [chapterIndex]);

  const nextChapter = chapterNames[(chapterIndex + 1) % chapterNames.length];
  const currentEmblem = chapterEmblems[chapterIndex];
  const currentRole = chapterIndex > 0 && chapterIndex < 5
    ? experience[chapterIndex - 1]
    : null;

  return (
    <main ref={shellRef} className={`cv-shell${isInverted ? " theme-light" : ""}`}>
      <div ref={inversionOrbRef} className="inversion-orb" aria-hidden="true" />
      <svg className="inversion-ripple" aria-hidden="true" focusable="false">
        <circle ref={inversionRippleRef} cx="0" cy="0" r="0" />
      </svg>

      <header className="site-header">
        <a className="brand-mark" href="#top" aria-label="Peter Sidorov, start of CV">
          PS<span>.</span>
        </a>
        <a className="header-cv" href={CV_URL} target="_blank" rel="noreferrer">
          Download CV <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="screen-layout" id="top" aria-label="Interactive résumé">
        <div className="hero-anchor">
          <p className="hero-overline">PETER SIDOROV<br />FRONTEND / FULLSTACK</p>
          <h1 id="hero-title" className="hero-title" aria-label="Hi">
            Hi
            <span className="hero-mark">
              <button
                ref={inversionTriggerRef}
                className="hero-dot-trigger"
                type="button"
                aria-keyshortcuts="ArrowRight Space"
                aria-label={chapterIndex === chapterNames.length - 1
                  ? "Restart from the introduction"
                  : `Next: ${nextChapter}`}
                aria-description={`Current symbol: ${emblemLabels[currentEmblem]}`}
                onClick={goForward}
              >
                <span key={currentEmblem} className={`emblem-stage emblem-stage-${currentEmblem}`}>
                  <HeroEmblem kind={currentEmblem} />
                </span>
              </button>
            </span>
          </h1>
        </div>

        <div ref={chapterContentRef} className="chapter-content" aria-live="polite" aria-atomic="true">
          <div className="chapter-meta">
            <span>{String(chapterIndex + 1).padStart(2, "0")} / 07</span>
            <span>{chapterNames[chapterIndex].toUpperCase()}</span>
          </div>

          {chapterIndex === 0 && (
            <article className="chapter-panel intro-panel">
              <p className="eyebrow">FRONTEND / FULLSTACK DEVELOPER</p>
              <h2 className="chapter-title">Peter Sidorov</h2>
              <p className="chapter-lead">
                Six years building thoughtful interfaces and the systems behind them.
                From GPS products to an AI-powered support platform built from the ground up.
              </p>
              <div className="intro-facts">
                <span><strong>06+</strong> YEARS OF EXPERIENCE</span>
              </div>
              <div className="chapter-links">
                <a href="https://github.com/PetrSidorov" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
                <a href="https://www.linkedin.com/in/petersidorovweb/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
              </div>
            </article>
          )}

          {currentRole && (
            <article className="chapter-panel experience-panel">
              <div className="role-head">
                <div>
                  <p className="eyebrow">{currentRole.role}</p>
                  <h2 className="chapter-title">{currentRole.company}</h2>
                </div>
                <span className="role-period">{currentRole.period}</span>
              </div>
              <p className="role-context">{currentRole.context}</p>
              <p className="chapter-lead role-intro">{currentRole.intro}</p>
              <ul className="chapter-achievements">
                {currentRole.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
              <div className="role-bottom">
                <div className="skill-chips" aria-label={`${currentRole.company} technologies and skills`}>
                  {currentRole.stack.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                {currentRole.href && (
                  <a className="chapter-action" href={currentRole.href} target="_blank" rel="noreferrer">
                    <span>{currentRole.linkLabel}</span><span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          )}

          {chapterIndex === 5 && (
            <article className="chapter-panel expertise-panel">
              <div className="chapter-heading">
                <p className="eyebrow">TECHNICAL EXPERTISE</p>
                <h2 className="chapter-title">Tools for the whole system.</h2>
              </div>
              <div className="expertise-grid">
                {expertise.map((group, index) => (
                  <section className="expertise-group" key={group.name}>
                    <h3><span>0{index + 1}</span>{group.name}</h3>
                    <ul>
                      {group.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </section>
                ))}
              </div>
              <div className="education-line">
                <span>EDUCATION</span>
                <p>Saint Petersburg State Marine Technical University<br /><small>Specialist Diploma · Automation and Control Systems · GPA 3.6 / 4.0</small></p>
              </div>
              <div className="language-line">
                <span>LANGUAGES</span><p>Russian <small>Native</small><i /> English <small>B2</small></p>
              </div>
            </article>
          )}

          {chapterIndex === 6 && (
            <article className="chapter-panel contact-panel">
              <p className="eyebrow">A GOOD NEXT STEP STARTS WITH A CONVERSATION</p>
              <h2 className="chapter-title">Let&apos;s connect.</h2>
              <p className="chapter-lead">
                Open to frontend and fullstack roles where I can help build useful products and the systems behind them.
              </p>
              <div className="contact-links">
                <a href="mailto:peter.sidorov.dev@gmail.com"><span>EMAIL</span><strong>peter.sidorov.dev@gmail.com</strong><b>↗</b></a>
                <a href="https://www.linkedin.com/in/petersidorovweb/" target="_blank" rel="noreferrer"><span>LINKEDIN</span><strong>petersidorovweb</strong><b>↗</b></a>
                <a href="https://github.com/PetrSidorov" target="_blank" rel="noreferrer"><span>GITHUB</span><strong>PetrSidorov</strong><b>↗</b></a>
              </div>
            </article>
          )}
        </div>
      </section>

      <footer className="chapter-controls">
        <button className="back-button" type="button" onClick={goBack} disabled={chapterIndex === 0} aria-keyshortcuts="ArrowLeft">
          <span aria-hidden="true">←</span> Back
        </button>
        <div className="chapter-progress" aria-label={`Section ${chapterIndex + 1} of ${chapterNames.length}: ${chapterNames[chapterIndex]}`}>
          <div className="progress-track" aria-hidden="true">
            {chapterNames.map((name, index) => (
              <span className={index <= chapterIndex ? "progress-segment is-active" : "progress-segment"} key={name} />
            ))}
            <span className="progress-marker" style={{ left: `${((chapterIndex + 0.5) / chapterNames.length) * 100}%` }} />
          </div>
          <span className="progress-label"><b>{String(chapterIndex + 1).padStart(2, "0")} / 07</b></span>
        </div>
        <p className="footer-note">PETER SIDOROV</p>
      </footer>
    </main>
  );
}
