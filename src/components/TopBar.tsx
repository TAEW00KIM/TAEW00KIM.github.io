import { useEffect, useRef, useState } from "react";
import { useData } from "../i18n";
import ThemeToggle from "./ThemeToggle";

export default function TopBar() {
  const { experience, resume, site, ui } = useData();
  const label = (id: string) => experience.tabs.find((t) => t.id === id)?.label;
  const links: [string, string][] = [
    ["projects", "사례"],
    ["work", label("work") ?? "경력"],
    ["more", "그 밖의 작업"],
    ["background", "학력과 활동"],
    ["skills", resume.title],
  ];
  const [active, setActive] = useState<string | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const els = links.map(([id]) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    let raf = 0;
    let pinned: { id: string; y: number | null } | null = null;
    let settle = 0;
    const updateProgress = () => {
      const bar = progressRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };
    const update = () => {
      raf = 0;
      updateProgress();
      if (pinned && (pinned.y === null || Math.abs(window.scrollY - pinned.y) < 40)) {
        setActive(pinned.id);
        return;
      }
      pinned = null;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let cur: string | null = null;
      for (const e of els) if (e.getBoundingClientRect().top <= 120) cur = e.id;
      if (atEnd && els.length) cur = els[els.length - 1].id;
      setActive(cur);
    };
    const onScroll = () => {
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        if (pinned && pinned.y === null) pinned.y = window.scrollY;
      }, 150);
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onHash = () => {
      const id = location.hash.slice(1);
      if (!els.some((e) => e.id === id)) return;
      pinned = { id, y: null };
      setActive(id);
    };
    update();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateProgress) : null;
    ro?.observe(document.documentElement);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      ro?.disconnect();
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(settle);
    };
  }, []);
  return (
    <div className="topbar">
      <div className="wrap topbar-in">
        <a
          className="brand"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            if (location.hash) history.replaceState(null, "", location.pathname + location.search);
          }}
        >
          <span className="brand-dot" aria-hidden="true" />
          <span>{ui.lang === "en" ? site.nameEn : site.nameKo}</span>
        </a>
        <nav className="topnav" aria-label={site.nameEn}>
          {links.map(([id, text]) => (
            <a
              key={id}
              className={active === id ? "navlink is-active" : "navlink"}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
            >
              {text}
            </a>
          ))}
          <span className="nav-sep" aria-hidden="true" />
          <a href="/lab/" hrefLang="en">Lab</a>
          <a href={ui.langLinkHref} hrefLang={ui.lang === "en" ? "ko" : "en"}>{ui.langLinkLabel}</a>
          <ThemeToggle />
        </nav>
      </div>
      <nav className="topnav-m wrap" aria-label={ui.lang === "en" ? "Sections" : "섹션"}>
        {links.map(([id, text]) => (
          <a
            key={id}
            className={active === id ? "is-active" : undefined}
            href={`#${id}`}
            aria-current={active === id ? "true" : undefined}
          >
            {text}
          </a>
        ))}
      </nav>
      <div ref={progressRef} className="topbar-progress" aria-hidden="true" />
    </div>
  );
}
