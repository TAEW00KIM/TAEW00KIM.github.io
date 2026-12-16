import { useEffect, useRef, useState } from "react";
import type { Project } from "../data";
import * as enData from "../data.en";
import { Magnetic } from "./Magnetic";
import ProjectDrawer from "./ProjectDrawer";
import { RichText } from "./RichText";
import { formatSeoulTime } from "./tactile";
import "./en.css";

interface FeaturedPreview {
  id: string;
  shortTitle: string;
  discipline: string;
  metric: string;
  bg: string;
  image?: string;
}

const FEATURED_PREVIEWS: FeaturedPreview[] = [
  {
    id: "vling-perf",
    shortTitle: "Vling Performance",
    discipline: "Frontend & Web Vitals",
    metric: "CLS 0.246 → 0.003",
    bg: "#dfe2e6",
    image: "/vling-video-search@2x.webp",
  },
  {
    id: "vling-search",
    shortTitle: "Vling Search Redesign",
    discipline: "Next.js & GraphQL",
    metric: "2 req / 10 cards",
    bg: "#d9dee3",
    image: "/vling-channel-search@2x.webp",
  },
  {
    id: "manager-desktop",
    shortTitle: "Hufscheer Manager",
    discipline: "Product & Real-time Web",
    metric: "97.3% desktop records",
    bg: "#e3e5e2",
    image: "/hufscheer-cheer.png",
  },
  {
    id: "history-mcp",
    shortTitle: "History MCP Search",
    discipline: "AI Pipeline & Hybrid Search",
    metric: "~540K indexed records",
    bg: "#23252a",
  },
  {
    id: "hanpan",
    shortTitle: "Hanpan iOS",
    discipline: "SwiftUI, Security & QA Gate",
    metric: "App Store 1.0 / 13 → 0",
    bg: "#26282d",
    image: "/hufscheer-timeline.png",
  },
];

export default function EnPortfolio() {
  const { site, hero, experience, projects, resume } = enData;
  const byId = new Map(projects.map((p) => [p.id, p]));
  const featuredIds = new Set(FEATURED_PREVIEWS.map((f) => f.id));
  const extraProjects = projects.filter((p) => !featuredIds.has(p.id));

  const [seoulTime, setSeoulTime] = useState("");
  const [showFloatingMenu, setShowFloatingMenu] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showArchive, setShowArchive] = useState(false);
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);

  // Floating cursor-following work preview (Dennis signature)
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const floatRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: 0, y: 0, tx: 0, ty: 0, cx: 0, cy: 0 });

  const workExp = experience.tabs.find((t) => t.id === "work");
  const eduExp = experience.tabs.find((t) => t.id === "edu");
  const actExp = experience.tabs.find((t) => t.id === "activity");
  const awardExp = experience.tabs.find((t) => t.id === "award");

  useEffect(() => {
    const tick = () => setSeoulTime(formatSeoulTime(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowFloatingMenu(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Smooth inertial lerp loop for the floating project thumbnail & View cursor
  useEffect(() => {
    let raf = 0;
    const step = () => {
      const p = posRef.current;
      p.x += (p.tx - p.x) * 0.12;
      p.y += (p.ty - p.y) * 0.12;
      p.cx += (p.tx - p.cx) * 0.22;
      p.cy += (p.ty - p.cy) * 0.22;
      if (floatRef.current) {
        floatRef.current.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${p.cx.toFixed(1)}px, ${p.cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleWorkMouseMove = (e: React.MouseEvent) => {
    posRef.current.tx = e.clientX;
    posRef.current.ty = e.clientY;
  };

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
    <div className="dn-root">
      {/* Floating magnetic hamburger button after scrolling past hero */}
      <div className={`dn-fab-wrap ${showFloatingMenu || menuOpen ? "is-visible" : ""}`}>
        <Magnetic strength={0.32}>
          <button
            type="button"
            className={`dn-fab ${menuOpen ? "is-open" : ""}`}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="dn-fab-fill" aria-hidden="true" />
            <span className="dn-fab-lines" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </Magnetic>
      </div>

      {/* Side navigation drawer */}
      {menuOpen && (
        <div className="dn-nav-backdrop" role="presentation" onClick={() => setMenuOpen(false)}>
          <aside className="dn-nav-drawer" aria-label="Site navigation" onClick={(e) => e.stopPropagation()}>
            <p className="dn-drawer-kicker">NAVIGATION</p>
            <nav className="dn-drawer-links">
              <a href="#top" onClick={() => setMenuOpen(false)}>Home</a>
              <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
              <a href="/lab/" onClick={() => setMenuOpen(false)}>Interactive Lab</a>
              <a href="#background" onClick={() => setMenuOpen(false)}>Background</a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            </nav>
            <div className="dn-drawer-foot">
              <p className="dn-drawer-kicker">LINKS</p>
              <div className="dn-drawer-socials">
                <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href="/">한국어</a>
                <a href="/en/llms.txt">llms.txt</a>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* ==================== 1. HERO (Stone Grey #999D9E) ==================== */}
      <header id="top" className="dn-hero">
        <div className="dn-topbar">
          <Magnetic strength={0.2}>
            <a className="dn-credit" href="#top">
              <span className="dn-copy-mark" aria-hidden="true">©</span>
              <span>Code by Taewoo</span>
            </a>
          </Magnetic>
          <nav className="dn-nav" aria-label="Main navigation">
            <a href="#work"><span>Work</span></a>
            <a href="/lab/"><span>Lab</span></a>
            <a href="#background"><span>About</span></a>
            <a href="#contact"><span>Contact</span></a>
            <a href="/" hrefLang="ko"><span>한국어</span></a>
          </nav>
        </div>

        <div className="dn-hero-portrait" aria-hidden="true">
          <img
            src="/portrait-cutout.png"
            alt="Kim Taewoo portrait"
            width={512}
            height={658}
            fetchPriority="high"
          />
        </div>

        <div className="dn-hero-middle">
          <div className="dn-location">
            <div className="dn-location-text">
              <span>Located</span>
              <span>in Seoul,</span>
              <span>South Korea</span>
            </div>
            <div className="dn-globe" aria-hidden="true">
              <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.3">
                <circle cx="18" cy="18" r="14" />
                <ellipse cx="18" cy="18" rx="6.5" ry="14" />
                <line x1="4" y1="18" x2="32" y2="18" />
                <path d="M6.5 11.5 Q18 14.5 29.5 11.5" />
                <path d="M6.5 24.5 Q18 21.5 29.5 24.5" />
              </svg>
            </div>
          </div>

          <div className="dn-role-block">
            <span className="dn-role-arrow" aria-hidden="true">↘</span>
            <h1>
              <span>Full-stack</span>
              <span>&amp; Frontend Engineer</span>
            </h1>
          </div>
        </div>

        <div className="dn-big-name" aria-hidden="true">
          <div className="dn-big-track">
            <span>Kim Taewoo</span>
            <span className="dn-big-dash" />
            <span>Kim Taewoo</span>
            <span className="dn-big-dash" />
            <span>Kim Taewoo</span>
            <span className="dn-big-dash" />
            <span>Kim Taewoo</span>
            <span className="dn-big-dash" />
          </div>
        </div>
      </header>

      <main className="dn-main">
        {/* ==================== 2. INTRO (Pure White) ==================== */}
        <section className="dn-intro dn-wrap" aria-label="Introduction">
          <div className="dn-intro-grid">
            <p className="dn-intro-statement">
              Helping teams ship fast, resilient web products that hold up under real traffic.
              No unnecessary noise, always measured in production.
            </p>
            <div className="dn-intro-side">
              <p className="dn-intro-copy">
                {hero.tagline[1]} {hero.tagline[2]}
              </p>
              <div className="dn-intro-cta">
                <Magnetic strength={0.35}>
                  <a className="dn-circle-btn" href="/lab/">
                    <span className="dn-circle-fill" aria-hidden="true" />
                    <span className="dn-circle-text">Live Lab</span>
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 3. RECENT WORK (Hover Cursor Preview) ==================== */}
        <section id="work" className="dn-work dn-wrap" aria-labelledby="dn-work-heading">
          <div className="dn-section-top">
            <h2 id="dn-work-heading" className="dn-label">RECENT WORK</h2>
            <span className="dn-label dn-hide-mobile">CLICK ANY ROW FOR FULL CASE STUDY</span>
          </div>

          <ul
            className="dn-work-list"
            onMouseMove={handleWorkMouseMove}
            onMouseLeave={() => setHoverIdx(null)}
          >
            {FEATURED_PREVIEWS.map((item, idx) => {
              const proj = byId.get(item.id);
              if (!proj) return null;
              return (
                <li
                  key={item.id}
                  id={`p-${item.id}`}
                  onMouseEnter={(e) => {
                    posRef.current.tx = e.clientX;
                    posRef.current.ty = e.clientY;
                    if (hoverIdx === null) {
                      posRef.current.x = e.clientX;
                      posRef.current.y = e.clientY;
                      posRef.current.cx = e.clientX;
                      posRef.current.cy = e.clientY;
                    }
                    setHoverIdx(idx);
                  }}
                >
                  <button
                    type="button"
                    className="dn-work-row"
                    onClick={() => setOpenProject(proj)}
                  >
                    <span className="dn-work-title">{item.shortTitle}</span>
                    <span className="dn-work-meta">
                      <span>{item.discipline}</span>
                      <span className="dn-work-metric mono">{item.metric}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="dn-more-row">
            <Magnetic strength={0.28}>
              <button
                type="button"
                className="dn-pill-btn"
                aria-expanded={showArchive}
                onClick={() => setShowArchive((v) => !v)}
              >
                <span className="dn-pill-fill" aria-hidden="true" />
                <span className="dn-pill-text">
                  {showArchive ? "Hide archive" : "More work"}
                  <sup>{projects.length}</sup>
                </span>
              </button>
            </Magnetic>
            <Magnetic strength={0.28}>
              <a className="dn-pill-btn" href="/lab/">
                <span className="dn-pill-fill" aria-hidden="true" />
                <span className="dn-pill-text">Interactive Lab ↗</span>
              </a>
            </Magnetic>
          </div>

          {/* All remaining projects stay rendered in DOM (visually expanded on demand) for SEO/GEO completeness */}
          <div className={`dn-archive ${showArchive ? "is-open" : ""}`}>
            <ul className="dn-archive-list">
              {extraProjects.map((p) => (
                <li key={p.id} id={`p-${p.id}`}>
                  <button type="button" className="dn-archive-row" onClick={() => setOpenProject(p)}>
                    <span className="dn-archive-title">{p.title}</span>
                    <span className="dn-archive-sub">{p.org} / {p.period}</span>
                    <span className="dn-archive-stat mono">{p.stat?.value ?? p.key ?? ""}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ==================== 4. BACKGROUND (Experience, Education, Stack) ==================== */}
        <section id="background" className="dn-bg dn-wrap" aria-labelledby="dn-bg-heading">
          <div className="dn-section-top">
            <h2 id="dn-bg-heading" className="dn-label">EXPERIENCE &amp; BACKGROUND</h2>
            <span className="dn-label">ENGLISH, KOREAN, PORTUGUESE</span>
          </div>

          {workExp && (
            <div className="dn-exp-list">
              {workExp.items.map((item) => (
                <article key={`${item.org}-${item.title}`} className="dn-exp-row">
                  <span className="dn-exp-period mono">{item.period}</span>
                  <div className="dn-exp-main">
                    <h3>{item.title}</h3>
                    <p className="dn-exp-org">{item.org}</p>
                    <ul className="dn-bullets">
                      {item.bullets.map((b, i) =>
                        Array.isArray(b) ? (
                          <li key={i} className="dn-sub-wrap">
                            <ul className="dn-sub-bullets">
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
                  <p className="dn-exp-tags mono">{(item.tags ?? []).join(" / ")}</p>
                </article>
              ))}
            </div>
          )}

          <div className="dn-info-grid">
            {eduExp && (
              <div>
                <h3 className="dn-label">EDUCATION &amp; LANGUAGES</h3>
                <ul className="dn-info-list">
                  {eduExp.items.map((item) => (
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
              <div>
                <h3 className="dn-label">LEADERSHIP &amp; ACTIVITIES</h3>
                <ul className="dn-info-list">
                  {actExp.items.map((item) => (
                    <li key={`${item.org}-${item.title}`}>
                      <strong>{item.title}</strong>
                      <span>{item.org} ({item.period})</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h3 className="dn-label">STACK &amp; AWARDS</h3>
              <dl className="dn-stack-dl">
                {resume.skills.map((s) => (
                  <div key={s.group}>
                    <dt>{s.group}</dt>
                    <dd>{s.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
              {awardExp && (
                <ul className="dn-awards-mini">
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

      {/* Curved bridge into dark footer */}
      <div className="dn-curve-wrap" aria-hidden="true">
        <div className="dn-curve" />
      </div>

      {/* ==================== 5. FOOTER (Deep Charcoal #1C1D20) ==================== */}
      <footer id="contact" className="dn-footer">
        <div className="dn-wrap dn-footer-in">
          <div className="dn-footer-top">
            <div className="dn-footer-headline">
              <div className="dn-footer-title-line">
                <img className="dn-footer-avatar" src="/portrait.jpg" alt="" width={72} height={72} />
                <h2>Let&apos;s work</h2>
              </div>
              <h2>together</h2>
            </div>
            <span className="dn-footer-arrow" aria-hidden="true">↙</span>
          </div>

          <div className="dn-footer-rule-wrap">
            <div className="dn-footer-rule" />
            <div className="dn-footer-circle-pos">
              <Magnetic strength={0.35}>
                <button
                  type="button"
                  className="dn-circle-btn is-blue"
                  onClick={() => void copyEmail()}
                >
                  <span className="dn-circle-fill" aria-hidden="true" />
                  <span className="dn-circle-text">{copied ? "Copied" : "Get in touch"}</span>
                </button>
              </Magnetic>
            </div>
          </div>

          <div className="dn-footer-pills">
            <Magnetic strength={0.2}>
              <a className="dn-pill-btn is-dark" href={`mailto:${site.email}`}>
                <span className="dn-pill-fill" aria-hidden="true" />
                <span className="dn-pill-text">{site.email}</span>
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a className="dn-pill-btn is-dark" href="/lab/">
                <span className="dn-pill-fill" aria-hidden="true" />
                <span className="dn-pill-text">Frontend Engineering Lab ↗</span>
              </a>
            </Magnetic>
          </div>

          <div className="dn-footer-bottom">
            <div className="dn-footer-meta-group">
              <div>
                <p className="dn-footer-kicker">VERSION</p>
                <p>2026 © Edition</p>
              </div>
              <div>
                <p className="dn-footer-kicker">LOCAL TIME</p>
                <p className="mono">{seoulTime ? `${seoulTime} KST (GMT+9)` : "Seoul, GMT+9"}</p>
              </div>
            </div>
            <div>
              <p className="dn-footer-kicker">LINKS</p>
              <div className="dn-footer-links">
                <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href="/lab/">Lab</a>
                <a href={site.resumePdf} download="Kim_Taewoo_Resume_ko.pdf">Resume (KR)</a>
                <a href="/">한국어</a>
                <a href="/en/llms.txt">llms.txt</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating inertial preview card & blue View cursor */}
      <div
        ref={floatRef}
        className={`dn-float-modal ${hoverIdx !== null ? "is-active" : ""}`}
        aria-hidden="true"
      >
        <div
          className="dn-float-slider"
          style={{ transform: `translateY(-${(hoverIdx ?? 0) * 100}%)` }}
        >
          {FEATURED_PREVIEWS.map((item) => (
            <div key={item.id} className="dn-float-slide" style={{ background: item.bg }}>
              {item.image ? (
                <img src={item.image} alt="" />
              ) : (
                <div className="dn-float-typo">
                  <span className="mono">{item.metric}</span>
                  <strong>{item.shortTitle}</strong>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div
        ref={cursorRef}
        className={`dn-view-cursor ${hoverIdx !== null ? "is-active" : ""}`}
        aria-hidden="true"
      >
        View
      </div>

      <ProjectDrawer project={openProject} onClose={() => setOpenProject(null)} />
    </div>
  );
}
