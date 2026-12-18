import TopBar from "./components/TopBar";
import Hero from "./components/Hero";
import Entries from "./components/Entries";
import Projects from "./components/Projects";
import { Numbers } from "./components/Highlights";
import Skills from "./components/Skills";
import { useData } from "./i18n";

export default function App() {
  const { experience, resume, site, ui } = useData();
  const tab = (id: string) => experience.tabs.find((t) => t.id === id);
  const work = tab("work");
  const activity = tab("activity");
  const edu = tab("edu");
  const cert = tab("cert");
  const award = tab("award");
  return (
    <>
      <TopBar />
      <div className="wrap page">
        <Hero />
        <Numbers />
        <main>
          {work && <Entries id="work" title={work.label} items={work.items} />}
          <Projects />
          {activity && <Entries id="activity" title={activity.label} items={activity.items} />}
          {edu && <Entries id="edu" title={edu.label} items={edu.items} />}
          {cert && <Entries id="cert" title={cert.label} items={cert.items} />}
          {award && <Entries id="award" title={award.label} items={award.items} />}
          <Skills />
        </main>
        <footer className="footer">
          <p>
            {site.footer} / <a href={site.resumePdf} download={ui.resumeFilename}>{resume.pdfLabel}</a>
          </p>
        </footer>
      </div>
    </>
  );
}
