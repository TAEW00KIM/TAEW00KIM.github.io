import { createContext, useContext } from "react";
import * as ko from "./data";
import * as en from "./data.en";

export type Data = typeof ko;

export const isLab = () => typeof location !== "undefined" && (location.pathname === "/lab" || location.pathname.startsWith("/lab/"));

export const isEnglish = () =>
  typeof location !== "undefined" && (location.pathname.startsWith("/en") || isLab());

export const data: Data = isEnglish() ? (en as Data) : ko;

const Ctx = createContext<Data>(data);

export const DataProvider = Ctx.Provider;
export const useData = () => useContext(Ctx);
