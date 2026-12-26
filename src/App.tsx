import { useState } from "react";
import TopBar from "./components/TopBar";
import Hero from "./components/Hero";
import Entries from "./components/Entries";
import Projects, { DashList, MoreProjects, emph } from "./components/Projects";
import Skills from "./components/Skills";
import { Magnetic } from "./en/Magnetic";
import { useData } from "./i18n";
import type { ExpItem } from "./data";

function BackgroundList({ id, heading, items }: { id: string; heading: string; items: ExpItem[] }) {
  return (
    <div className="bg-block" id={id}>
      <h3 className="bg-heading">{heading}</h3>
      <ul className="bg-list">
        {items.map((it) => (
          <li key={it.title + it.period}>
            <div className="bg-row-top">
              <strong>{it.title}</strong>
              <span className="bg-period mono">{it.period}</span>
            </div>
            <p className="bg-org">{it.org}</p>
            {it.bullets.length === 1 && typeof it.bullets[0] === "string" && (
              <p className="bg-summary">{emph(it.bullets[0])}</p>
            )}
            {it.bullets.length > 1 && <DashList items={it.bullets} className="dash bg-dash" />}
            {it.tags && it.tags.length > 0 && <p className="stack mono bg-tags">{it.tags.join(" / ")}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  const { experience, resume, site, ui } = useData();
  const [copied, setCopied] = useState(false);

  const tab = (id: string) => experience.tabs.find((t) => t.id === id);
  const work = tab("work");
  const activity = tab("activity");
  const edu = tab("edu");
  const cert = tab("cert");
  const award = tab("award");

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
    <div className="ko-page">
      <TopBar />
      <div className="wrap page">
        <Hero />
        <main>
          <Projects />
          {work && <Entries id="work" title={work.label} items={work.items} compactRelated />}
          <MoreProjects />

          <section className="section" id="background" aria-labelledby="bg-h">
            <div className="section-head">
              <h2 id="bg-h">학력과 활동</h2>
            </div>
            <div className="bg-grid">
              <div className="bg-col">
                {edu && <BackgroundList id="edu" heading={edu.label} items={edu.items} />}
                {cert && <BackgroundList id="cert" heading={cert.label} items={cert.items} />}
                {award && <BackgroundList id="award" heading={award.label} items={award.items} />}
              </div>
              <div className="bg-col">
                {activity && <BackgroundList id="activity" heading={activity.label} items={activity.items} />}
              </div>
            </div>
          </section>

          <Skills />
        </main>
      </div>

      <footer className="ko-footer">
        <div className="wrap ko-footer-in">
          <div className="ko-footer-top">
            <div>
              <p className="ko-footer-kicker mono">CONTACT</p>
              <h2 className="ko-footer-title">채용 제안이나 프로젝트에 대해 궁금한 점이 있으면 편하게 연락해 주세요.</h2>
            </div>
            <div className="ko-footer-actions">
              <Magnetic strength={0.12}>
                <button type="button" className="ko-footer-email" onClick={() => void copyEmail()}>
                  <span>{copied ? "이메일 주소를 복사했습니다" : site.email}</span>
                  <span className="ko-footer-copy" aria-hidden="true">{copied ? "✓" : "복사"}</span>
                </button>
              </Magnetic>
              <div className="ko-footer-links">
                <a href={site.resumePdf} target="_blank" rel="noopener noreferrer">
                  <span>{resume.pdfLabel}</span>
                  <span className="ext-arrow" aria-hidden="true"> ↗</span>
                </a>
                <a href={site.github} target="_blank" rel="noopener noreferrer">
                  <span>GitHub</span>
                  <span className="ext-arrow" aria-hidden="true"> ↗</span>
                </a>
                <a href={`mailto:${site.email}`}>
                  <span>메일 앱 열기</span>
                  <span className="ext-arrow" aria-hidden="true"> ↗</span>
                </a>
              </div>
            </div>
          </div>
          <div className="ko-footer-bottom">
            <span className="tnum">{site.nameKo} ({site.nameEn}) / {site.footer}</span>
            <span className="ko-footer-nav">
              <a href={ui.langLinkHref} hrefLang="en">{ui.langLinkLabel}</a>
              <a href="/lab/" hrefLang="en">Lab</a>
              <a href="/llms.txt">llms.txt</a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
