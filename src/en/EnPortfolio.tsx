import { useEffect, useRef, useState } from "react";
import type { Project } from "../data";
import * as enData from "../data.en";
import { BrowserFrame, PhoneFrame, TerminalFrame } from "./DeviceFrame";
import { Magnetic } from "./Magnetic";
import ProjectDrawer from "./ProjectDrawer";
import { RichText } from "./RichText";
import { formatSeoulTime } from "./tactile";
import "./en.css";

interface FeaturedWork {
  id: string;
  index: string;
  shortTitle: string;
  discipline: string;
  year: string;
  metric: string;
  metricDetail: string;
  surface: string;
  kind: "browser" | "phones" | "terminal" | "ios-card";
  url?: string;
  image?: string;
  secondaryImage?: string;
  imgWidth?: number;
  imgHeight?: number;
}

const ALL_WORKS: FeaturedWork[] = [
  {
    id: "vling-perf",
    index: "01",
    shortTitle: "Vling Performance",
    discipline: "Web Vitals & Layout Stability",
    year: "2026",
    metric: "CLS 0.246 -> 0.003",
    metricDetail: "Measured on staging search page",
    surface: "#E7E4DC",
    kind: "browser",
    url: "vling.net/algorithm-score",
    image: "/vling-video-search@2x.webp",
    imgWidth: 2880,
    imgHeight: 1494,
  },
  {
    id: "vling-search",
    index: "02",
    shortTitle: "Vling Search Redesign",
    discipline: "Next.js & GraphQL Alias Batching",
    year: "2026",
    metric: "2 req / 10 cards",
    metricDetail: "Consolidated per-card video queries",
    surface: "#E2E4E0",
    kind: "browser",
    url: "vling.net/search",
    image: "/vling-channel-search@2x.webp",
    imgWidth: 2880,
    imgHeight: 1868,
  },
  {
    id: "manager-desktop",
    index: "03",
    shortTitle: "Hufscheer Live",
    discipline: "Real-time Web & Operations",
    year: "2026",
    metric: "97.3% desktop records",
    metricDetail: "~210K GA views, ~7.6K active users (mock-data cheer UI preview)",
    surface: "#E5E4DE",
    kind: "phones",
    image: "/hufscheer-cheer.png",
    secondaryImage: "/hufscheer-timeline.png",
    imgWidth: 416,
    imgHeight: 900,
  },
  {
    id: "history-mcp",
    index: "04",
    shortTitle: "History MCP Search",
    discipline: "Hybrid BM25 + Vector Pipeline",
    year: "2026",
    metric: "~540K indexed records",
    metricDetail: "Private MCP server across sessions & commits",
    surface: "#1B1B19",
    kind: "terminal",
    url: "history-mcp / hybrid-search",
  },
  {
    id: "hanpan",
    index: "05",
    shortTitle: "Hanpan iOS",
    discipline: "SwiftUI, Security & QA Gate",
    year: "2026",
    metric: "App Store 1.0",
    metricDetail: "Successful hijacks cut from 13 to 0 in 20 attack runs",
    surface: "#1D1C1A",
    kind: "ios-card",
  },
];

// Only projects listed in projectGroups are shown; numbers follow the shown order.
const SHOWN_IDS = new Set(enData.projectGroups.flatMap((g) => g.ids));
const FEATURED_WORKS = ALL_WORKS.filter((w) => SHOWN_IDS.has(w.id)).map((w, i) => ({ ...w, index: String(i + 1).padStart(2, "0") }));

const HERO_METRICS = [
  {
    value: "0.003",
    delta: "from 0.246 CLS",
    label: "Vling staging search layout stability",
  },
  {
    value: "~210K",
    delta: "~7.6K active users",
    label: "Hufscheer live GA views (Jan - Nov 2026)",
  },
  {
    value: "540K",
    delta: "BM25 + vector",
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

function WorkStageVisual({ item, isFirst }: { item: FeaturedWork; isFirst: boolean }) {
  if (item.kind === "browser" && item.image) {
    return (
      <div className="ktw-stage-pad-desktop">
        <BrowserFrame
          url={item.url ?? "kimtaewoo.dev"}
          src={item.image}
          alt={item.shortTitle}
          width={item.imgWidth ?? 1440}
          height={item.imgHeight ?? 900}
          eager={isFirst}
        />
      </div>
    );
  }

  if (item.kind === "phones" && item.image) {
    return (
      <div className="ktw-stage-phones">
        <div className="ktw-phone-primary">
          <PhoneFrame
            src={item.image}
            alt="Hufscheer live cheering screen (mock data)"
            width={item.imgWidth ?? 416}
            height={item.imgHeight ?? 900}
            size="md"
          />
        </div>
        {item.secondaryImage && (
          <div className="ktw-phone-secondary">
            <PhoneFrame
              src={item.secondaryImage}
              alt="Hufscheer live timeline screen (mock data)"
              width={item.imgWidth ?? 416}
              height={item.imgHeight ?? 900}
              size="sm"
            />
          </div>
        )}
      </div>
    );
  }

  if (item.kind === "terminal") {
    return (
      <div className="ktw-stage-pad-terminal">
        <TerminalFrame title={item.url ?? "history-mcp"}>
          <div className="ktw-term-line mono">
            <span className="ktw-term-prompt">$</span>
            <span>search_history &quot;CLS regression vling&quot; --mode hybrid</span>
          </div>
          <div className="ktw-term-stat">
            <strong>540,000+</strong>
            <span className="mono">INDEXED RECORDS (BM25 + VECTOR)</span>
          </div>
          <div className="ktw-term-rows mono">
            <div><span>sessions</span><span>conversations + decisions</span></div>
            <div><span>commits</span><span>git diffs + release notes</span></div>
            <div><span>documents</span><span>notes + plans</span></div>
          </div>
        </TerminalFrame>
      </div>
    );
  }

  return (
    <div className="ktw-stage-phones">
      <PhoneFrame size="md" tone="dark">
        <div className="ktw-ios-app-ui">
          <div className="ktw-ios-status mono">
            <span>9:41</span>
            <span>5G</span>
          </div>
          <div className="ktw-ios-header">
            <span className="ktw-ios-kicker mono">SWIFTUI / RELEASE GATE</span>
            <strong>Hanpan</strong>
            <p>App Store 1.0 approved</p>
          </div>
          <div className="ktw-ios-cards">
            <div className="ktw-ios-card">
              <span className="mono">SECURITY REVIEW</span>
              <strong>13 -&gt; 0 hijacks / 20</strong>
            </div>
            <div className="ktw-ios-card">
              <span className="mono">QA PIPELINE</span>
              <strong>Build &amp; QA separated</strong>
            </div>
            <div className="ktw-ios-card">
              <span className="mono">RELEASE STATUS</span>
              <strong>Approved (Manual release)</strong>
            </div>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}

export default function EnPortfolio() {
  const { site, hero, experience, projects, resume } = enData;
  const byId = new Map(projects.map((p) => [p.id, p]));
  const featuredIds = new Set(FEATURED_WORKS.map((f) => f.id));
  const extraProjects = projects.filter((p) => SHOWN_IDS.has(p.id) && !featuredIds.has(p.id));

  const [seoulTime, setSeoulTime] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [showArchive, setShowArchive] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  const workExp = experience.tabs.find((t) => t.id === "work");
  const eduExp = experience.tabs.find((t) => t.id === "edu");
  const actExp = experience.tabs.find((t) => t.id === "activity");
  const awardExp = experience.tabs.find((t) => t.id === "award");
  const certExp = experience.tabs.find((t) => t.id === "cert");
  const activeWork = FEATURED_WORKS[activeIdx] ?? FEATURED_WORKS[0];
  const activeProject = byId.get(activeWork.id) ?? null;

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
            <a href="/lab/">
              <span className="sr-only">Lab</span>
              <SlotText label="Lab" />
            </a>
            <a href="#experience">
              <span className="sr-only">Experience</span>
              <SlotText label="Experience" />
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
            <a href="/lab/" onClick={() => setMenuOpen(false)}>02 / Interactive Lab</a>
            <a href="#experience" onClick={() => setMenuOpen(false)}>03 / Experience</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>04 / Contact</a>
            <a href="/" hrefLang="ko" onClick={() => setMenuOpen(false)}>05 / 한국어</a>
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

            <dl className="ktw-hero-metrics" aria-label="Selected production metrics">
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

        {/* ==================== 2. SELECTED WORK (Device-Framed Split Stage) ==================== */}
        <section id="work" className="ktw-section ktw-wrap" aria-labelledby="ktw-work-heading">
          <div className="ktw-section-head">
            <div className="ktw-section-kicker mono">
              <span>01</span>
              <h2 id="ktw-work-heading">SELECTED WORK</h2>
            </div>
            <p className="ktw-section-hint mono">SELECT ANY PROJECT FOR FULL CASE STUDY</p>
          </div>

          <div className="ktw-work-split">
            {/* Left Sticky Device-Framed Preview Stage */}
            <div className="ktw-stage-col">
              <div className="ktw-stage-sticky">
                <button
                  type="button"
                  className="ktw-stage-frame"
                  style={{ background: activeWork.surface }}
                  onClick={() => activeProject && setOpenProject(activeProject)}
                  aria-label={`Open ${activeWork.shortTitle} case study`}
                >
                  {FEATURED_WORKS.map((item, idx) => (
                    <div
                      key={item.id}
                      className={`ktw-stage-slide ${idx === activeIdx ? "is-active" : ""}`}
                      style={{ background: item.surface }}
                      aria-hidden={idx !== activeIdx}
                    >
                      <WorkStageVisual item={item} isFirst={idx === 0} />
                    </div>
                  ))}
                  <span className="ktw-stage-badge mono">
                    Open case study ↗
                  </span>
                </button>

                <div className="ktw-stage-caption">
                  <div>
                    <span className="ktw-stage-metric mono">{activeWork.metric}</span>
                    <p className="ktw-stage-detail">{activeWork.metricDetail}</p>
                  </div>
                  <div className="ktw-stage-nav">
                    <button
                      type="button"
                      className="ktw-stage-step mono"
                      aria-label="Previous project preview"
                      onClick={() => setActiveIdx((i) => (i - 1 + FEATURED_WORKS.length) % FEATURED_WORKS.length)}
                    >
                      ←
                    </button>
                    <span className="ktw-stage-idx mono">
                      {activeWork.index} / 0{FEATURED_WORKS.length}
                    </span>
                    <button
                      type="button"
                      className="ktw-stage-step mono"
                      aria-label="Next project preview"
                      onClick={() => setActiveIdx((i) => (i + 1) % FEATURED_WORKS.length)}
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Project Index */}
            <div className="ktw-index-col">
              <ul className="ktw-work-list">
                {FEATURED_WORKS.map((item, idx) => {
                  const proj = byId.get(item.id);
                  if (!proj) return null;
                  const isActive = idx === activeIdx;
                  return (
                    <li key={item.id} id={`p-${item.id}`} className={isActive ? "is-active" : ""}>
                      <button
                        type="button"
                        className="ktw-work-row"
                        onMouseEnter={() => setActiveIdx(idx)}
                        onFocus={() => setActiveIdx(idx)}
                        onClick={() => setOpenProject(proj)}
                      >
                        <span className="ktw-row-num mono">{item.index}</span>
                        <span className="ktw-row-main">
                          <span className="ktw-row-title">{item.shortTitle}</span>
                          <span className="ktw-row-disc">{item.discipline}</span>
                        </span>
                        <span className="ktw-row-right">
                          <span className="ktw-row-metric mono">{item.metric}</span>
                          <span className="ktw-row-arrow" aria-hidden="true">↗</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="ktw-archive-bar">
                <button
                  type="button"
                  className="ktw-text-toggle"
                  aria-expanded={showArchive}
                  onClick={() => setShowArchive((v) => !v)}
                >
                  <span>{showArchive ? "Hide full archive" : `View remaining ${extraProjects.length} projects`}</span>
                  <span className="mono">{showArchive ? "[-]" : "[+]"}</span>
                </button>
              </div>

              {/* Remaining projects always rendered in DOM for SSR/SEO completeness */}
              <div className={`ktw-archive ${showArchive ? "is-open" : ""}`}>
                <ul className="ktw-archive-list">
                  {extraProjects.map((p) => (
                    <li key={p.id} id={`p-${p.id}`}>
                      <button type="button" className="ktw-archive-row" onClick={() => setOpenProject(p)}>
                        <span className="ktw-archive-title">{p.title}</span>
                        <span className="ktw-archive-org">{p.org} ({p.period})</span>
                        <span className="ktw-archive-stat mono">{p.stat?.value ?? p.key ?? ""}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 3. LIVE LAB INVITATION BAND ==================== */}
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

        {/* ==================== 4. EXPERIENCE & BACKGROUND ==================== */}
        <section id="experience" className="ktw-section ktw-wrap" aria-labelledby="ktw-exp-heading">
          <div className="ktw-section-head">
            <div className="ktw-section-kicker mono">
              <span>02</span>
              <h2 id="ktw-exp-heading">EXPERIENCE &amp; BACKGROUND</h2>
            </div>
            <p className="ktw-section-hint mono">ENGLISH / KOREAN / PORTUGUESE</p>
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

      {/* ==================== 5. ARCHITECTURAL DARK FOOTER ==================== */}
      <footer id="contact" className="ktw-footer">
        <div className="ktw-wrap ktw-footer-in">
          <div className="ktw-footer-top">
            <div>
              <p className="ktw-footer-kicker mono">03 / CONTACT</p>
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
