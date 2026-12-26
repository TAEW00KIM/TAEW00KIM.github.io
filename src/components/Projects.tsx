import { Fragment, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Bullet, Project } from "../data";
import { BrowserFrame, PhoneFrame } from "../en/DeviceFrame";
import { useData } from "../i18n";

export const FEATURED_IDS = ["vling-search", "vling-perf", "cheer-spam", "history-mcp", "bridge"] as const;

// [글](주소)는 새 창 링크로 바꾼다(PR 번호 등).
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const linkify = (t: string) => {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of t.matchAll(LINK)) {
    if (m.index! > last) out.push(t.slice(last, m.index));
    out.push(<a key={m.index} href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a>);
    last = m.index! + m[0].length;
  }
  if (last < t.length) out.push(t.slice(last));
  return out;
};

// **강조** 표시는 <strong>으로 바꾼다.
export const emph = (t: string) =>
  t.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{linkify(part)}</strong> : <Fragment key={i}>{linkify(part)}</Fragment>));

// 대시 불릿 목록. 문자열 배열 항목은 바로 앞 항목 아래 하위 불릿으로 보인다.
export function DashList({ items, className = "dash" }: { items: Bullet[]; className?: string }) {
  const rows: { text: string; sub: string[] }[] = [];
  for (const it of items) {
    if (Array.isArray(it)) rows[rows.length - 1]?.sub.push(...it);
    else rows.push({ text: it, sub: [] });
  }
  return (
    <ul className={className}>
      {rows.map((r, i) => (
        <li key={i}>
          {emph(r.text)}
          {r.sub.length > 0 && (
            <ul className="dash sub">
              {r.sub.map((t, j) => (
                <li key={j}>{emph(t)}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

const num = (n: number) => String(n).padStart(2, "0");

// 화면 표시 순서(대표작 먼저, 나머지는 원래 묶음 순서대로)에 맞춰 01부터 번호를 매긴다.
export function useOrder() {
  const { projects, projectGroups: groups } = useData();
  const byId = new Map(projects.map((p) => [p.id, p]));
  const allGroupOrder = groups.flatMap((g) => g.ids.filter((id) => byId.has(id)));
  const featured = FEATURED_IDS.filter((id) => byId.has(id));
  const featuredSet = new Set<string>(featured);
  const rest = allGroupOrder.filter((id) => !featuredSet.has(id));
  const order = [...featured, ...rest];
  return { byId, order, featured, rest, groups, numOf: (id: string) => order.indexOf(id) + 1 };
}

// 전후 막대: 바꾸기 전을 100으로 두고 바꾼 뒤를 비율로 그린다.
// SSR에서는 전체 폭으로 보이고, 클라이언트에서 화면 아래에 있으면 진입 시 한 번만 부드럽게 채운다.
function Bars({ bars }: { bars: NonNullable<Project["bars"]> }) {
  const fmt = (v: number, unit: string) => `${v.toLocaleString("en-US")}${unit}`;
  const ref = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState<"idle" | "armed" | "inview">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      setStage("inview");
      return;
    }
    setStage("armed");
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStage("inview");
          obs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`stage-panel stage-bars is-${stage}`}>
      <p className="stage-kicker">샌드박스 측정 전후 비교</p>
      <div className="bars">
        {bars.map((b, i) => (
          <div className="bar" key={b.label}>
            <p className="bar-label">{b.label}</p>
            <div className="bar-row">
              <span className="bar-track"><span className="bar-fill is-before" style={{ width: "100%" }} /></span>
              <span className="bar-val mono">{fmt(b.before, b.unit)}</span>
            </div>
            <div className="bar-row">
              <span className="bar-track">
                <span
                  className="bar-fill is-after"
                  style={{
                    width: `${Math.max((b.after / b.before) * 100, 1.5)}%`,
                    transitionDelay: `${i * 70}ms`,
                  }}
                />
              </span>
              <span className="bar-val mono is-after">{fmt(b.after, b.unit)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BrowserShowcase({ p }: { p: Project }) {
  const { ui } = useData();
  const images = p.images ?? [];
  const [idx, setIdx] = useState(0);
  if (images.length === 0) return null;
  const tabLabel = (src: string, i: number) =>
    src.includes("video-search") ? "영상 검색" : src.includes("channel-search") ? "채널 검색" : `화면 ${i + 1}`;

  return (
    <div className="stage-panel stage-browser">
      {images.length > 1 && (
        <div className="stage-tabs" role="group" aria-label="화면 전환">
          {images.map((im, i) => (
            <button
              key={im.src}
              type="button"
              aria-pressed={i === idx}
              className={`stage-tab${i === idx ? " is-active" : ""}`}
              onClick={() => setIdx(i)}
            >
              {tabLabel(im.src, i)}
            </button>
          ))}
        </div>
      )}
      {images.map((im, i) => {
        const shotUrl = im.frame ?? (im.src.includes("channel-search") ? "vling.net/search" : "vling.net/algorithm-score");
        return (
          <div key={im.src} className="stage-shot-item" hidden={i !== idx}>
            <a
              className="stage-shot-link"
              href={im.src2x ?? im.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${im.alt} (${ui.openImage})`}
            >
              <BrowserFrame
                url={shotUrl}
                src={im.src}
                srcSet={im.src2x ? `${im.src} 1x, ${im.src2x} 2x` : undefined}
                alt={im.alt}
                width={im.width}
                height={im.height}
                eager={i === 0}
              />
            </a>
            <p className="stage-caption">
              {im.caption}
              {im.live && (
                <>
                  {" "}
                  <a className="figlive" href={im.live} target="_blank" rel="noopener noreferrer">
                    {ui.liveLink}
                    <span className="ext-arrow" aria-hidden="true"> ↗</span>
                  </a>
                </>
              )}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function PhonesShowcase({ p }: { p: Project }) {
  const images = p.images ?? [];
  if (images.length === 0) return null;
  const [first, second] = images;
  return (
    <div className="stage-panel stage-phones-panel">
      <div className="ko-phones-wrap">
        <div className="ko-phone-primary">
          <PhoneFrame src={first.src} alt={first.alt} width={first.width} height={first.height} size="md" />
        </div>
        {second && (
          <div className="ko-phone-secondary">
            <PhoneFrame src={second.src} alt={second.alt} width={second.width} height={second.height} size="sm" />
          </div>
        )}
      </div>
      <p className="stage-caption">
        응원 화면과 타임라인 화면. 로컬 환경에서 가짜 데이터로 찍은 화면입니다. 실제 서비스 화면이 아닙니다.
      </p>
    </div>
  );
}

function MetricShowcase({ p }: { p: Project }) {
  return (
    <div className="stage-panel stage-metric">
      <p className="stage-kicker">벤치마크 실측 (2026.11 기준)</p>
      {p.stat && (
        <div className="stage-big-stat">
          <span className="stage-big-val tnum">{p.stat.value}</span>
          <span className="stage-big-label">{p.stat.label}</span>
        </div>
      )}
      <dl className="stage-metric-rows">
        <div>
          <dt>전문 검색 색인</dt>
          <dd className="tnum">약 54만 건 (임베딩 약 9만 건)</dd>
        </div>
        <div>
          <dt>결정 기록</dt>
          <dd className="tnum">약 1,400건 (11/11 기준)</dd>
        </div>
        <div>
          <dt>표현을 바꾼 질문 정답</dt>
          <dd className="tnum">30개 중 8 → 13개</dd>
        </div>
      </dl>
    </div>
  );
}

function FactsShowcase({ facts }: { facts: NonNullable<Project["facts"]> }) {
  return (
    <div className="stage-panel stage-metric">
      <p className="stage-kicker">{facts.kicker}</p>
      <dl className="stage-metric-rows">
        {facts.rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd className="tnum">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function FeaturedVisual({ p }: { p: Project }) {
  if (p.facts) return <FactsShowcase facts={p.facts} />;
  if (p.visual) return <BrowserShowcase p={p} />;
  if (p.bars && p.bars.length > 0) return <Bars bars={p.bars} />;
  if (p.id === "cheer-spam") return <PhonesShowcase p={p} />;
  return <MetricShowcase p={p} />;
}

function DetailBody({ p, includeSolution, includeAllLines }: { p: Project; includeSolution: boolean; includeAllLines?: boolean }) {
  const { ui } = useData();
  const fullLines = includeAllLines
    ? [
        [ui.labelProblem, p.problem],
        [ui.labelSolution, p.solution],
        [ui.labelResult, p.result],
      ].filter((l): l is [string, string] => !!l[1])
    : [];

  return (
    <div className="detail-in">
      {includeAllLines && fullLines.length > 0 && (
        <dl className="psr psr-detail">
          {fullLines.map(([label, text]) => (
            <div key={label} className={label === ui.labelResult ? "is-result" : undefined}>
              <dt>{label}</dt>
              <dd>{emph(text)}</dd>
            </div>
          ))}
        </dl>
      )}
      {!includeAllLines && includeSolution && p.solution && (
        <div className="detail-solution">
          <h4>{ui.labelSolution}</h4>
          <p>{emph(p.solution)}</p>
        </div>
      )}
      <div className="detail-text">
        {p.sections.map((s) => (
          <section key={s.heading}>
            <h4>{s.heading}</h4>
            <DashList items={s.paras} />
          </section>
        ))}
      </div>
      <div className="detail-side">
        <p className="stack mono">{p.tags.join(" / ")}</p>
        {p.links && (
          <p className="plinks">
            {p.links.map((l, i) => (
              <span key={l.href}>
                {i > 0 && " / "}
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label}
                  <span className="ext-arrow" aria-hidden="true"> ↗</span>
                </a>
              </span>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}

function FeaturedCard({ p, n, open, onToggle }: { p: Project; n: number; open: boolean; onToggle: () => void }) {
  const { ui } = useData();
  const panel = `proj-${p.id}`;
  const ref = useRef<HTMLLIElement>(null);
  const before = useRef<number | null>(null);

  const toggle = () => {
    before.current = ref.current ? ref.current.getBoundingClientRect().top : null;
    onToggle();
  };

  useLayoutEffect(() => {
    const el = ref.current;
    const was = before.current;
    before.current = null;
    if (!el || was === null) return;
    const detail = open ? document.getElementById(panel)?.getBoundingClientRect().top ?? null : null;
    if (detail !== null && detail > window.innerHeight - 140) {
      const bar = document.querySelector(".topbar")?.getBoundingClientRect().bottom ?? 0;
      const top = el.getBoundingClientRect().top;
      let by = detail - window.innerHeight / 2;
      if (top > bar) by = Math.min(by, top - bar - 16);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: Math.max(0, window.scrollY + by), behavior: reduce ? "auto" : "smooth" });
    }
  }, [open, panel]);

  const frontLines = [
    [ui.labelProblem, p.problem],
    [ui.labelResult, p.result],
  ].filter((l): l is [string, string] => !!l[1]);

  return (
    <li ref={ref} className={`feat-card${open ? " is-open" : ""}`} id={`p-${p.id}`}>
      <div className="feat-grid">
        <div className="feat-copy">
          <div className="pmeta mono">
            <span className="pnum">{num(n)}</span>
            <span>{p.org}</span>
            <span className="pperiod">{p.period}</span>
          </div>
          <h3 className="ptitle">{p.title}</h3>
          {p.stat && p.id !== "history-mcp" && (
            <p className="pstat-inline">
              <span className="pstat-val tnum">{p.stat.value}</span>
              <span className="pstat-desc">{p.stat.label}</span>
            </p>
          )}
          <dl className="psr">
            {frontLines.map(([label, text]) => (
              <div key={label} className={label === ui.labelResult ? "is-result" : undefined}>
                <dt>{label}</dt>
                <dd>{emph(text)}</dd>
              </div>
            ))}
          </dl>
          <div className="feat-actions">
            <button type="button" className="more" aria-expanded={open} aria-controls={panel} onClick={toggle}>
              <span>{open ? ui.less : ui.more}</span>
              <span className="plus-icon" aria-hidden="true" />
            </button>
            {p.links && p.links.length > 0 && (
              <span className="feat-ext-links">
                {p.links.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 && " / "}
                    <a href={l.href} target="_blank" rel="noopener noreferrer">
                      {l.label}
                      <span className="ext-arrow" aria-hidden="true"> ↗</span>
                    </a>
                  </span>
                ))}
              </span>
            )}
          </div>
        </div>
        <div className="feat-visual">
          <FeaturedVisual p={p} />
        </div>
      </div>

      <div id={panel} className={`collapse${open ? " is-open" : ""}`} aria-hidden={!open}>
        <div className="collapse-inner">
          <div className="detail">
            <DetailBody p={p} includeSolution />
          </div>
        </div>
      </div>
    </li>
  );
}

function HufscheerContext() {
  const { projectGroups } = useData();
  const [open, setOpen] = useState(false);
  const group = projectGroups.find((g) => g.id === "hufscheer");
  if (!group || !group.about) return null;

  // 앞 3줄(서비스 소개, 합류 시점, GA 조회와 사용자 수)만 기본 노출하고, WebSocket과 권한 사례는 펼침에 둔다.
  const lead = group.about.slice(0, 3);
  const extra = group.about.slice(3);

  return (
    <div className="service-context" id="g-hufscheer">
      <div className="service-context-head">
        <div>
          <span className="service-kicker">운영 서비스 배경</span>
          <h3 className="service-title">{group.name}</h3>
          {group.note && <p className="service-note">{group.note}</p>}
        </div>
        {group.links && (
          <p className="glinks">
            {group.links.map((l, i) => (
              <span key={l.href}>
                {i > 0 && " / "}
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label}
                  <span className="ext-arrow" aria-hidden="true"> ↗</span>
                </a>
              </span>
            ))}
          </p>
        )}
      </div>
      <DashList items={lead} className="dash service-lead" />
      {extra.length > 0 && (
        <>
          <button
            type="button"
            className={`inline-toggle${open ? " is-open" : ""}`}
            aria-expanded={open}
            aria-controls="hufscheer-extra"
            onClick={() => setOpen((v) => !v)}
          >
            <span>{open ? "WebSocket과 권한 사례 접기" : "WebSocket 126초 끊김과 권한 분리 사례 보기"}</span>
            <span className="plus-icon" aria-hidden="true" />
          </button>
          <div id="hufscheer-extra" className={`collapse${open ? " is-open" : ""}`} aria-hidden={!open}>
            <div className="collapse-inner">
              <div className="service-extra">
                <DashList items={extra} />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function AiContext() {
  const { projectGroups } = useData();
  const group = projectGroups.find((g) => g.id === "ai-personal");
  if (!group || !group.about) return null;

  return (
    <div className="service-context" id="g-ai-personal">
      <div className="service-context-head">
        <div>
          <span className="service-kicker">AI 워크플로우와 개인 시스템</span>
          <h3 className="service-title">{group.name}</h3>
          {group.note && <p className="service-note">{group.note}</p>}
        </div>
      </div>
      <DashList items={group.about} className="dash service-lead" />
    </div>
  );
}

function ArchiveRow({ p, n, open, onToggle }: { p: Project; n: number; open: boolean; onToggle: () => void }) {
  const panel = `proj-${p.id}`;
  const statText = p.stat?.value ?? p.key ?? p.metric ?? "";
  return (
    <li className={`arch-item${open ? " is-open" : ""}`} id={`p-${p.id}`}>
      <h4 className="arch-heading">
        <button type="button" className="arch-row" aria-expanded={open} aria-controls={panel} onClick={onToggle}>
          <span className="arch-num mono">{num(n)}</span>
          <span className="arch-main">
            <span className="arch-title">{p.title}</span>
            <span className="arch-meta">{p.org} ({p.period})</span>
          </span>
          <span className="arch-stat tnum">{statText}</span>
          <span className="arch-sign" aria-hidden="true">
            <span className="plus-icon" />
          </span>
        </button>
      </h4>
      <div id={panel} className={`collapse${open ? " is-open" : ""}`} aria-hidden={!open}>
        <div className="collapse-inner">
          <div className="detail arch-detail">
            {p.stat && (
              <p className="pstat-inline">
                <span className="pstat-val tnum">{p.stat.value}</span>
                <span className="pstat-desc">{p.stat.label}</span>
              </p>
            )}
            <DetailBody p={p} includeSolution={false} includeAllLines />
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Projects() {
  const { ui } = useData();
  const { byId, featured, rest, numOf } = useOrder();
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggle = (id: string) =>
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const restRef = useRef(rest);
  restRef.current = rest;

  // 처음 진입 시와 해시 변경(#p-xxx) 시에만 접힌 색인 항목을 자동으로 펼친다(닫은 항목이 다시 열리지 않게).
  useEffect(() => {
    const syncHash = () => {
      const h = location.hash;
      if (!h.startsWith("#p-")) return;
      const id = h.slice(3);
      if (restRef.current.includes(id)) {
        setOpenIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  return (
    <section className="section" id="projects" aria-labelledby="proj-h">
      <div className="section-head">
        <h2 id="proj-h">{ui.projectsTitle}</h2>
        <span className="section-meta tnum">대표작 {featured.length}건 / 전체 {featured.length + rest.length}건</span>
      </div>

      <ol className="featured-list">
        {featured.map((id) => {
          const p = byId.get(id)!;
          return (
            <Fragment key={id}>
              {id === "cheer-spam" && (
                <li className="service-context-slot">
                  <HufscheerContext />
                </li>
              )}
              {id === "history-mcp" && (
                <li className="service-context-slot">
                  <AiContext />
                </li>
              )}
              <FeaturedCard p={p} n={numOf(id)} open={openIds.includes(id)} onToggle={() => toggle(id)} />
            </Fragment>
          );
        })}
      </ol>

      <div className="lab-strip">
        <div className="lab-strip-copy">
          <span className="lab-strip-title">프론트엔드 실험실 (영문)</span>
          <span className="lab-strip-desc">CLS 재현, GraphQL alias 배치, 1,500행 가상화 테이블을 브라우저에서 직접 확인할 수 있습니다.</span>
        </div>
        <a className="lab-strip-link" href="/lab/" hrefLang="en">
          <span>열어 보기</span>
          <span className="ext-arrow" aria-hidden="true"> ↗</span>
        </a>
      </div>

      <div className="archive-wrap">
        <div className="archive-head">
          <h3>나머지 프로젝트 색인</h3>
          <span className="archive-count tnum">{rest.length}건, 누르면 그 자리에서 펼쳐집니다</span>
        </div>
        <ol className="archive-list">
          {rest.map((id) => {
            const p = byId.get(id)!;
            return (
              <ArchiveRow
                key={id}
                p={p}
                n={numOf(id)}
                open={openIds.includes(id)}
                onToggle={() => toggle(id)}
              />
            );
          })}
        </ol>
      </div>
    </section>
  );
}
