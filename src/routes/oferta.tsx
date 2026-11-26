import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { methodIncludes } from "@/lib/quizData";
import { CHECKOUT_URL, PRICE, trackOnce } from "@/lib/track";

export const Route = createFileRoute("/oferta")({
  head: () => ({
    meta: [
      { title: "Método Cuerpo Ligero — Oferta Black Friday" },
      { name: "description", content: "Siéntete más liviana sin dietas extremas. Accede al Método Cuerpo Ligero por solo US$ 7,99." },
      { property: "og:title", content: "Método Cuerpo Ligero — Black Friday" },
      { property: "og:description", content: "El Plato Ligero, plan de 7 días y Plan S.O.S. contra los antojos por US$ 7,99." },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Oferta,
});

function BuyButton({ children }: { children: React.ReactNode }) {
  return (
    <a
      href={CHECKOUT_URL}
      className="btn-coral"
      onClick={() => trackOnce("InitiateCheckout", { value: PRICE, currency: "USD" })}
    >
      {children}
    </a>
  );
}

function Offer({ button, price }: { button: string; price?: boolean }) {
  return (
    <section className="space-y-3 rounded-3xl bg-card p-5 text-center shadow-sm">
      <span className="inline-block rounded-full bg-foreground px-4 py-1 text-xs font-bold tracking-widest text-background">BLACK FRIDAY</span>
      {price && (
        <p>
          <span className="block text-sm text-muted-foreground">Acceso completo por solo</span>
          <span className="font-serif text-5xl font-bold text-primary">US$ 7,99</span>
          <span className="block text-sm text-muted-foreground">Pago único</span>
        </p>
      )}
      <BuyButton>{button}</BuyButton>
    </section>
  );
}

const forYou = [
  "Te sientes pesada o hinchada la mayor parte del día",
  "Ya probaste dietas que no pudiste sostener",
  "Tienes antojos fuertes, sobre todo en la tarde o la noche",
  "No quieres dejar el arroz, el pan o la tortilla",
  "Tienes poco tiempo para cocinar",
  "Quieres un plan simple para empezar hoy",
];

function Oferta() {
  useEffect(() => {
    trackOnce("ViewContent", { content_name: "Método Cuerpo Ligero", value: PRICE, currency: "USD" });
  }, []);
  return (
    <main className="min-h-screen bg-cream">
      <div className="mx-auto flex max-w-[420px] flex-col gap-6 px-5 py-8">
        <section className="space-y-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Método Cuerpo Ligero</p>
          <h1 className="font-serif text-3xl font-bold leading-tight">Siéntete más liviana en 7 días sin dietas extremas</h1>
          <p className="text-lg text-muted-foreground">Aprende a armar tu plato, controlar los antojos y seguir comiendo lo que te gusta.</p>
        </section>
        <Offer button="Quiero empezar ahora" />

        <section className="space-y-4 rounded-3xl bg-mint p-5">
          <h2 className="font-serif text-2xl font-bold">Mira todo lo que vas a recibir</h2>
          <p className="text-muted-foreground">Material digital para leer en el celular, listo para usar desde hoy.</p>
          <ul className="space-y-2">
            {methodIncludes.map((m) => (<li key={m} className="flex gap-3"><span className="font-bold text-primary">✓</span>{m}</li>))}
          </ul>
        </section>
        <Offer button="Quiero aprovechar esta oferta" price />

        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-bold">El Método Cuerpo Ligero es para ti si…</h2>
          <ul className="space-y-2">
            {forYou.map((b) => (<li key={b} className="flex gap-3"><span className="font-bold text-coral">✓</span>{b}</li>))}
          </ul>
          <p className="rounded-2xl bg-mint p-4 font-medium">Pequeños cambios todos los días valen más que una dieta extrema que dura una semana.</p>
        </section>
        <Offer button="Quiero comenzar hoy" price />

        <p className="pb-6 text-center text-sm text-muted-foreground">Material educativo. No reemplaza la orientación de un profesional de la salud.</p>
      </div>
    </main>
  );
}
