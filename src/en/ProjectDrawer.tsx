import { useEffect, useRef } from "react";
import type { Project } from "../data";
import { BrowserFrame, PhoneFrame } from "./DeviceFrame";
import { RichText } from "./RichText";

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasOnlyPortraitImages =
    Boolean(project.images?.length) &&
    project.images!.every((img) => img.width < img.height);

  return (
    <div className="ktw-sheet-backdrop" role="presentation" onClick={onClose}>
      <aside
        className="ktw-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ktw-sheet-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ktw-sheet-bar">
          <span className="ktw-sub-label mono">
            CASE STUDY / {project.period}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="ktw-sheet-close mono"
            onClick={onClose}
          >
            Close [ESC]
          </button>
        </div>

        <div className="ktw-sheet-body">
          <p className="ktw-sheet-org">{project.org}</p>
          <h2 id="ktw-sheet-title" className="ktw-sheet-title">
            {project.title}
          </h2>

          {project.stat && (
            <div className="ktw-sheet-stat">
              <span className="ktw-sheet-stat-val">{project.stat.value}</span>
              <span className="ktw-sheet-stat-label">{project.stat.label}</span>
            </div>
          )}

          {(project.problem || project.solution || project.result) && (
            <dl className="ktw-psr">
              {project.problem && (
                <div>
                  <dt className="mono">Problem</dt>
                  <dd><RichText text={project.problem} /></dd>
                </div>
              )}
              {project.solution && (
                <div>
                  <dt className="mono">Solution</dt>
                  <dd><RichText text={project.solution} /></dd>
                </div>
              )}
              {project.result && (
                <div className="is-result">
                  <dt className="mono">Result</dt>
                  <dd><RichText text={project.result} /></dd>
                </div>
              )}
            </dl>
          )}

          {project.bars && project.bars.length > 0 && (
            <div className="ktw-sheet-bars">
              <p className="ktw-sub-label mono">MEASURED BEFORE / AFTER</p>
              <div className="ktw-bars">
                {project.bars.map((b) => {
                  const max = Math.max(b.before, b.after) || 1;
                  const beforePct = Math.max(4, Math.round((b.before / max) * 100));
                  const afterPct = Math.max(2, Math.round((b.after / max) * 100));
                  return (
                    <div key={b.label} className="ktw-bar-item">
                      <div className="ktw-bar-top">
                        <span>{b.label}</span>
                        <span className="mono">
                          {b.before}{b.unit} -&gt; <strong>{b.after}{b.unit}</strong>
                        </span>
                      </div>
                      <div className="ktw-bar-tracks">
                        <span className="ktw-bar-before" style={{ width: `${beforePct}%` }} />
                        <span className="ktw-bar-after" style={{ width: `${afterPct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {project.images && project.images.length > 0 && (
            <div className={`ktw-sheet-images ${hasOnlyPortraitImages ? "is-phones-grid" : ""}`}>
              {project.images.map((img) => {
                const isMobileShot = img.width < img.height;
                const urlHint = img.src.includes("video-search")
                  ? "vling.net/search/video"
                  : img.src.includes("channel-search")
                    ? "vling.net/search/channel"
                    : "kimtaewoo.dev";
                return (
                  <figure key={img.src} className={isMobileShot ? "ktw-fig-phone" : "ktw-fig-desktop"}>
                    <div className="ktw-fig-stage">
                      {isMobileShot ? (
                        <PhoneFrame
                          src={img.src}
                          alt={img.alt}
                          width={img.width}
                          height={img.height}
                          size="md"
                        />
                      ) : (
                        <BrowserFrame
                          url={urlHint}
                          src={img.src}
                          srcSet={img.src2x ? `${img.src} 1x, ${img.src2x} 2x` : undefined}
                          alt={img.alt}
                          width={img.width}
                          height={img.height}
                        />
                      )}
                    </div>
                    {img.caption && <figcaption>{img.caption}</figcaption>}
                  </figure>
                );
              })}
            </div>
          )}

          {project.sections && project.sections.length > 0 && (
            <div className="ktw-sheet-sections">
              {project.sections.map((sec) => (
                <section key={sec.heading}>
                  <h3>{sec.heading}</h3>
                  <ul className="ktw-bullets">
                    {sec.paras.map((para, i) =>
                      Array.isArray(para) ? (
                        <li key={i} className="ktw-sub-wrap">
                          <ul className="ktw-sub-bullets">
                            {para.map((sub, j) => (
                              <li key={j}><RichText text={sub} /></li>
                            ))}
                          </ul>
                        </li>
                      ) : (
                        <li key={i}><RichText text={para} /></li>
                      ),
                    )}
                  </ul>
                </section>
              ))}
            </div>
          )}

          <div className="ktw-sheet-meta">
            <p className="mono ktw-sheet-tags">{project.tags.join(" / ")}</p>
            <div className="ktw-sheet-links">
              {project.id === "vling-perf" && (
                <a href="/lab/#cls-lab">Try live CLS simulator ↗</a>
              )}
              {project.links?.map((link) => {
                const ext = /^https?:\/\//.test(link.href);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target={ext ? "_blank" : undefined}
                    rel={ext ? "noreferrer" : undefined}
                  >
                    {link.label} ↗
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
