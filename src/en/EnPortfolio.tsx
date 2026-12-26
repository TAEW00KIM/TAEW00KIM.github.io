import { useEffect, useRef, useState } from "react";
import { FEATURED_IDS } from "../components/Projects";
import type { Project } from "../data";
import * as enData from "../data.en";
import { BrowserFrame, PhoneFrame, TerminalFrame } from "./DeviceFrame";
import { Magnetic } from "./Magnetic";
import ProjectDrawer, { MeasuredBars, PsrList } from "./ProjectDrawer";
import { RichText } from "./RichText";
import { formatSeoulTime } from "./tactile";
import "./en.css";

const byId = new Map(enData.projects.map((p) => [p.id, p]));
const CASES = FEATURED_IDS.map((id) => byId.get(id)).filter((p): p is Project => !!p);
// Only projects listed in projectGroups are shown; the rest keep the group order.
const MORE = enData.projectGroups
  .flatMap((g) => g.ids)
  .filter((id) => !(FEATURED_IDS as readonly string[]).includes(id))
  .map((id) => byId.get(id))
  .filter((p): p is Project => !!p);
const hufscheer = enData.projectGroups.find((g) => g.id === "hufscheer");
const num = (n: number) => String(n).padStart(2, "0");

const HERO_METRICS = [
  {
    value: "~210K",
    delta: "~7.6K active users",
    label: "Hufscheer GA views (Jan - Nov 9, 2026)",
  },
  {
    value: "0.003",
    delta: "from 0.246 CLS",
    label: "Vling search layout stability (sandbox)",
  },
  {
    value: "~540K",
    delta: "~90K embedded",
    label: "Indexed records in personal History MCP",
  },
];

function SlotText({ label }: { label: string }) {
  return (
    <span className="ktw-slot" aria-hidden="true">
      <span className="ktw-slot-inner">
        <span>{label}</span>
        <span>{label}</span>
      </span>
    </span>
  );
}

function CaseVisual({ p }: { p: Project }) {
  if (p.facts) {
    return (
      <div className="ktw-case-panel">
        <p className="ktw-sub-label mono">{p.facts.kicker}</p>
        {p.stat && <p className="ktw-case-stat">{p.stat.value}</p>}
        <dl className="ktw-case-facts">
          {p.facts.rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  if (p.bars) {
    return (
      <div className="ktw-case-panel">
        <MeasuredBars bars={p.bars} label="Measured before and after (sandbox)" />
      </div>
    );
  }

  if (p.id === "history-mcp") {
    return (
      <TerminalFrame title="history-mcp">
        <div className="ktw-term-line mono">
          <span className="ktw-term-prompt">$</span>
          <span>search_history &quot;CLS regression vling&quot;</span>
        </div>
        <div className="ktw-term-stat">
          <strong>{p.stat?.value}</strong>
          <span className="mono">{p.stat?.label}</span>
        </div>
        <div className="ktw-term-rows mono">
          <div><span>reworded questions</span><span>8 → 13 of 30</span></div>
          <div><span>index (Nov 17, 2026)</span><span>~540K records, ~90K embedded</span></div>
          <div><span>decisions (Nov 11, 2026)</span><span>~1,400 records</span></div>
        </div>
      </TerminalFrame>
    );
  }

  const [first, second] = p.images ?? [];
  if (!first) return null;
  if (first.width < first.height) {
    return (
      <figure>
        <div className="ktw-case-panel ktw-case-phones">
          <div className="ktw-phone-primary">
            <PhoneFrame src={first.src} alt={first.alt} width={first.width} height={first.height} size="md" />
          </div>
          {second && (
            <div className="ktw-phone-secondary">
              <PhoneFrame src={second.src} alt={second.alt} width={second.width} height={second.height} size="sm" />
            </div>
          )}
        </div>
        <figcaption>Cheering and timeline screens, captured locally with mock data. Not the live service screens.</figcaption>
      </figure>
    );
  }
  return (
    <figure>
      <a href={first.src2x ?? first.src} target="_blank" rel="noreferrer" aria-label={`${first.alt} (${enData.ui.openImage})`}>
        <BrowserFrame
          url={first.frame ?? "kimtaewoo.dev"}
          src={first.src}
          srcSet={first.src2x ? `${first.src} 1x, ${first.src2x} 2x` : undefined}
          alt={first.alt}
          width={first.width}
          height={first.height}
        />
      </a>
      <figcaption>{first.caption}</figcaption>
    </figure>
  );
}

function ExtLinks({ links }: { links: NonNullable<Project["links"]> }) {
  return (
    <>
      {links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>
      ))}
    </>
  );
}

export default function EnPortfolio() {
  const { site, hero, experience, resume } = enData;

  const [seoulTime, setSeoulTime] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  const workExp = experience.tabs.find((t) => t.id === "work");
  const eduExp = experience.tabs.find((t) => t.id === "edu");
  const actExp = experience.tabs.find((t) => t.id === "activity");
  const awardExp = experience.tabs.find((t) => t.id === "award");
  const certExp = experience.tabs.find((t) => t.id === "cert");

  useEffect(() => {
    const tick = () => setSeoulTime(formatSeoulTime(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  // Update progress hairline directly via ref (zero React re-renders during scroll)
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
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <div className="ktw-root">
      <a className="ktw-skip-link" href="#main-content">
        Skip to content
      </a>

      {/* Sticky Minimal Top Navigation + 1.5px Progress Hairline */}
      <header className="ktw-nav-bar">
        <div className="ktw-wrap ktw-nav-inner">
          <a className="ktw-brand" href="#top" translate="no">
            <span className="ktw-brand-dot" aria-hidden="true" />
            <span>kimtaewoo.dev</span>
          </a>

          <nav className="ktw-nav-links" aria-label="Main navigation">
            <a href="#work">
              <span className="sr-only">Work</span>
              <SlotText label="Work" />
            </a>
            <a href="#experience">
              <span className="sr-only">Experience</span>
              <SlotText label="Experience" />
            </a>
            <a href="/lab/">
              <span className="sr-only">Lab</span>
              <SlotText label="Lab" />
            </a>
            <a href="#contact">
              <span className="sr-only">Contact</span>
              <SlotText label="Contact" />
            </a>
            <a className="ktw-lang-link" href="/" hrefLang="ko">
              한국어
            </a>
          </nav>

          <button
            type="button"
            className="ktw-mobile-toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
        <div ref={progressRef} className="ktw-progress" aria-hidden="true" />
      </header>

      {/* Mobile Navigation Sheet */}
      {menuOpen && (
        <div className="ktw-mobile-sheet" role="dialog" aria-label="Mobile navigation">
          <nav className="ktw-mobile-nav">
            <a href="#work" onClick={() => setMenuOpen(false)}>01 / Work</a>
            <a href="#experience" onClick={() => setMenuOpen(false)}>02 / Experience</a>
            <a href="#more" onClick={() => setMenuOpen(false)}>03 / More work</a>
            <a href="#background" onClick={() => setMenuOpen(false)}>04 / Background</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>05 / Contact</a>
            <a href="/lab/" onClick={() => setMenuOpen(false)}>Interactive Lab</a>
            <a href="/" hrefLang="ko" onClick={() => setMenuOpen(false)}>한국어</a>
          </nav>
          <div className="ktw-mobile-foot mono">
            <span>Seoul, KR / {seoulTime || "GMT+9"}</span>
            <a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
      )}

      <main id="main-content">
        {/* ==================== 1. EDITORIAL HERO ==================== */}
        <section id="top" className="ktw-hero ktw-wrap" aria-label="Introduction">
          <div className="ktw-meta-strip mono">
            <span>KIM TAEWOO</span>
            <span>FULL-STACK &amp; FRONTEND ENGINEER</span>
            <span className="ktw-meta-right">
              <span className="ktw-status-dot" aria-hidden="true" />
              SEOUL {seoulTime ? `/ ${seoulTime} KST` : "/ GMT+9"}
            </span>
          </div>

          <h1 className="ktw-headline">
            <span className="ktw-line"><span style={{ animationDelay: "0ms" }}>I engineer fast,</span></span>
            <span className="ktw-line"><span style={{ animationDelay: "80ms" }}>resilient web products</span></span>
            <span className="ktw-line"><span style={{ animationDelay: "160ms" }}>backed by <em>measurements</em>.</span></span>
          </h1>

          <div className="ktw-hero-grid">
            <div className="ktw-hero-lead">
              <p className="ktw-lead-copy">
                {hero.tagline[1]} {hero.tagline[2]}
              </p>
              <div className="ktw-hero-actions">
                <Magnetic strength={0.14}>
                  <a className="ktw-btn is-primary" href="#work">
                    <span className="sr-only">Selected work</span>
                    <SlotText label="Selected work" />
                    <span className="ktw-btn-arrow" aria-hidden="true">↓</span>
                  </a>
                </Magnetic>
                <Magnetic strength={0.14}>
                  <a className="ktw-btn is-outline" href="/lab/">
                    <span className="sr-only">Interactive Lab</span>
                    <SlotText label="Interactive Lab" />
                    <span className="ktw-btn-arrow" aria-hidden="true">↗</span>
                  </a>
                </Magnetic>
              </div>
            </div>

            <dl className="ktw-hero-metrics" aria-label="Key metrics">
              {HERO_METRICS.map((m) => (
                <div key={m.label} className="ktw-metric-item">
                  <dt>{m.label}</dt>
                  <dd>
                    <span className="ktw-metric-val">{m.value}</span>
                    <span className="ktw-metric-delta mono">{m.delta}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ==================== 2. CASES ==================== */}
        <section id="work" className="ktw-section ktw-wrap" aria-labelledby="ktw-work-heading">
          <div className="ktw-section-head">
            <div className="ktw-section-kicker mono">
              <span>01</span>
              <h2 id="ktw-work-heading">PROBLEMS I SOLVED</h2>
            </div>
          </div>

          {hufscheer?.about && (
            <div id="g-hufscheer" className="ktw-case-intro">
              <h3>{hufscheer.name}</h3>
              <div>
                {hufscheer.about.map((t) => typeof t === "string" && <p key={t}><RichText text={t} /></p>)}
                {hufscheer.links && <p className="ktw-case-links"><ExtLinks links={hufscheer.links} /></p>}
              </div>
            </div>
          )}

          <ol className="ktw-case-list">
            {CASES.map((p, i) => (
              <li key={p.id} id={`p-${p.id}`} className="ktw-case">
                <div className="ktw-case-copy">
                  <p className="ktw-case-meta mono">
                    <span>{num(i + 1)}</span>
                    <span>{p.lead?.service ?? p.org}</span>
                    <span>{p.period}</span>
                  </p>
                  <h3 className="ktw-case-title">{p.lead?.title ?? p.title}</h3>
                  <PsrList project={p} />
                  <div className="ktw-case-links">
                    {p.sections.length > 0 && (
                      <button type="button" onClick={() => setOpenProject(p)}>
                        Read the full case<span className="sr-only">: {p.title}</span>
                      </button>
                    )}
                    {p.links && <ExtLinks links={p.links} />}
                  </div>
                </div>
                <div className="ktw-case-visual">
                  <CaseVisual p={p} />
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ==================== 3. EXPERIENCE ==================== */}
        <section id="experience" className="ktw-section ktw-wrap" aria-labelledby="ktw-exp-heading">
          <div className="ktw-section-head">
            <div className="ktw-section-kicker mono">
              <span>02</span>
              <h2 id="ktw-exp-heading">EXPERIENCE</h2>
            </div>
          </div>

          {workExp && (
            <div className="ktw-exp-list">
              {workExp.items.map((item) => (
                <article key={`${item.org}-${item.title}`} className="ktw-exp-row">
                  <div className="ktw-exp-left">
                    <span className="ktw-exp-period mono">{item.period}</span>
                    <p className="ktw-exp-org">{item.org}</p>
                  </div>
                  <div className="ktw-exp-main">
                    <h3>{item.title}</h3>
                    <ul className="ktw-bullets">
                      {item.bullets.map((b, i) =>
                        Array.isArray(b) ? (
                          <li key={i} className="ktw-sub-wrap">
                            <ul className="ktw-sub-bullets">
                              {b.map((sub, j) => (
                                <li key={j}><RichText text={sub} /></li>
                              ))}
                            </ul>
                          </li>
                        ) : (
                          <li key={i}><RichText text={b} /></li>
                        ),
                      )}
                    </ul>
                  </div>
                  <p className="ktw-exp-tags mono">{(item.tags ?? []).join(" / ")}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* ==================== 4. MORE WORK ==================== */}
        <section id="more" className="ktw-section ktw-wrap" aria-labelledby="ktw-more-heading">
          <div className="ktw-section-head">
            <div className="ktw-section-kicker mono">
              <span>03</span>
              <h2 id="ktw-more-heading">MORE WORK</h2>
            </div>
          </div>
          <ol className="ktw-more-list" start={CASES.length + 1}>
            {MORE.map((p, i) => (
              <li key={p.id} id={`p-${p.id}`}>
                <button type="button" className="ktw-more-row" onClick={() => setOpenProject(p)}>
                  <span className="ktw-more-num mono">{num(CASES.length + i + 1)}</span>
                  <span className="ktw-more-main">
                    <span className="ktw-more-title">{p.title}</span>
                    <span className="ktw-more-org">{p.org} ({p.period})</span>
                  </span>
                  <span className="ktw-more-stat">{p.metric ?? p.key ?? p.stat?.value ?? ""}</span>
                  <span className="ktw-more-arrow" aria-hidden="true">↗</span>
                </button>
              </li>
            ))}
          </ol>
        </section>

        {/* ==================== 5. LIVE LAB INVITATION BAND ==================== */}
        <section className="ktw-lab-band" aria-label="Interactive Engineering Lab">
          <div className="ktw-wrap ktw-lab-inner">
            <div className="ktw-lab-copy">
              <p className="ktw-lab-kicker mono">INTERACTIVE SANDBOX / NO SCREENSHOTS REQUIRED</p>
              <h2>Inspect how I fix CLS, batch GraphQL, rescue AI MVPs, and virtualize 1,500 rows live.</h2>
            </div>
            <Magnetic strength={0.14}>
              <a className="ktw-btn is-accent" href="/lab/">
                <span className="sr-only">Launch Frontend Lab</span>
                <SlotText label="Launch Frontend Lab" />
                <span className="ktw-btn-arrow" aria-hidden="true">↗</span>
              </a>
            </Magnetic>
          </div>
        </section>

        {/* ==================== 6. BACKGROUND ==================== */}
        <section id="background" className="ktw-section ktw-wrap" aria-labelledby="ktw-bg-heading">
          <div className="ktw-section-head">
            <div className="ktw-section-kicker mono">
              <span>04</span>
              <h2 id="ktw-bg-heading">BACKGROUND</h2>
            </div>
            <p className="ktw-section-hint mono">ENGLISH / KOREAN / PORTUGUESE</p>
          </div>

          <div className="ktw-info-grid">
            {eduExp && (
              <div className="ktw-info-col">
                <h3 className="ktw-sub-label mono">EDUCATION, CERTIFICATION &amp; LANGUAGES</h3>
                <ul className="ktw-info-list">
                  {[...eduExp.items, ...(certExp?.items ?? [])].map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}</strong>
                      <span>{item.org} ({item.period})</span>
                      {item.bullets.map((b, i) =>
                        typeof b === "string" ? (
                          <p key={i}><RichText text={b} /></p>
                        ) : null,
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {actExp && (
              <div className="ktw-info-col">
                <h3 className="ktw-sub-label mono">LEADERSHIP &amp; ACTIVITIES</h3>
                <ul className="ktw-info-list">
                  {actExp.items.map((item) => (
                    <li key={`${item.org}-${item.title}`}>
                      <strong>{item.title}</strong>
                      <span>{item.org} ({item.period})</span>
                      {item.bullets.map((b) => typeof b === "string" && <p key={b}><RichText text={b} /></p>)}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="ktw-info-col">
              <h3 className="ktw-sub-label mono">TECHNICAL STACK &amp; AWARDS</h3>
              <dl className="ktw-stack-dl">
                {resume.skills.map((s) => (
                  <div key={s.group}>
                    <dt className="mono">{s.group}</dt>
                    <dd>{s.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
              {awardExp && (
                <ul className="ktw-awards-mini">
                  {awardExp.items.map((a) => (
                    <li key={a.title}>
                      <span>{a.title}</span>
                      <span className="mono">{a.period}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* ==================== 7. ARCHITECTURAL DARK FOOTER ==================== */}
      <footer id="contact" className="ktw-footer">
        <div className="ktw-wrap ktw-footer-in">
          <div className="ktw-footer-top">
            <div>
              <p className="ktw-footer-kicker mono">05 / CONTACT</p>
              <h2 className="ktw-footer-title">
                Have a product to ship,<br />speed up, or rescue?
              </h2>
            </div>

            <div className="ktw-footer-cta">
              <Magnetic strength={0.14}>
                <button
                  type="button"
                  className="ktw-btn is-accent is-lg"
                  onClick={() => void copyEmail()}
                >
                  <span className="sr-only">{copied ? "Email copied" : `Copy ${site.email}`}</span>
                  <SlotText label={copied ? "Copied to clipboard" : site.email} />
                  <span className="ktw-btn-arrow" aria-hidden="true">{copied ? "✓" : "↗"}</span>
                </button>
              </Magnetic>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? "Email address copied to clipboard." : ""}
              </span>
              <a className="ktw-mailto-sub mono" href={`mailto:${site.email}`}>
                Or open default mail client ↗
              </a>
            </div>
          </div>

          <div className="ktw-footer-bottom">
            <div className="ktw-footer-meta mono">
              <span>© 2026 Kim Taewoo</span>
              <span>Seoul, South Korea ({seoulTime ? `${seoulTime} KST` : "GMT+9"})</span>
            </div>
            <div className="ktw-footer-links">
              <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href="/lab/">Lab</a>
              <a href={site.resumePdf} download="Kim_Taewoo_Resume_ko.pdf">Resume (KR)</a>
              <a href="/">한국어</a>
              <a href="/en/llms.txt">llms.txt</a>
            </div>
          </div>
        </div>
      </footer>

      <ProjectDrawer project={openProject} onClose={() => setOpenProject(null)} />
    </div>
  );
}
