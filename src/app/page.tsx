"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const FormationCanvas = dynamic(
  () => import("@/components/formation-canvas"),
  { ssr: false },
);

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

export default function Home() {
  const experienceRef = useRef<HTMLElement>(null);
  const expertiseRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const morph = useRef({ value: 0 });
  const inversionTriggerRef = useRef<HTMLButtonElement>(null);
  const inversionOrbRef = useRef<HTMLDivElement>(null);
  const isInvertedRef = useRef(false);
  const isAnimatingRef = useRef(false);
  const [isInverted, setIsInverted] = useState(false);

  const toggleInversion = () => {
    const trigger = inversionTriggerRef.current;
    const orb = inversionOrbRef.current;

    if (!trigger || !orb || isAnimatingRef.current) return;

    isAnimatingRef.current = true;
    const expand = !isInvertedRef.current;
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 1.25;
    const bounds = trigger.getBoundingClientRect();
    const originX = bounds.left + bounds.width / 2;
    const originY = bounds.top + bounds.height / 2;
    const initialClip = `circle(8px at ${originX}px ${originY}px)`;
    const expandedClip = `circle(${Math.hypot(window.innerWidth, window.innerHeight) + 2}px at ${originX}px ${originY}px)`;

    if (expand) {
      gsap.set(orb, {
        display: "block",
        clipPath: initialClip,
      });
      gsap.to(orb, {
        clipPath: expandedClip,
        duration,
        ease: "power3.inOut",
        onComplete: () => {
          isInvertedRef.current = true;
          setIsInverted(true);
          isAnimatingRef.current = false;
        },
      });
      return;
    }

    gsap.to(orb, {
      clipPath: initialClip,
      duration,
      ease: "power3.inOut",
      onComplete: () => {
        gsap.set(orb, { display: "none" });
        isInvertedRef.current = false;
        setIsInverted(false);
        isAnimatingRef.current = false;
      },
    });
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const sections = [
        { element: experienceRef.current, state: 1 },
        { element: expertiseRef.current, state: 2 },
        { element: contactRef.current, state: 3 },
      ];

      sections.forEach(({ element, state }) => {
        if (!element) return;
        gsap.to(morph.current, {
          value: state,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "top top",
            scrub: 1.15,
          },
        });
      });
    });

    return () => {
      media.revert();
    };
  }, []);

  return (
    <main className="relative min-h-screen overflow-clip bg-[#0a0a0a] text-[#f4f4f4]">
      <div className="formation-shell" aria-hidden="true">
        <FormationCanvas morph={morph} />
        <div className="formation-grain" />
      </div>
      <div ref={inversionOrbRef} className="inversion-orb" aria-hidden="true" />

      <header className="site-header relative z-10 mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 py-6 md:px-12 lg:px-[7.2vw]">
        <a className="brand-mark" href="#top" aria-label="Peter Sidorov, home">
          PS<span>.</span>
        </a>
        <nav className="header-nav hidden items-center gap-9 sm:flex" aria-label="Main navigation">
          <a href="#experience">Experience</a>
          <a href="#expertise">Expertise</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cv" href={CV_URL} target="_blank" rel="noreferrer">
          CV <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section
        id="top"
        className="hero relative z-[1] mx-auto flex min-h-[calc(100svh-84px)] w-full max-w-[1600px] flex-col justify-center px-6 pb-20 pt-12 md:px-12 lg:px-[7.2vw]"
        aria-labelledby="hero-title"
      >
        <div className="hero-copy max-w-[760px]">
          {/* <p className="eyebrow mb-8 flex items-center gap-3"> */}
          {/*   <span className="eyebrow-index">01</span> */}
          {/*   <span>Independent software engineer</span> */}
          {/* </p> */}
          <h1 id="hero-title" className="hero-title" aria-label="Hi!">
            Hi
            <span className="hero-mark">
              <span className="hero-period" aria-hidden="true">!</span>
              <button
                ref={inversionTriggerRef}
                className="hero-dot-trigger"
                type="button"
                aria-label={isInverted ? "Restore the dark color scheme" : "Expand color inversion"}
                aria-pressed={isInverted}
                onClick={toggleInversion}
              />
            </span>
          </h1>
          <div className="hero-byline mt-9">
            <p className="hero-name">Peter Sidorov</p>
            <p className="hero-role">Frontend / Fullstack Developer</p>
          </div>
          <p className="hero-summary mt-8 max-w-[520px]">
            Six years building thoughtful interfaces and the systems behind them.
            From GPS products to an AI-powered support platform built from the ground up.
          </p>
          <div className="hero-actions mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a className="text-link" href={CV_URL} target="_blank" rel="noreferrer">
              <span>Download CV</span><span aria-hidden="true">↗</span>
            </a>
            <a className="text-link text-link-muted" href="https://github.com/PetrSidorov" target="_blank" rel="noreferrer">
              <span>GitHub</span><span aria-hidden="true">↗</span>
            </a>
            <a className="text-link text-link-muted" href="https://www.linkedin.com/in/petersidorovweb/" target="_blank" rel="noreferrer">
              <span>LinkedIn</span><span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* <div className="hero-meta relative z-10 mt-auto flex flex-wrap items-end justify-between gap-8 pt-16"> */}
        {/*   <div className="availability flex items-center gap-3"> */}
        {/*     <span className="availability-dot" /> */}
        {/*     <span>Available for opportunities</span> */}
        {/*   </div> */}
        {/*   <div className="hero-facts flex gap-10 sm:gap-14"> */}
        {/*     <div> */}
        {/*       <span className="fact-value">06<span>+</span></span> */}
        {/*       <span className="fact-label">Years in web development</span> */}
        {/*     </div> */}
        {/*     <div> */}
        {/*       <span className="fact-value">100<span>+</span></span> */}
        {/*       <span className="fact-label">Live websites improved</span> */}
        {/*     </div> */}
        {/*   </div> */}
        {/* </div> */}

        <a className="scroll-cue" href="#experience" aria-label="Scroll to experience">
          <span className="scroll-cue-line" />
          <span>Scroll to explore</span>
        </a>
      </section>

      <section
        id="experience"
        ref={experienceRef}
        className="experience relative z-[1] mx-auto w-full max-w-[1600px] px-6 py-28 md:px-12 lg:px-[7.2vw]"
        aria-labelledby="experience-title"
      >
        <div className="experience-layout grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="experience-intro max-w-[440px]">
            <p className="eyebrow mb-8 flex items-center gap-3">
              <span className="eyebrow-index">02</span>
              <span>Professional experience</span>
            </p>
            <h2 id="experience-title" className="section-title">
              Built from the <em>inside out.</em>
            </h2>
            <p className="experience-description mt-7">
              I care about the full shape of a product: the interface people touch,
              and the dependable systems that make it work.
            </p>
            <div className="experience-period mt-10">
              <span>2020 — NOW</span>
              <span>04 ROLES</span>
            </div>
          </div>

          <div className="role-list">
            {experience.map((role, index) => (
              <article className="role-entry" key={role.company}>
                <div className="role-heading flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
                  <h3>{role.company}</h3>
                  <span className="role-type">{role.period}</span>
                </div>
                <div className="role-subhead mt-2 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
                  <p className="role-title">{role.role}</p>
                  <span className="role-context">{role.context}</span>
                </div>
                <p className="role-summary mt-6 max-w-[640px]">{role.intro}</p>
                <ul className="achievement-list mt-6">
                  {role.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
                <div className="role-footer mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-5">
                  <div className="stack-line" aria-label={`${role.company} technologies and skills`}>
                    {role.stack.map((technology) => <span key={technology}>{technology}</span>)}
                  </div>
                  {role.href && (
                    <a className="text-link" href={role.href} target="_blank" rel="noreferrer">
                      <span>{role.linkLabel}</span><span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
                {index < experience.length - 1 && <div className="role-divider" />}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="expertise"
        ref={expertiseRef}
        className="expertise-section relative z-[1] mx-auto w-full max-w-[1600px] px-6 py-28 md:px-12 lg:px-[7.2vw]"
        aria-labelledby="expertise-title"
      >
        <div className="expertise-heading grid gap-8 border-b border-white/20 pb-12 lg:grid-cols-[0.8fr_1.2fr]">
          <p className="eyebrow flex items-start gap-3">
            <span className="eyebrow-index">03</span>
            <span>Technical expertise</span>
          </p>
          <div>
            <h2 id="expertise-title" className="section-title expertise-title">
              Tools for the <em>whole system.</em>
            </h2>
            <p className="experience-description mt-6 max-w-[580px]">
              From interface architecture to data flow, quality, and delivery.
              I choose the level of the stack that best solves the problem.
            </p>
          </div>
        </div>

        <div className="expertise-list">
          {expertise.map((group, index) => (
            <div className="expertise-row" key={group.name}>
              <div className="expertise-label">
                <span className="eyebrow-index">0{index + 1}</span>
                <h3>{group.name}</h3>
              </div>
              <ul className="expertise-items" aria-label={group.name}>
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="education-row">
          <div className="expertise-label">
            <span className="eyebrow-index">06</span>
            <h3>Education</h3>
          </div>
          <div className="education-detail">
            <p className="education-school">Saint Petersburg State Marine Technical University</p>
            <p>Specialist Diploma · Automation and Control Systems · GPA 3.6 / 4.0</p>
          </div>
        </div>

        <div className="language-row">
          <span className="eyebrow-index">07 / LANGUAGES</span>
          <p>Russian <span>Native</span><i /> English <span>B2</span></p>
        </div>
      </section>

      <section
        id="contact"
        ref={contactRef}
        className="contact-section relative z-[1] mx-auto flex min-h-[82svh] w-full max-w-[1600px] flex-col justify-between px-6 py-28 md:px-12 lg:px-[7.2vw]"
        aria-labelledby="contact-title"
      >
        <div className="contact-content">
          <p className="eyebrow mb-8 flex items-center gap-3">
            <span className="eyebrow-index">04</span>
            <span>Contact</span>
          </p>
          <h2 id="contact-title" className="contact-title">
            Let&apos;s connect<span>.</span>
          </h2>
          <p className="experience-description mt-7 max-w-[490px]">
            Open to frontend and fullstack roles where I can help build useful products and the systems behind them.
          </p>
        </div>

        <div className="contact-bottom">
          <div className="contact-links">
            <a href="mailto:peter.sidorov.dev@gmail.com">
              <span>Email</span><strong>peter.sidorov.dev@gmail.com</strong><span aria-hidden="true">↗</span>
            </a>
            <a href="tel:+995595189036">
              <span>Phone</span><strong>+995 595 18 90 36</strong><span aria-hidden="true">↗</span>
            </a>
            <a href="https://www.linkedin.com/in/petersidorovweb/" target="_blank" rel="noreferrer">
              <span>LinkedIn</span><strong>petersidorovweb</strong><span aria-hidden="true">↗</span>
            </a>
            <a href="https://github.com/PetrSidorov" target="_blank" rel="noreferrer">
              <span>GitHub</span><strong>PetrSidorov</strong><span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="contact-actions">
            <span className="availability"><span className="availability-dot" /> Available for opportunities</span>
            <a className="text-link" href={CV_URL} target="_blank" rel="noreferrer">
              <span>Download CV</span><span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer relative z-[1] mx-auto flex w-full max-w-[1600px] justify-between px-6 py-6 md:px-12 lg:px-[7.2vw]">
        <span>Peter Sidorov · Frontend / Fullstack Developer</span>
        <span>© 2026 · GMT+4</span>
      </footer>
    </main>
  );
}
