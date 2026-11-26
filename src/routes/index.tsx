import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { QuizProvider, useQuiz } from "@/components/quiz/QuizContext";
import { steps, TOTAL_QUESTIONS, loadingChecklist, methodIncludes, type QuizStep } from "@/lib/quizData";
import { trackOnce } from "@/lib/track";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Quiz Cuerpo Ligero — Descubre cómo sentirte más liviana" },
      { name: "description", content: "Responde 16 preguntas rápidas y recibe tu resumen personalizado. Gratis y sin registro." },
      { property: "og:title", content: "Quiz Cuerpo Ligero" },
      { property: "og:description", content: "Descubre cómo sentirte más liviana sin dietas extremas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <QuizProvider>
      <Quiz />
    </QuizProvider>
  ),
});

function Shell({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col px-5 pb-28 pt-6">{children}</main>;
}

function Quiz() {
  const { state } = useQuiz();
  if (state.screen === "intro") return <Intro />;
  if (state.screen === "loading") return <Loading />;
  if (state.screen === "result") return <Result />;
  return <Questions />;
}

function Intro() {
  const { set } = useQuiz();
  return (
    <Shell>
      <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center animate-step-in">
        <PlateSvg className="h-28 w-28" />
        <h1 className="text-3xl font-bold leading-tight text-primary">Descubre cómo sentirte más liviana sin dietas extremas</h1>
        <p className="text-lg text-muted-foreground">Responde 16 preguntas rápidas (menos de 2 minutos)</p>
        <button
          className="btn-primary text-lg"
          onClick={() => {
            trackOnce("QuizStart");
            set({ screen: "quiz", step: 0 });
          }}
        >
          Empezar el quiz →
        </button>
        <p className="text-sm text-muted-foreground">100% gratis · Sin registro</p>
      </div>
    </Shell>
  );
}

function Questions() {
  const { state, set } = useQuiz();
  const step = steps[state.step] as QuizStep;
  const answered = steps.slice(0, state.step).filter((s) => s.kind !== "fact").length;
  const current = step.kind === "fact" ? answered : answered + 1;
  const next = () => (state.step + 1 >= steps.length ? set({ screen: "loading" }) : set({ step: state.step + 1 }));
  const back = () => (state.step === 0 ? set({ screen: "intro" }) : set({ step: state.step - 1 }));
  const setAnswer = (id: number, v: string | string[]) => set({ answers: { ...state.answers, [id]: v } });

  return (
    <Shell>
      <div className="mb-6 space-y-2">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <button onClick={back} className="rounded px-1 py-1 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">← Atrás</button>
          <span>Pregunta {Math.max(current, 1)} de {TOTAL_QUESTIONS}</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-track">
          <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${(answered / TOTAL_QUESTIONS) * 100}%` }} />
        </div>
      </div>
      <div key={state.step} className="animate-step-in">
        {step.kind === "single" && (
          <Single step={step} value={state.answers[step.id] as string | undefined} onPick={(v) => { setAnswer(step.id, v); setTimeout(next, 300); }} />
        )}
        {step.kind === "multi" && (
          <Multi step={step} value={(state.answers[step.id] as string[] | undefined) ?? []} onChange={(v) => setAnswer(step.id, v)} onNext={next} />
        )}
        {step.kind === "name" && <NameStep onDone={(name) => { set({ name, screen: "loading" }); }} initial={state.name} />}
        {step.kind === "fact" && <Fact step={step} onNext={next} />}
      </div>
    </Shell>
  );
}

function Tip({ text }: { text: string }) {
  return (
    <div className="mt-6 flex gap-3 rounded-[14px] bg-muted p-4 text-base text-muted-foreground">
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-coral" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2Z" /></svg>
      <p><strong className="text-foreground">Dato curioso: </strong>{text}</p>
    </div>
  );
}

function Single({ step, value, onPick }: { step: Extract<QuizStep, { kind: "single" }>; value: string | undefined; onPick: (v: string) => void }) {
  return (
    <section>
      <h2 className="mb-6 text-2xl font-semibold leading-snug">{step.title}</h2>
      <div className="space-y-3">
        {step.options.map((o) => (
          <button key={o} className="quiz-option" data-selected={value === o} onClick={() => onPick(o)}>{o}</button>
        ))}
      </div>
      {step.tip && <Tip text={step.tip} />}
    </section>
  );
}

function Multi({ step, value, onChange, onNext }: { step: Extract<QuizStep, { kind: "multi" }>; value: string[]; onChange: (v: string[]) => void; onNext: () => void }) {
  return (
    <section>
      <h2 className="mb-2 text-2xl font-semibold leading-snug">{step.title}</h2>
      <p className="mb-6 text-sm text-muted-foreground">Puedes elegir varias opciones</p>
      <div className="space-y-3">
        {step.options.map((o) => {
          const on = value.includes(o);
          return (
            <button key={o} role="checkbox" aria-checked={on} className="quiz-option justify-start text-left" data-selected={on} onClick={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])}>
              <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 ${on ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{on && "✓"}</span>
              {o}
            </button>
          );
        })}
      </div>
      {step.tip && <Tip text={step.tip} />}
      <div className="fixed inset-x-0 bottom-0 bg-background/95 p-4 backdrop-blur">
        <div className="mx-auto max-w-[480px]"><button className="btn-primary" disabled={value.length === 0} onClick={onNext}>Continuar</button></div>
      </div>
    </section>
  );
}

function NameStep({ onDone, initial }: { onDone: (n: string) => void; initial: string }) {
  const [name, setName] = useState(initial);
  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-semibold">¿Cómo te llamas?</h2>
      <label className="sr-only" htmlFor="name">Tu nombre</label>
      <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Tu nombre (opcional)" maxLength={40}
        className="min-h-14 w-full rounded-[14px] border border-input bg-card px-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      <button className="btn-primary" onClick={() => onDone(name.trim())}>Ver mi resultado</button>
      <button className="w-full text-center text-base text-muted-foreground underline" onClick={() => onDone("")}>Prefiero no decirlo</button>
    </section>
  );
}

function Fact({ step, onNext }: { step: Extract<QuizStep, { kind: "fact" }>; onNext: () => void }) {
  return (
    <section className="flex flex-col items-center gap-6 rounded-3xl bg-mint p-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-coral">¿Sabías que…?</p>
      <h2 className="text-2xl font-bold text-primary">{step.title}</h2>
      {step.plate && <PlateSvg className="h-48 w-48" labels />}
      <p className="text-lg">{step.text}</p>
      <button className="btn-primary" onClick={onNext}>{step.button}</button>
    </section>
  );
}

function PlateSvg({ className, labels }: { className?: string; labels?: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Plato: mitad verduras, un cuarto proteína, un cuarto carbohidrato">
      <circle cx="100" cy="100" r="96" className="fill-card stroke-border" strokeWidth="4" />
      <path d="M100 100 L100 18 A82 82 0 0 0 100 182 Z" className="fill-primary" />
      <path d="M100 100 L100 18 A82 82 0 0 1 182 100 Z" className="fill-coral" />
      <path d="M100 100 L182 100 A82 82 0 0 1 100 182 Z" className="fill-sun" />
      {labels && (
        <g className="fill-primary-foreground" fontSize="12" fontWeight="600" textAnchor="middle">
          <text x="58" y="98">½ Verduras</text>
          <text x="140" y="68">¼ Proteína</text>
          <text x="140" y="140" className="fill-foreground">¼ Carbos</text>
        </g>
      )}
    </svg>
  );
}

function Loading() {
  const { set } = useQuiz();
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setPct((p) => Math.min(100, p + 2)), 100);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (pct < 100) return undefined;
    const t = setTimeout(() => set({ screen: "result" }), 400);
    return () => clearTimeout(t);
  }, [pct, set]);
  return (
    <Shell>
      <div className="flex flex-1 flex-col justify-center gap-6 animate-step-in">
        <h2 className="text-center text-2xl font-bold text-primary">Preparando tu resumen…</h2>
        <div className="h-3 w-full overflow-hidden rounded-full bg-track"><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} /></div>
        <p className="text-center text-lg font-semibold">{pct}%</p>
        <ul className="space-y-3">
          {loadingChecklist.map((item, i) => {
            const done = pct >= ((i + 1) / loadingChecklist.length) * 100 - 5;
            return (
              <li key={item} className={`flex items-center gap-3 text-base transition ${done ? "text-foreground" : "text-muted-foreground"}`}>
                <span className={`flex h-6 w-6 items-center justify-center rounded-full ${done ? "bg-primary text-primary-foreground" : "bg-track"}`}>{done ? "✓" : ""}</span>{item}
              </li>
            );
          })}
        </ul>
      </div>
    </Shell>
  );
}

function Result() {
  const { state } = useQuiz();
  useEffect(() => { trackOnce("Lead"); }, []);
  const a = state.answers;
  const keep = (a[13] as string[] | undefined) ?? [];
  const challenge = ((a[6] as string[] | undefined) ?? [])[0];
  const moment = a[7] as string | undefined;
  const challengeText = challenge
    ? moment && moment !== "Todo el día" ? `${challenge}, sobre todo ${moment.toLowerCase()}` : challenge
    : "—";
  const rows = [
    ["Tu objetivo", (a[1] as string) ?? "—"],
    ["Tu mayor desafío", challengeText],
    ["Lo que no quieres dejar", keep.length ? keep.join(", ") : "—"],
    ["Lo que más te ayudaría", (a[15] as string) ?? "—"],
  ];
  return (
    <Shell>
      <div className="space-y-6 animate-step-in">
        <h1 className="text-3xl font-bold text-primary">{state.name ? `${state.name}, este es tu resumen` : "Este es tu resumen"}</h1>
        <div className="rounded-3xl bg-mint p-5">
          <h2 className="mb-3 text-lg font-semibold">Tu perfil</h2>
          <dl className="space-y-3">
            {rows.map(([k, v]) => (<div key={k}><dt className="text-sm text-muted-foreground">{k}</dt><dd className="text-base font-medium">{v}</dd></div>))}
          </dl>
        </div>
        <div className="rounded-3xl border-2 border-coral p-5">
          <h2 className="mb-2 text-lg font-semibold text-coral">Buenas noticias</h2>
          <p>Con el Método Cuerpo Ligero no tienes que dejar {(keep[0] ?? "tus comidas favoritas").toLowerCase()}. Aprendes a armar tu plato en 1 minuto, controlar los antojos y comer rico sin dietas extremas.</p>
        </div>
        <ul className="space-y-2">
          {methodIncludes.map((m) => (<li key={m} className="flex gap-3"><span className="font-bold text-primary">✓</span>{m}</li>))}
        </ul>
        <Link to="/oferta" className="btn-coral animate-soft-pulse normal-case">Ver mi Método Cuerpo Ligero →</Link>
        <p className="text-center text-sm text-muted-foreground">Material educativo. No reemplaza la orientación de un profesional de la salud.</p>
      </div>
    </Shell>
  );
}
