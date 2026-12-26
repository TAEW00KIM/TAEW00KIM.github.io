import { renderToString } from "react-dom/server";
import App from "./App";
import { FEATURED_IDS } from "./components/Projects";
import EnPortfolio from "./en/EnPortfolio";
import LabApp from "./lab/LabApp";
import { labFaqs, labMeta } from "./lab/labData";
import { DataProvider } from "./i18n";
import * as ko from "./data";
import * as en from "./data.en";

export const datasets = { ko, en };
export const featuredIds: readonly string[] = FEATURED_IDS;
export const labData = { meta: labMeta, faqs: labFaqs };

export function render(lang: "ko" | "en"): string {
  const d = lang === "en" ? (en as typeof ko) : ko;
  return renderToString(
    <DataProvider value={d}>
      {lang === "en" ? <EnPortfolio /> : <App />}
    </DataProvider>,
  );
}

export function renderLab(): string {
  return renderToString(
    <DataProvider value={en as typeof ko}>
      <LabApp />
    </DataProvider>,
  );
}
