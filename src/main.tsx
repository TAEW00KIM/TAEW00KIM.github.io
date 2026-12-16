import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import EnPortfolio from "./en/EnPortfolio";
import LabApp from "./lab/LabApp";
import { labMeta } from "./lab/labData";
import { data, DataProvider, isEnglish, isLab } from "./i18n";
import "./styles.css";

const labMode = isLab();
const enMode = !labMode && isEnglish();

document.documentElement.lang = labMode ? "en" : data.ui.lang;
document.title = labMode ? labMeta.title : data.ui.docTitle;
document
  .querySelector('meta[name="description"]')
  ?.setAttribute("content", labMode ? labMeta.description : data.ui.description);

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <DataProvider value={data}>
      {labMode ? <LabApp /> : enMode ? <EnPortfolio /> : <App />}
    </DataProvider>
  </StrictMode>
);
// The build prerenders the page into #root; hydrate it when present.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
