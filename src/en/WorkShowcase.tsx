import { useState } from "react";
import type { Project } from "../data";
import { RichText } from "./RichText";
import { playTactileTick } from "./tactile";

type FilterKey = "all" | "frontend" | "backend" | "ai";

const FILTER_MAP: Record<string, Exclude<FilterKey, "all">> = {
  "vling-perf": "frontend",
  "vling-search": "frontend",
  "manager-desktop": "frontend",
  "cheer-spam": "backend",
  "ci-deploy": "backend",
  loci: "backend",
  pinta: "backend",
  "history-mcp": "ai",
  "llm-masking": "ai",
  hanpan: "ai",
  "agent-env": "ai",
};

const FEATURED_ORDER = [
  "vling-perf",
  "vling-search",
  "manager-desktop",
  "history-mcp",
  "hanpan",
  "cheer-spam",
  "llm-masking",
  "ci-deploy",
  "agent-env",
  "loci",
  "pinta",
];

interface WorkShowcaseProps {
  projects: Project[];
  soundOn: boolean;
  onOpenProject: (project: Project) => void;
}

export default function WorkShowcase({ projects, soundOn, onOpenProject }: WorkShowcaseProps) {
  const byId = new Map(projects.map((p) => [p.id, p]));
  const ordered = FEATURED_ORDER.map((id) => byId.get(id)).filter((p): p is Project => Boolean(p));

  const [filter, setFilter] = useState<FilterKey>("all");
  const [activeId, setActiveId] = useState<string>(ordered[0]?.id ?? "vling-perf");
  const [barView, setBarView] = useState<"after" | "before">("after");
  const [imgIdx, setImgIdx] = useState<number>(0);

  const visible = filter === "all" ? ordered : ordered.filter((p) => FILTER_MAP[p.id] === filter);
  const active = visible.find((p) => p.id === activeId) ?? visible[0] ?? ordered[0];

  const selectProject = (id: string) => {
    if (id !== activeId) {
      setActiveId(id);
      setImgIdx(0);
      playTactileTick(soundOn, "soft");
    }
  };

  const activeImages = active?.images ?? [];
  const shownImage = activeImages[imgIdx] ?? activeImages[0];

  return (
    <section id="work" className="en-section" aria-labelledby="work-heading">
      <div className="en-sec-head">
        <div>
          <p className="en-kicker mono">01 / SELECTED ENGINEERING WORK</p>
          <h2 id="work-heading" className="en-serif-h2">
            Shipped work, measured in <em>production</em> and sandboxes.
          </h2>
        </div>
        <div className="en-filter-bar" role="group" aria-label="Filter projects by discipline">
          {(
            [
              ["all", `All (${ordered.length})`],
              ["frontend", "Frontend & Perf"],
              ["ai", "AI & Apps"],
              ["backend", "Backend & Ops"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={filter === key ? "is-active" : undefined}
              aria-pressed={filter === key}
              onClick={() => {
                setFilter(key);
                playTactileTick(soundOn, "click");
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="en-work-grid">
        <ul className="en-work-list" aria-label="Project index">
          {visible.map((p, idx) => {
            const isSelected = active?.id === p.id;
            return (
              <li key={p.id} id={`p-${p.id}`} className={isSelected ? "is-active" : undefined}>
                <button
                  type="button"
                  className="en-work-row"
                  onMouseEnter={() => selectProject(p.id)}
                  onFocus={() => selectProject(p.id)}
                  onClick={() => {
                    selectProject(p.id);
                    playTactileTick(soundOn, "confirm");
                    onOpenProject(p);
                  }}
                >
                  <span className="en-work-num mono">{String(idx + 1).padStart(2, "0")}</span>
                  <div className="en-work-main">
                    <span className="en-work-title">{p.title}</span>
                    <span className="en-work-sub">
                      {p.org} / {p.period}
                    </span>
                  </div>
                  <div className="en-work-right">
                    {p.stat && <span className="en-work-stat mono">{p.stat.value}</span>}
                    <span className="en-work-arrow mono" aria-hidden="true">→</span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>

        {active && (
          <aside className="en-stage" aria-live="polite" aria-label="Selected project preview">
            <div className="en-stage-bar">
              <span className="mono">INSPECTOR / {active.org.toUpperCase()}</span>
              <span className="mono en-dim">{active.period}</span>
            </div>

            <div className="en-stage-body">
              <div className="en-stage-title-row">
                <h3>{active.title}</h3>
                {active.stat && (
                  <div className="en-stage-metric">
                    <span className="mono en-stage-metric-val">{active.stat.value}</span>
                    <span className="en-stage-metric-label">{active.stat.label}</span>
                  </div>
                )}
              </div>

              {active.bars && active.bars.length > 0 && (
                <div className="en-stage-visual">
                  <div className="en-stage-toggle-row">
                    <span className="mono en-dim">SANDBOX BENCHMARKS</span>
                    <div className="en-mini-seg" role="group" aria-label="Benchmark state">
                      <button
                        type="button"
                        className={barView === "before" ? "is-active" : undefined}
                        onClick={() => {
                          setBarView("before");
                          playTactileTick(soundOn, "soft");
                        }}
                      >
                        Before
                      </button>
                      <button
                        type="button"
                        className={barView === "after" ? "is-active is-accent" : undefined}
                        onClick={() => {
                          setBarView("after");
                          playTactileTick(soundOn, "soft");
                        }}
                      >
                        After fix
                      </button>
                    </div>
                  </div>
                  <div className="en-stage-bars">
                    {active.bars.map((b) => {
                      const max = Math.max(b.before, b.after) || 1;
                      const val = barView === "before" ? b.before : b.after;
                      const pct = Math.max(3, Math.round((val / max) * 100));
                      return (
                        <div key={b.label} className="en-sbar">
                          <div className="en-sbar-head">
                            <span>{b.label}</span>
                            <span className={`mono ${barView === "after" ? "is-accent-text" : ""}`}>
                              {val}{b.unit}
                            </span>
                          </div>
                          <div className="en-sbar-track">
                            <span
                              className={`en-sbar-fill ${barView === "after" ? "is-accent" : ""}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {shownImage && (
                <div className="en-stage-visual">
                  <div className="en-stage-img-frame">
                    <img
                      src={shownImage.src}
                      srcSet={shownImage.src2x ? `${shownImage.src} 1x, ${shownImage.src2x} 2x` : undefined}
                      width={shownImage.width}
                      height={shownImage.height}
                      alt={shownImage.alt}
                    />
                  </div>
                  {activeImages.length > 1 && (
                    <div className="en-stage-img-tabs">
                      {activeImages.map((img, i) => (
                        <button
                          key={img.src}
                          type="button"
                          className={i === imgIdx ? "is-active mono" : "mono"}
                          onClick={() => {
                            setImgIdx(i);
                            playTactileTick(soundOn, "soft");
                          }}
                        >
                          Screen {i + 1}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <dl className="en-stage-psr">
                {active.problem && (
                  <div>
                    <dt className="mono">PROBLEM</dt>
                    <dd><RichText text={active.problem} /></dd>
                  </div>
                )}
                {active.result && (
                  <div>
                    <dt className="mono">OUTCOME</dt>
                    <dd><RichText text={active.result} /></dd>
                  </div>
                )}
              </dl>

              <p className="en-stage-tags mono">{active.tags.join(" / ")}</p>

              <div className="en-stage-actions">
                <button
                  type="button"
                  className="en-btn-primary"
                  onClick={() => {
                    playTactileTick(soundOn, "confirm");
                    onOpenProject(active);
                  }}
                >
                  Open full case study
                </button>
                {active.id === "vling-perf" && (
                  <a className="en-btn-secondary" href="/lab/#cls-lab">
                    Try live CLS simulator ↗
                  </a>
                )}
                {active.links?.[0] && active.id !== "vling-perf" && (
                  <a
                    className="en-btn-secondary"
                    href={active.links[0].href}
                    target={/^https?:\/\//.test(active.links[0].href) ? "_blank" : undefined}
                    rel={/^https?:\/\//.test(active.links[0].href) ? "noreferrer" : undefined}
                  >
                    {active.links[0].label} ↗
                  </a>
                )}
              </div>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
