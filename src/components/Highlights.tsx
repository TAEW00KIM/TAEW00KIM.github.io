import { useData } from "../i18n";

// 첫 화면 핵심 수치 3칸. 칸마다 그 수치가 나온 프로젝트나 묶음으로 링크한다.
export function Numbers() {
  const { highlights } = useData();
  if (highlights.length === 0) return null;
  return (
    <ul className="numbers" aria-label="핵심 수치">
      {highlights.map((h) => (
        <li key={h.value}>
          <div className="num-top">
            <span className="num-value tnum">{h.value}</span>
            <a className="num-title" href={h.href}>
              <span>{h.linkText}</span>
              <span aria-hidden="true"> ↓</span>
            </a>
          </div>
          <span className="num-label">{h.label}</span>
        </li>
      ))}
    </ul>
  );
}
