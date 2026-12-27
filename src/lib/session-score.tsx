import { createContext, useContext, useState, type ReactNode } from "react";

export type SessionResult = { score: number; correct: number; total: number };

const Ctx = createContext<{
  lastResult: SessionResult | null;
  setLastResult: (r: SessionResult) => void;
} | null>(null);

/** Yalnızca açık olan sayfa süresince tutulur; kalıcı kayıt üyelik bağlandığında yapılacak. */
export function SessionScoreProvider({ children }: { children: ReactNode }) {
  const [lastResult, setLastResult] = useState<SessionResult | null>(null);
  return <Ctx.Provider value={{ lastResult, setLastResult }}>{children}</Ctx.Provider>;
}

export function useSessionScore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("SessionScoreProvider eksik");
  return v;
}
