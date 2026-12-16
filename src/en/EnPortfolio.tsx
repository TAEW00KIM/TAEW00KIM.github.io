import { useEffect, useMemo, useRef, useState } from "react";
import type { Project } from "../data";
import * as enData from "../data.en";
import ThemeToggle from "../components/ThemeToggle";
import ProjectDrawer from "./ProjectDrawer";
import { RichText } from "./RichText";
import WorkShowcase from "./WorkShowcase";
import { formatSeoulTime, playTactileTick } from "./tactile";
import "./en.css";

interface CmdItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  run: () => void;
}

const LAB_CARDS = [
  {
    num: "01",
    title: "CLS & GraphQL Alias Batching Lab",
    desc: "Compare array-index skeletons and N+1 waterfalls against stable slot keys and batched alias calls.",
    href: "/lab/#cls-lab",
    metric: "0.246 → 0.003 CLS",
  },
  {
    num: "02",
    title: "AI / Vibe-Coded MVP Bug Rescue",
    desc: "Toggle fixes for 375px overflow, double-submit race conditions, SSR hydration mismatches, and auth flashes.",
    href: "/lab/#mvp-rescue",
    metric: "4 live bug fixes",
  },
  {
    num: "03",
    title: "1,500-Row Virtualized Workspace",
    desc: "Switch between zero-dependency window virtualization and full-DOM rendering with real browser frame timing.",
    href: "/lab/#virtual-bench",
    metric: "20 / 1,500 DOM rows",
  },
] as const;

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Triage & Fixed Scope",
    body: "Share your repository, Figma frames, or bug list. I inspect the real bottleneck first and reply with a clear scope, fixed timeline, and exact deliverables.",
  },
  {
    step: "02",
    title: "Verifiable Preview Milestones",
    body: "Every milestone ships to a live Vercel or staging URL so you can click through desktop and 375px mobile states on real devices before moving forward.",
  },
  {
    step: "03",
    title: "Clean TypeScript Handoff",
    body: "No tangled AI-generated patches. You get strict TypeScript, regression tests where they matter, and a concise handoff note your team can maintain.",
  },
] as const;

export default function EnPortfolio() {
  const { site, hero, experience, projects, resume } = enData;
  const [seoulTime, setSeoulTime] = useState<string>("");
  const [scrollPct, setScrollPct] = useState<number>(0);
  const [soundOn, setSoundOn] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);
  const [paletteQuery, setPaletteQuery] = useState<string>("");
  const [paletteIdx, setPaletteIdx] = useState<number>(0);
  const paletteInputRef = useRef<HTMLInputElement | null>(null);

  const tab = (id: string) => experience.tabs.find((t) => t.id === id);
  const work = tab("work");
  const activity = tab("activity");
  const edu = tab("edu");
  const award = tab("award");

  useEffect(() => {
    const updateClock = () => setSeoulTime(formatSeoulTime(new Date()));
    updateClock();
    const id = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrollPct(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        playTactileTick(soundOn, "click");
        setPaletteOpen((v) => !v);
        setPaletteQuery("");
        setPaletteIdx(0);
      } else if (e.key === "Escape" && paletteOpen) {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen, soundOn]);

  useEffect(() => {
    if (paletteOpen) paletteInputRef.current?.focus();
  }, [paletteOpen]);

  const copyEmail = async () => {
    playTactileTick(soundOn, "confirm");
    try {
      await navigator.clipboard.writeText(site.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const jumpTo = (id: string) => {
    playTactileTick(soundOn, "click");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const commands = useMemo<CmdItem[]>(() => {
    const base: CmdItem[] = [
      { id: "go-work", group: "Navigate", label: "Selected Engineering Work", hint: "#work", run: () => jumpTo("work") },
      { id: "go-lab", group: "Navigate", label: "Open Frontend Engineering Lab", hint: "/lab/", run: () => { window.location.href = "/lab/"; } },
      { id: "go-process", group: "Navigate", label: "How I Work (Delivery Process)", hint: "#process", run: () => jumpTo("process") },
      { id: "go-exp", group: "Navigate", label: "Experience & Background", hint: "#experience", run: () => jumpTo("experience") },
      { id: "go-skills", group: "Navigate", label: "Technical Stack", hint: "#skills", run: () => jumpTo("skills") },
      { id: "act-email", group: "Actions", label: `Copy email (${site.email})`, hint: "clipboard", run: () => { void copyEmail(); } },
      {
        id: "act-sound",
        group: "Actions",
        label: soundOn ? "Turn tactile sound off" : "Turn tactile sound on",
        hint: "Web Audio",
        run: () => {
          const next = !soundOn;
          setSoundOn(next);
          if (next) playTactileTick(true, "confirm");
        },
      },
      { id: "act-ko", group: "Links", label: "Switch to Korean Resume", hint: "/", run: () => { window.location.href = "/"; } },
      { id: "act-gh", group: "Links", label: "Open GitHub Profile", hint: "external", run: () => { window.open(site.github, "_blank", "noopener,noreferrer"); } },
    ];
    const projCmds: CmdItem[] = projects.slice(0, 6).map((p) => ({
      id: `proj-${p.id}`,
      group: "Case Studies",
      label: p.title,
      hint: p.stat?.value ?? p.period,
      run: () => setOpenProject(p),
    }));
    return [...base, ...projCmds];
  }, [projects, site.email, site.github, soundOn]);

  const filteredCommands = commands.filter((c) => {
    const q = paletteQuery.trim().toLowerCase();
    if (!q) return true;
    return c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q);
  });

  return (
    <div className="en-root">
      <div className="en-grain" aria-hidden="true" />
      <div className="en-progress" style={{ transform: `scaleX(${scrollPct / 100})` }} aria-hidden="true" />

      <header className="en-topbar">
        <div className="en-wrap en-topbar-in">
          <a
            className="en-brand"
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              playTactileTick(soundOn, "soft");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span className="en-brand-name">{site.nameEn}</span>
            <span className="en-brand-role mono">Full-stack / Frontend</span>
          </a>

          <div className="en-status-pill" aria-label="Location and availability">
            <span className="en-status-dot" aria-hidden="true" />
            <span className="mono">
              Seoul, KR{seoulTime ? ` / ${seoulTime} KST` : ""} / Available
            </span>
          </div>

          <nav className="en-topnav" aria-label="Primary navigation">
            <a href="#work" onClick={() => playTactileTick(soundOn, "soft")}>Work</a>
            <a href="/lab/">Lab</a>
            <a href="#experience" onClick={() => playTactileTick(soundOn, "soft")}>Experience</a>
            <button
              type="button"
              className="en-nav-btn mono"
              aria-pressed={soundOn}
              onClick={() => {
                const next = !soundOn;
                setSoundOn(next);
                if (next) playTactileTick(true, "confirm");
              }}
              title="Toggle subtle tactile click sound"
            >
              Sound: {soundOn ? "On" : "Off"}
            </button>
            <a href="/" hrefLang="ko">한국어</a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <div id="top" className="en-wrap en-page">
        <section className="en-hero" aria-labelledby="en-hero-title">
          <p className="en-kicker mono en-enter" style={{ "--delay": "0ms" } as React.CSSProperties}>
            SEOUL, SOUTH KOREA / ENGLISH, KOREAN, PORTUGUESE
          </p>
          <h1 id="en-hero-title" className="en-hero-title en-enter" style={{ "--delay": "60ms" } as React.CSSProperties}>
            Full-stack &amp; frontend craft built for <em>real traffic</em>.
          </h1>
          <div className="en-hero-grid en-enter" style={{ "--delay": "120ms" } as React.CSSProperties}>
            <div className="en-hero-copy">
              <p className="en-hero-lead">{hero.tagline[0]} {hero.tagline[1]}</p>
              <p className="en-hero-sub">{hero.tagline[2]}</p>
            </div>
            <div className="en-hero-actions">
              <button type="button" className="en-btn-primary" onClick={() => void copyEmail()}>
                {copiedEmail ? `Copied ${site.email}` : `Copy ${site.email}`}
              </button>
              <a className="en-btn-secondary" href="/lab/">
                Try Interactive Lab ↗
              </a>
              <div className="en-hero-sublinks mono">
                <a href={`mailto:${site.email}`}>Direct email</a>
                <a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                <a href={site.resumePdf} download="Kim_Taewoo_Resume_ko.pdf">Resume PDF (KR)</a>
              </div>
            </div>
          </div>
        </section>

        <ul className="en-metrics en-enter" style={{ "--delay": "180ms" } as React.CSSProperties} aria-label="Verified engineering metrics">
          <li>
            <span className="en-metric-val mono">0.246 → 0.003</span>
            <span className="en-metric-label">Vling search CLS after stable grid-slot skeleton keys (sandbox)</span>
          </li>
          <li>
            <span className="en-metric-val mono">2 req / 10 cards</span>
            <span className="en-metric-label">Channel search video fetches batched via standard GraphQL aliases</span>
          </li>
          <li>
            <span className="en-metric-val mono">~210K views</span>
            <span className="en-metric-label">Hufscheer live sports service (~7.6K active users, 97.3% desktop records)</span>
          </li>
          <li>
            <span className="en-metric-val mono">~540K records</span>
            <span className="en-metric-label">Personal hybrid MCP search index (top-10 hits 25 → 29 of 35)</span>
          </li>
        </ul>

        <main>
          <WorkShowcase
            projects={projects}
            soundOn={soundOn}
            onOpenProject={(p) => setOpenProject(p)}
          />

          <section id="lab-preview" className="en-section" aria-labelledby="lab-preview-heading">
            <div className="en-sec-head">
              <div>
                <p className="en-kicker mono">02 / INTERACTIVE ENGINEERING LAB</p>
                <h2 id="lab-preview-heading" className="en-serif-h2">
                  Don&apos;t just read claims, <em>test them live</em> in your browser.
                </h2>
              </div>
              <a className="en-btn-secondary" href="/lab/">
                Open full Lab (/lab) ↗
              </a>
            </div>
            <div className="en-lab-cards">
              {LAB_CARDS.map((card) => (
                <a
                  key={card.num}
                  href={card.href}
                  className="en-lab-card"
                  onMouseEnter={() => playTactileTick(soundOn, "soft")}
                >
                  <div className="en-lab-card-top mono">
                    <span>EXP {card.num}</span>
                    <span className="is-accent-text">{card.metric}</span>
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                  <span className="en-lab-card-cta mono">Launch experiment →</span>
                </a>
              ))}
            </div>
          </section>

          <section id="process" className="en-section" aria-labelledby="process-heading">
            <div className="en-sec-head">
              <div>
                <p className="en-kicker mono">03 / HOW I WORK</p>
                <h2 id="process-heading" className="en-serif-h2">
                  Predictable milestones for <em>fast-moving</em> product teams.
                </h2>
              </div>
              <p className="en-sec-note">
                Available for focused Next.js / React frontend engineering, AI-generated MVP rescue (Lovable, Bolt,
                Cursor), and performance optimization.
              </p>
            </div>
            <ol className="en-process-grid">
              {PROCESS_STEPS.map((item) => (
                <li key={item.step}>
                  <span className="en-process-num mono">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="experience" className="en-section" aria-labelledby="exp-heading">
            <div className="en-sec-head">
              <div>
                <p className="en-kicker mono">04 / EXPERIENCE &amp; BACKGROUND</p>
                <h2 id="exp-heading" className="en-serif-h2">
                  Where I&apos;ve built, <em>shipped</em>, and led.
                </h2>
              </div>
              <p className="en-sec-note">{site.school}</p>
            </div>

            {work && (
              <div className="en-exp-group">
                <h3 className="en-group-title mono">{work.label.toUpperCase()}</h3>
                <ul className="en-entry-list">
                  {work.items.map((item) => (
                    <li key={`${item.org}-${item.title}`} className="en-entry">
                      <span className="en-entry-date mono">{item.period}</span>
                      <div className="en-entry-body">
                        <h4>{item.title}</h4>
                        <p className="en-entry-org">{item.org}</p>
                        <ul className="en-bullets">
                          {item.bullets.map((b, i) =>
                            Array.isArray(b) ? (
                              <li key={i} className="en-sub-wrap">
                                <ul className="en-sub-bullets">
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
                        {item.tags && item.tags.length > 0 && (
                          <p className="en-entry-tags mono">{item.tags.join(" / ")}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="en-bg-two-col">
              {activity && (
                <div className="en-exp-group">
                  <h3 className="en-group-title mono">{activity.label.toUpperCase()}</h3>
                  <ul className="en-compact-list">
                    {activity.items.map((item) => (
                      <li key={`${item.org}-${item.title}`}>
                        <div className="en-compact-top">
                          <h4>{item.title}</h4>
                          <span className="mono en-dim">{item.period}</span>
                        </div>
                        <p className="en-entry-org">{item.org}</p>
                        {item.bullets.length > 0 && (
                          <p className="en-compact-desc">
                            <RichText text={item.bullets.filter((b): b is string => typeof b === "string").join(" ")} />
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="en-bg-stack">
                {edu && (
                  <div className="en-exp-group">
                    <h3 className="en-group-title mono">{edu.label.toUpperCase()}</h3>
                    <ul className="en-compact-list">
                      {edu.items.map((item) => (
                        <li key={item.title}>
                          <div className="en-compact-top">
                            <h4>{item.title}</h4>
                            <span className="mono en-dim">{item.period}</span>
                          </div>
                          <p className="en-entry-org">{item.org}</p>
                          {item.bullets.length > 0 && (
                            <ul className="en-bullets">
                              {item.bullets.map((b, i) =>
                                typeof b === "string" ? <li key={i}><RichText text={b} /></li> : null,
                              )}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {award && (
                  <div className="en-exp-group">
                    <h3 className="en-group-title mono">{award.label.toUpperCase()}</h3>
                    <ul className="en-compact-list">
                      {award.items.map((item) => (
                        <li key={item.title}>
                          <div className="en-compact-top">
                            <h4>{item.title}</h4>
                            <span className="mono en-dim">{item.period}</span>
                          </div>
                          <p className="en-entry-org">{item.org}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>

          <section id="skills" className="en-section" aria-labelledby="skills-heading">
            <div className="en-sec-head">
              <div>
                <p className="en-kicker mono">05 / TECHNICAL STACK</p>
                <h2 id="skills-heading" className="en-serif-h2">
                  Tools used in <em>production</em>.
                </h2>
              </div>
            </div>
            <dl className="en-skills-grid">
              {resume.skills.map((group) => (
                <div key={group.group}>
                  <dt className="mono">{group.group.toUpperCase()}</dt>
                  <dd>{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="contact" className="en-cta" aria-labelledby="contact-heading">
            <div>
              <p className="en-kicker mono">START A CONVERSATION</p>
              <h2 id="contact-heading" className="en-serif-h2">
                Have a Next.js app, Figma handoff, or AI MVP to <em>ship cleanly</em>?
              </h2>
              <p className="en-cta-desc">
                Send your repository, live URL, or brief. Clear communication in English, Korean, and Portuguese.
              </p>
            </div>
            <div className="en-cta-actions">
              <button type="button" className="en-btn-primary" onClick={() => void copyEmail()}>
                {copiedEmail ? "Email copied to clipboard" : `Copy ${site.email}`}
              </button>
              <a className="en-btn-secondary" href={`mailto:${site.email}?subject=Project%20Inquiry`}>
                Open email client ↗
              </a>
            </div>
          </section>
        </main>

        <footer className="en-footer">
          <p className="mono">
            {site.nameEn} / {site.footer} / <a href="/lab/">Lab</a> / <a href="/">한국어 이력서</a> /{" "}
            <a href="/en/llms.txt">llms.txt</a>
          </p>
        </footer>
      </div>

      {/* Tactile floating dock (Rauno-inspired utility bar) */}
      <nav className="en-dock" aria-label="Quick navigation dock">
        <button type="button" onClick={() => jumpTo("work")}>Work</button>
        <a href="/lab/">Lab</a>
        <button type="button" onClick={() => jumpTo("process")}>Process</button>
        <button type="button" onClick={() => jumpTo("experience")}>Experience</button>
        <span className="en-dock-sep" aria-hidden="true" />
        <button type="button" className="is-accent-btn" onClick={() => void copyEmail()}>
          {copiedEmail ? "Copied" : "Email"}
        </button>
        <button
          type="button"
          className="en-dock-kbd mono"
          onClick={() => {
            playTactileTick(soundOn, "click");
            setPaletteOpen(true);
            setPaletteQuery("");
            setPaletteIdx(0);
          }}
          aria-label="Open command palette"
        >
          ⌘K
        </button>
      </nav>

      <ProjectDrawer project={openProject} onClose={() => setOpenProject(null)} />

      {paletteOpen && (
        <div className="en-cmd-backdrop" role="presentation" onClick={() => setPaletteOpen(false)}>
          <div
            className="en-cmd-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Quick command palette"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              ref={paletteInputRef}
              type="text"
              className="en-cmd-input"
              value={paletteQuery}
              placeholder="Jump to section, case study, or action..."
              onChange={(e) => {
                setPaletteQuery(e.target.value);
                setPaletteIdx(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setPaletteIdx((i) => Math.min(filteredCommands.length - 1, i + 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setPaletteIdx((i) => Math.max(0, i - 1));
                } else if (e.key === "Enter" && filteredCommands[paletteIdx]) {
                  e.preventDefault();
                  filteredCommands[paletteIdx].run();
                  setPaletteOpen(false);
                } else if (e.key === "Escape") {
                  setPaletteOpen(false);
                }
              }}
            />
            <ul className="en-cmd-list" role="listbox">
              {filteredCommands.map((cmd, idx) => (
                <li key={cmd.id}>
                  <button
                    type="button"
                    className={idx === paletteIdx ? "is-active" : undefined}
                    onMouseEnter={() => setPaletteIdx(idx)}
                    onClick={() => {
                      cmd.run();
                      setPaletteOpen(false);
                    }}
                  >
                    <span className="en-cmd-left">
                      <span className="en-cmd-group mono">{cmd.group}</span>
                      <span>{cmd.label}</span>
                    </span>
                    <span className="mono en-dim">{cmd.hint}</span>
                  </button>
                </li>
              ))}
              {filteredCommands.length === 0 && (
                <li className="en-cmd-empty mono">No matching commands.</li>
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
