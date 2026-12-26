import { useState } from "react";
import type { Bullet, ExpItem } from "../data";
import { useData } from "../i18n";
import { DashList, emph, useOrder } from "./Projects";

// 경력 항목 중 관련 프로젝트가 따로 있는 항목(예: Vling)은 첫 불릿과 관련 프로젝트만 기본 노출하고 나머지는 접는다.
function EntryRow({ it, compactRelated }: { it: ExpItem; compactRelated: boolean }) {
  const { ui } = useData();
  const { byId, numOf } = useOrder();
  const [open, setOpen] = useState(false);

  // 첫 불릿 뒤에 바로 붙은 하위 불릿 배열(기여 범위 등)은 첫 불릿과 함께 유지한다.
  let splitIdx = 1;
  while (splitIdx < it.bullets.length && Array.isArray(it.bullets[splitIdx])) splitIdx++;

  const canFold = compactRelated && Boolean(it.related?.length) && it.bullets.length > splitIdx;
  const leadBullets: Bullet[] = canFold ? it.bullets.slice(0, splitIdx) : it.bullets;
  const extraBullets: Bullet[] = canFold ? it.bullets.slice(splitIdx) : [];
  const foldId = `exp-${it.title.replace(/\s+/g, "-")}-${it.period.slice(0, 7)}`;

  return (
    <li className="entry">
      <div className="entry-grid">
        <span className="date mono">{it.period}</span>
        <div>
          <h3>{it.title}</h3>
          <p className="org">{it.org}</p>
          {leadBullets.length === 1 && typeof leadBullets[0] === "string" && (
            <p className="summary">{emph(leadBullets[0])}</p>
          )}
          {leadBullets.length > 1 && <DashList items={leadBullets} />}
          {canFold && (
            <>
              <button
                type="button"
                className={`inline-toggle${open ? " is-open" : ""}`}
                aria-expanded={open}
                aria-controls={foldId}
                onClick={() => setOpen((v) => !v)}
              >
                <span>{open ? "업무 상세 접기" : "업무 상세 보기"}</span>
                <span className="plus-icon" aria-hidden="true" />
              </button>
              <div id={foldId} className={`collapse${open ? " is-open" : ""}`} aria-hidden={!open}>
                <div className="collapse-inner">
                  <div className="entry-extra">
                    <DashList items={extraBullets} />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
        {((it.tags && it.tags.length > 0) || (it.related && it.related.length > 0)) && (
          <div className="entry-side">
            {it.tags && it.tags.length > 0 && <p className="stack mono">{it.tags.join(" / ")}</p>}
            {it.related && it.related.length > 0 && (
              <div className="related">
                <p className="rel-label">{ui.relatedProjects}</p>
                <ul>
                  {[...it.related].sort((a, b) => numOf(a) - numOf(b)).map((rid) => (
                    <li key={rid}>
                      <a href={`#p-${rid}`}>
                        <span className="mono">{String(numOf(rid)).padStart(2, "0")}</span>
                        <span>{byId.get(rid)?.lead?.title ?? byId.get(rid)?.title ?? rid}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

export default function Entries({
  id,
  title,
  items,
  compactRelated = false,
}: {
  id: string;
  title: string;
  items: ExpItem[];
  compactRelated?: boolean;
}) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{title}</h2>
      <ul className="rows">
        {items.map((it) => (
          <EntryRow key={it.title + it.period} it={it} compactRelated={compactRelated} />
        ))}
      </ul>
    </section>
  );
}
