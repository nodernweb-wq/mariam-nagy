"use client";
import { createContext, useContext } from "react";

const Ctx = createContext({});
export const useCustomIcons = () => useContext(Ctx);

export default function IconProvider({ map, children }) {
  return <Ctx.Provider value={map || {}}>{children}</Ctx.Provider>;
}