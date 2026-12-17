"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const FormationCanvas = dynamic(
  () => import("@/components/formation-canvas"),
  { ssr: false },
);

const CV_URL =
  "https://docs.google.com/document/d/17WJqDpGHLVUhniuVABfYv54Kn4zcs9_hIxtMfcJ4e0g/export?format=pdf";
const DEMO_URL = "https://easy-connect-app.vercel.app/demo";

export default function Home() {
  const experienceRef = useRef<HTMLElement>(null);
  const morph = useRef({ value: 0 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(morph.current, {
        value: 1,
        ease: "none",
        scrollTrigger: {
          trigger: experienceRef.current,
          start: "top bottom",
          end: "top top",
          scrub: 1.15,
        },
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
          <p className="eyebrow mb-8 flex items-center gap-3">
            <span className="eyebrow-index">01</span>
            <span>Independent software engineer</span>
          </p>
          <h1 id="hero-title" className="hero-title">
            Hello there<span className="hero-period">.</span>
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

        <div className="hero-meta relative z-10 mt-auto flex flex-wrap items-end justify-between gap-8 pt-16">
          <div className="availability flex items-center gap-3">
            <span className="availability-dot" />
            <span>Available for opportunities</span>
          </div>
          <div className="hero-facts flex gap-10 sm:gap-14">
            <div>
              <span className="fact-value">06<span>+</span></span>
              <span className="fact-label">Years in web development</span>
            </div>
            <div>
              <span className="fact-value">100<span>+</span></span>
              <span className="fact-label">Live websites improved</span>
            </div>
          </div>
        </div>

        <a className="scroll-cue" href="#experience" aria-label="Scroll to experience">
          <span className="scroll-cue-line" />
          <span>Scroll to explore</span>
        </a>
      </section>

      <section
        id="experience"
        ref={experienceRef}
        className="experience relative z-[1] mx-auto flex min-h-[100svh] w-full max-w-[1600px] flex-col justify-center px-6 py-28 md:px-12 lg:px-[7.2vw]"
        aria-labelledby="experience-title"
      >
        <div className="experience-layout grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="experience-intro max-w-[440px]">
            <p className="eyebrow mb-8 flex items-center gap-3">
              <span className="eyebrow-index">02</span>
              <span>Selected experience</span>
            </p>
            <h2 id="experience-title" className="section-title">
              Built from the <em>inside out.</em>
            </h2>
            <p className="experience-description mt-7">
              I care about the full shape of a product: the interface people touch,
              and the dependable systems that make it work.
            </p>
            <div className="experience-period mt-10">
              <span>OCT 2023 — NOW</span>
              <span>01 / 03</span>
            </div>
          </div>

          <article className="role-entry border-t border-white/20 pt-6" aria-label="Easy Connect experience">
            <div className="role-heading flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
              <h3>Easy Connect</h3>
              <span className="role-type">Independent product · SaaS</span>
            </div>
            <p className="role-title mt-2">Frontend Developer · product engineering</p>
            <p className="role-summary mt-6 max-w-[600px]">
              Building an AI-powered customer support platform from the ground up,
              connecting real-time conversations, AI assistance, and human handover.
            </p>
            <ul className="achievement-list mt-7">
              <li>Engineered a live messaging experience with automated handover from AI to human agents.</li>
              <li>Created a reusable UI kit to make the product faster to extend and more consistent.</li>
              <li>Built the type-safe client–server layer with tRPC, Drizzle, and Zod.</li>
            </ul>
            <div className="role-footer mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-5">
              <div className="stack-line" aria-label="Technologies">
                <span>Next.js</span><span>TypeScript</span><span>React</span><span>tRPC</span><span>PostgreSQL</span>
              </div>
              <a className="text-link" href={DEMO_URL} target="_blank" rel="noreferrer">
                <span>Explore the live product</span><span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      <section id="expertise" className="phase-marker relative z-[1] mx-auto w-full max-w-[1600px] px-6 pb-16 md:px-12 lg:px-[7.2vw]" aria-label="Next section">
        <div className="phase-marker-inner">
          <span>Next / Technical expertise</span>
          <span>03</span>
        </div>
      </section>

      <footer id="contact" className="site-footer relative z-[1] mx-auto flex w-full max-w-[1600px] justify-between px-6 py-6 md:px-12 lg:px-[7.2vw]">
        <span>Peter Sidorov</span>
        <span>© 2026</span>
      </footer>
    </main>
  );
}
