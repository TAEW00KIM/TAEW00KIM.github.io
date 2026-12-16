import { useEffect, useRef, useState } from "react";
import ClsBatchLab from "./ClsBatchLab";
import MvpRescueLab from "./MvpRescueLab";
import VirtualBenchLab from "./VirtualBenchLab";
import { labFaqs, labMeta } from "./labData";
import "./lab.css";

const SECTION_LINKS = [
  ["cls-lab", "01", "CLS & Batching"],
  ["mvp-rescue", "02", "MVP Rescue"],
  ["virtual-bench", "03", "Virtual Bench"],
  ["faq", "04", "Notes & FAQ"],
] as const;

const PROOF_METRICS = [
  {
    value: "0.003",
    delta: "from 0.246 CLS",
    label: "Vling search screen CLS after keying skeletons to stable grid slots (sandbox)",
    href: "#cls-lab",
    cta: "Experiment 01",
  },
  {
    value: "2 / 10",
    delta: "GraphQL alias batch",
    label: "Channel search video fetches batched per 10 cards to stop WAF captchas (staging)",
    href: "#mvp-rescue",
    cta: "Experiment 02",
  },
  {
    value: "97.3%",
    delta: "desktop share",
    label: "19 desktop manager screens shipped for Hufscheer (share of 2,149 in-match records)",
    href: "#virtual-bench",
    cta: "Experiment 03",
  },
];

function SlotText({ label }: { label: string }) {
  return (
    <span className="lab-slot" aria-hidden="true">
      <span className="lab-slot-inner">
        <span>{label}</span>
        <span>{label}</span>
      </span>
    </span>
  );
}

export default function LabApp() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const sync = () => {
      raf = 0;
      const el = progressRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      el.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(labMeta.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${labMeta.email}?subject=Frontend%20Project%20Inquiry`;
    }
  };

  return (
    <div className="lab-root">
      <a className="lab-skip-link" href="#lab-main">
        Skip to experiments
      </a>

      {/* Unified Sticky Top Navigation matching /en/ */}
      <header className="lab-nav-bar">
        <div className="lab-wrap lab-nav-inner">
          <div className="lab-brand-wrap">
            <a className="lab-brand" href="/en/" translate="no">
              <span className="lab-brand-dot" aria-hidden="true" />
              <span>kimtaewoo.dev</span>
            </a>
            <span className="lab-brand-sep mono" aria-hidden="true">/</span>
            <a className="lab-brand-sub mono" href="/lab/" aria-current="page">
              lab
            </a>
          </div>

          <nav className="lab-nav-links" aria-label="Main navigation">
            <a href="/en/#work">
              <span className="sr-only">Work</span>
              <SlotText label="Work" />
            </a>
            <a className="is-current" href="/lab/" aria-current="page">
              <span className="sr-only">Lab</span>
              <SlotText label="Lab" />
            </a>
            <a href="/en/#experience">
              <span className="sr-only">Experience</span>
              <SlotText label="Experience" />
            </a>
            <a href="#lab-contact">
              <span className="sr-only">Contact</span>
              <SlotText label="Contact" />
            </a>
            <a className="lab-lang-link" href="/" hrefLang="ko">
              한국어
            </a>
          </nav>

          <button
            type="button"
            className="lab-mobile-toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
        <div ref={progressRef} className="lab-progress" aria-hidden="true" />
      </header>

      {/* Mobile Navigation Overlay */}
      {menuOpen && (
        <div className="lab-mobile-sheet" role="dialog" aria-label="Mobile navigation">
          <nav className="lab-mobile-nav">
            <a href="/en/" onClick={() => setMenuOpen(false)}>00 / Portfolio</a>
            {SECTION_LINKS.map(([id, num, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {num} / {label}
              </a>
            ))}
            <a href="/" hrefLang="ko" onClick={() => setMenuOpen(false)}>05 / 한국어</a>
          </nav>
          <div className="lab-mobile-foot mono">
            <span>kimtaewoo.dev/lab</span>
            <a href={labMeta.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
      )}

      <main id="lab-main">
        {/* ==================== EDITORIAL LAB HERO (Matching /en/) ==================== */}
        <section className="lab-hero lab-wrap" aria-labelledby="lab-title">
          <div className="lab-meta-strip mono">
            <span>KIM TAEWOO / LAB</span>
            <span>INTERACTIVE FRONTEND SHOWCASE</span>
            <span className="lab-meta-right">
              <span className="lab-status-dot" aria-hidden="true" />
              ZERO UI LIBRARIES / LIVE IN BROWSER
            </span>
          </div>

          <h1 id="lab-title" className="lab-headline">
            Frontend<br />Engineering <em>Lab</em>.
          </h1>

          <div className="lab-hero-grid">
            <div className="lab-hero-lead-col">
              <p className="lab-hero-lead">
                Three live browser experiments modeled on real production fixes across Next.js, React, TypeScript, and
                GraphQL. Every simulation runs directly in your browser without external UI or table packages so you can
                inspect layout stability, bug fixes, and DOM commit cost firsthand.
              </p>
              <div className="lab-hero-actions">
                <a className="lab-action-btn is-primary" href="#cls-lab">
                  <span className="sr-only">Run Experiment 01</span>
                  <SlotText label="Run Experiment 01" />
                  <span aria-hidden="true">↓</span>
                </a>
                <a className="lab-action-btn is-outline" href="/en/">
                  <span className="sr-only">Full Portfolio</span>
                  <SlotText label="Full Portfolio" />
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <dl className="lab-hero-metrics" aria-label="Production context">
              {PROOF_METRICS.map((m) => (
                <div key={m.cta} className="lab-proof-item">
                  <dt>{m.label}</dt>
                  <dd>
                    <span className="lab-proof-val">{m.value}</span>
                    <span className="lab-proof-delta mono">{m.delta}</span>
                    <a className="lab-proof-link mono" href={m.href}>
                      {m.cta} ↓
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Quick Experiment Index Bar */}
          <nav className="lab-jump-bar mono" aria-label="Lab experiments">
            {SECTION_LINKS.map(([id, num, label]) => (
              <a key={id} href={`#${id}`}>
                <span className="lab-jump-num">{num}</span>
                <span>{label}</span>
              </a>
            ))}
          </nav>
        </section>

        {/* ==================== 3 INTERACTIVE EXPERIMENTS + FAQ ==================== */}
        <div className="lab-wrap lab-body-wrap">
          <ClsBatchLab />
          <MvpRescueLab />
          <VirtualBenchLab />

          <section id="faq" className="lab-section" aria-labelledby="faq-heading">
            <div className="lab-sec-head">
              <div>
                <p className="lab-kicker mono">04 / ENGINEERING NOTES &amp; FAQ</p>
                <h2 id="faq-heading">Common Frontend &amp; MVP Delivery Questions</h2>
              </div>
              <p className="lab-sec-note">
                Short technical notes covering layout stability, GraphQL batching, AI-generated prototype cleanup, and
                high-density React rendering.
              </p>
            </div>
            <dl className="lab-faq">
              {labFaqs.map((item) => (
                <div key={item.question}>
                  <dt>{item.question}</dt>
                  <dd>{item.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>

      {/* ==================== UNIFIED ARCHITECTURAL DARK FOOTER (Matching /en/) ==================== */}
      <footer id="lab-contact" className="lab-dark-footer">
        <div className="lab-wrap lab-footer-in">
          <div className="lab-footer-top">
            <div>
              <p className="lab-footer-kicker mono">AVAILABILITY / REMOTE CONTRACT</p>
              <h2 className="lab-footer-title">
                Need a broken Next.js app<br />or AI-built MVP shipped cleanly?
              </h2>
              <p className="lab-footer-desc">
                Share your repository, Figma frames, or bug list. I work in English, Korean, and Portuguese with small,
                verifiable milestones and clean TypeScript handoffs.
              </p>
            </div>

            <div className="lab-footer-cta">
              <button
                type="button"
                className="lab-action-btn is-accent is-lg"
                onClick={() => void copyEmail()}
              >
                <span className="sr-only">{copied ? "Email copied" : `Copy ${labMeta.email}`}</span>
                <SlotText label={copied ? "Copied to clipboard" : labMeta.email} />
                <span aria-hidden="true">{copied ? "✓" : "↗"}</span>
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? "Email address copied to clipboard." : ""}
              </span>
              <a className="lab-mailto-sub mono" href={`mailto:${labMeta.email}?subject=Frontend%20Project%20Inquiry`}>
                Or open default mail client ↗
              </a>
            </div>
          </div>

          <div className="lab-footer-bottom">
            <div className="lab-footer-meta mono">
              <span>© 2026 {labMeta.authorName}</span>
              <span>Frontend Engineering Lab</span>
            </div>
            <div className="lab-footer-links">
              <a href="/en/">Portfolio (EN)</a>
              <a href={labMeta.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href="/">한국어</a>
              <a href="/lab/llms.txt">llms.txt</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
