import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Answers = Record<number, string | string[]>;
type State = { step: number; screen: "intro" | "quiz" | "loading" | "result"; answers: Answers; name: string };
const initial: State = { step: 0, screen: "intro", answers: {}, name: "" };
const KEY = "cuerpo-ligero-quiz";

const Ctx = createContext<{ state: State; set: (p: Partial<State>) => void; reset: () => void } | null>(null);

export function QuizProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initial);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...initial, ...JSON.parse(raw) });
    } catch { /* ignore */ }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ }
  }, [state, loaded]);
  return (
    <Ctx.Provider value={{ state, set: (p) => setState((s) => ({ ...s, ...p })), reset: () => setState(initial) }}>
      {children}
    </Ctx.Provider>
  );
}

export function useQuiz() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useQuiz outside provider");
  return c;
}
