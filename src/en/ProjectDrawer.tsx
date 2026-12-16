import { useEffect, useRef } from "react";
import type { Project } from "../data";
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

  return (
    <div className="dn-sheet-backdrop" role="presentation" onClick={onClose}>
      <aside
        className="dn-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dn-sheet-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="dn-sheet-bar">
          <span className="dn-label">
            CASE STUDY / {project.period}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="dn-sheet-close"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        <div className="dn-sheet-body">
          <p className="dn-sheet-org">{project.org}</p>
          <h2 id="dn-sheet-title" className="dn-sheet-title">
            {project.title}
          </h2>

          {project.stat && (
            <div className="dn-sheet-stat">
              <span className="dn-sheet-stat-val">{project.stat.value}</span>
              <span className="dn-sheet-stat-label">{project.stat.label}</span>
            </div>
          )}

          {(project.problem || project.solution || project.result) && (
            <dl className="dn-psr">
              {project.problem && (
                <div>
                  <dt>Problem</dt>
                  <dd><RichText text={project.problem} /></dd>
                </div>
              )}
              {project.solution && (
                <div>
                  <dt>Solution</dt>
                  <dd><RichText text={project.solution} /></dd>
                </div>
              )}
              {project.result && (
                <div className="is-result">
                  <dt>Result</dt>
                  <dd><RichText text={project.result} /></dd>
                </div>
              )}
            </dl>
          )}

          {project.bars && project.bars.length > 0 && (
            <div className="dn-sheet-bars">
              <p className="dn-label">MEASURED BEFORE / AFTER</p>
              <div className="dn-bars">
                {project.bars.map((b) => {
                  const max = Math.max(b.before, b.after) || 1;
                  const beforePct = Math.max(4, Math.round((b.before / max) * 100));
                  const afterPct = Math.max(2, Math.round((b.after / max) * 100));
                  return (
                    <div key={b.label} className="dn-bar-item">
                      <div className="dn-bar-top">
                        <span>{b.label}</span>
                        <span className="mono">
                          {b.before}{b.unit} → <strong>{b.after}{b.unit}</strong>
                        </span>
                      </div>
                      <div className="dn-bar-tracks">
                        <span className="dn-bar-before" style={{ width: `${beforePct}%` }} />
                        <span className="dn-bar-after" style={{ width: `${afterPct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {project.images && project.images.length > 0 && (
            <div className="dn-sheet-images">
              {project.images.map((img) => (
                <figure key={img.src}>
                  <img
                    src={img.src}
                    srcSet={img.src2x ? `${img.src} 1x, ${img.src2x} 2x` : undefined}
                    width={img.width}
                    height={img.height}
                    alt={img.alt}
                    loading="lazy"
                  />
                  {img.caption && <figcaption>{img.caption}</figcaption>}
                </figure>
              ))}
            </div>
          )}

          {project.sections && project.sections.length > 0 && (
            <div className="dn-sheet-sections">
              {project.sections.map((sec) => (
                <section key={sec.heading}>
                  <h3>{sec.heading}</h3>
                  <ul className="dn-bullets">
                    {sec.paras.map((para, i) =>
                      Array.isArray(para) ? (
                        <li key={i} className="dn-sub-wrap">
                          <ul className="dn-sub-bullets">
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

          <div className="dn-sheet-meta">
            <p className="mono dn-sheet-tags">{project.tags.join(" / ")}</p>
            <div className="dn-sheet-links">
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
