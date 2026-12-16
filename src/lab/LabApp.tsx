import ThemeToggle from "../components/ThemeToggle";
import ClsBatchLab from "./ClsBatchLab";
import MvpRescueLab from "./MvpRescueLab";
import VirtualBenchLab from "./VirtualBenchLab";
import { labFaqs, labMeta } from "./labData";
import "./lab.css";

const NAV_ITEMS = [
  ["cls-lab", "01 CLS & Batching"],
  ["mvp-rescue", "02 MVP Rescue"],
  ["virtual-bench", "03 Virtual Bench"],
  ["faq", "Notes & FAQ"],
] as const;

export default function LabApp() {
  return (
    <>
      <header className="topbar">
        <div className="wrap topbar-in">
          <div className="lab-brand-group">
            <a className="brand" href="/en/">
              {labMeta.authorName}
            </a>
            <span className="lab-brand-sep mono" aria-hidden="true">
              /
            </span>
            <a className="lab-brand-sub mono" href="/lab/" aria-current="page">
              lab
            </a>
          </div>
          <nav className="topnav" aria-label="Lab navigation">
            {NAV_ITEMS.map(([id, label]) => (
              <a key={id} className="navlink" href={`#${id}`}>
                {label}
              </a>
            ))}
            <a href="/en/">Portfolio</a>
            <ThemeToggle />
          </nav>
        </div>
        <nav className="topnav-m wrap" aria-label="Lab sections">
          {NAV_ITEMS.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <div className="wrap page lab-page">
        <section className="lab-hero" aria-labelledby="lab-title">
          <div className="lab-hero-main">
            <p className="lab-kicker mono">INTERACTIVE FRONTEND SHOWCASE / ZERO UI LIBRARIES</p>
            <h1 id="lab-title">Frontend Engineering Lab</h1>
          </div>
          <div className="lab-hero-side">
            <p className="lab-hero-lead">
              Three live browser experiments modeled on real production fixes across Next.js, React, TypeScript, and
              GraphQL. Every simulation runs directly in your browser without external UI or table packages so you can
              inspect layout stability, bug fixes, and DOM commit cost firsthand.
            </p>
            <div className="hero-links">
              <a href={`mailto:${labMeta.email}`}>
                <span>{labMeta.email}</span>
              </a>
              <a href={labMeta.github} target="_blank" rel="noreferrer">
                <span>github.com/TAEW00KIM</span>
              </a>
              <a href="/en/">
                <span>Full engineering portfolio</span>
              </a>
            </div>
          </div>
        </section>

        <ul className="numbers lab-proof" aria-label="Production context">
          <li>
            <span className="num-value mono">0.246 → 0.003</span>
            <span className="num-label">
              Vling search screen CLS after keying skeletons to stable grid slots (sandbox measurement)
            </span>
            <a className="num-title" href="#cls-lab">
              Try Experiment 01
            </a>
          </li>
          <li>
            <span className="num-value mono">2 req / 10 cards</span>
            <span className="num-label">
              Channel search video fetches batched via standard GraphQL aliases to resolve WAF captchas (test server)
            </span>
            <a className="num-title" href="#mvp-rescue">
              Try Experiment 02
            </a>
          </li>
          <li>
            <span className="num-value mono">97.3% desktop share</span>
            <span className="num-label">
              19 desktop manager screens shipped for Hufscheer; share of 2,149 in-match records (production logs)
            </span>
            <a className="num-title" href="#virtual-bench">
              Try Experiment 03
            </a>
          </li>
        </ul>

        <main>
          <ClsBatchLab />
          <MvpRescueLab />
          <VirtualBenchLab />

          <section id="faq" className="lab-section" aria-labelledby="faq-heading">
            <div className="lab-sec-head">
              <div>
                <p className="lab-kicker mono">ENGINEERING NOTES &amp; FAQ</p>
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

          <section className="lab-cta" aria-labelledby="cta-heading">
            <div>
              <p className="lab-kicker mono">AVAILABILITY / REMOTE CONTRACT</p>
              <h2 id="cta-heading">Need a broken Next.js app or AI-built MVP shipped cleanly?</h2>
              <p className="lab-cta-desc">
                Share your repository, Figma frames, or bug list. I work in English, Korean, and Portuguese with small,
                verifiable milestones and clean TypeScript handoffs.
              </p>
            </div>
            <div className="lab-cta-links">
              <a className="lab-cta-primary" href={`mailto:${labMeta.email}?subject=Frontend%20Project%20Inquiry`}>
                Email {labMeta.email}
              </a>
              <a className="lab-cta-secondary" href="/en/">
                Read full case studies
              </a>
            </div>
          </section>
        </main>

        <footer className="footer lab-footer">
          <p>
            {labMeta.authorName} / <a href="/en/">English Portfolio</a> / <a href="/">한국어 포트폴리오</a> /{" "}
            <a href="/lab/llms.txt">llms.txt</a>
          </p>
        </footer>
      </div>
    </>
  );
}
