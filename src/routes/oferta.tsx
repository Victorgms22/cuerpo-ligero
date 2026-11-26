import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowRight, BookOpen, Check, Heart, Leaf, LockKeyhole, ShoppingBasket, Sparkles, Star, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import transformation from "@/assets/cuerpo-ligero-antes-despues.png.asset.json";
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
    <Button asChild className="offer-buy h-auto min-h-14 w-full whitespace-normal rounded-lg px-5 py-4 text-base font-bold">
    <a
      href={CHECKOUT_URL}
      onClick={() => trackOnce("InitiateCheckout", { value: PRICE, currency: "USD" })}
    >
      {children}<ArrowRight aria-hidden="true" />
    </a>
    </Button>
  );
}

function Offer({ button, price }: { button: string; price?: boolean }) {
  return (
    <section className="mx-auto w-full max-w-md space-y-4 text-center">
      {price && (
        <p>
          <span className="block text-sm text-muted-foreground">Acceso completo por solo</span>
           <span className="my-2 block font-serif text-5xl font-bold text-primary">US$ 7,99</span>
          <span className="block text-sm text-muted-foreground">Pago único</span>
        </p>
      )}
      <BuyButton>{button}</BuyButton>
      <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground"><LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />Pago único · Material digital</p>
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

const materialIcons = [Utensils, ShoppingBasket, BookOpen, Heart];
const materialDetails = [
  "Una forma sencilla de equilibrar tus comidas, sin prohibir lo que te gusta.",
  "Tu primera semana organizada, con menú y lista de compras.",
  "Opciones prácticas para adaptar tus platos a tu día a día.",
  "Una guía para esos momentos en los que los antojos aparecen.",
];

function Oferta() {
  useEffect(() => {
    trackOnce("ViewContent", { content_name: "Método Cuerpo Ligero", value: PRICE, currency: "USD" });
  }, []);
  return (
    <main className="offer-page min-h-screen bg-background">
      <div className="bg-primary px-4 py-2 text-center text-xs font-semibold text-primary-foreground">BLACK FRIDAY · Acceso completo por US$ 7,99</div>
      <header className="mx-auto flex max-w-4xl items-center justify-between border-b border-border px-5 py-4">
        <span className="flex items-center gap-2 font-serif text-lg font-bold text-primary"><Leaf className="h-5 w-5" aria-hidden="true" />Cuerpo Ligero</span>
        <span className="text-xs text-muted-foreground">Tu bienestar, sin extremos</span>
      </header>
      <div className="mx-auto flex max-w-4xl flex-col">
        <section className="offer-intro px-5 pb-9 pt-7 text-center sm:pt-9">
          <p className="mb-3 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary"><Sparkles className="h-4 w-4" aria-hidden="true" />Un nuevo comienzo para ti</p>
          <h1 className="font-serif text-4xl font-bold leading-tight text-primary sm:text-5xl">Método Cuerpo Ligero</h1>
          <p className="mx-auto mt-3 max-w-lg text-lg font-medium">Siéntete más liviana <span className="text-primary">sin dietas extremas.</span></p>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">Aprende a armar tu plato, controlar los antojos y seguir comiendo lo que te gusta.</p>
          <figure className="mx-auto my-6 max-w-sm">
            <div className="offer-photo relative overflow-hidden rounded-lg border border-border">
              <div className="absolute inset-x-0 top-3 z-10 flex justify-around text-xs font-semibold"><span className="rounded-full bg-background/95 px-3 py-1 text-muted-foreground">Antes</span><span className="rounded-full bg-primary px-3 py-1 text-primary-foreground">Después</span></div>
              <img src={transformation.url} alt="Foto de antes y después compartida en el testimonio de Rose" className="mx-auto h-[290px] w-full object-contain pt-7 sm:h-[310px]" fetchPriority="high" />
              <figcaption className="border-t border-border bg-card px-4 py-4">
                <div className="mb-2 flex justify-center gap-1 text-primary" aria-label="5 estrellas">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />)}</div>
                <blockquote className="font-serif text-xl font-bold">“¡Perdí 11 kg en 5 semanas!”</blockquote>
                <p className="mt-1 text-xs text-muted-foreground">Rose, 52 años · São Paulo</p>
              </figcaption>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">Testimonio individual. Los resultados pueden variar de una persona a otra.</p>
          </figure>
          <Offer button="Quiero empezar ahora" />
        </section>

        <section className="border-y border-border bg-mint px-5 py-10 sm:px-10">
          <p className="mb-2 text-center text-xs font-semibold uppercase tracking-wider text-primary">Tu método, paso a paso</p>
          <h2 className="text-center font-serif text-3xl font-bold text-primary">Todo para dar el primer paso</h2>
          <p className="mx-auto mt-3 max-w-md text-center text-sm leading-relaxed text-muted-foreground">Material digital para leer en el celular, listo para usar desde hoy.</p>
          <ul className="my-7 grid gap-4 sm:grid-cols-2">
            {methodIncludes.map((m, i) => {
              const Icon = materialIcons[i] ?? BookOpen;
              return <li key={m} className="rounded-lg border border-border bg-card p-5"><div className="mb-4 flex items-center justify-between"><Icon className="h-6 w-6 text-primary" aria-hidden="true" /><span className="font-serif text-xl text-muted-foreground">0{i + 1}</span></div><h3 className="font-semibold leading-snug">{m}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{materialDetails[i]}</p></li>;
            })}
          </ul>
          <Offer button="Quiero aprovechar esta oferta" price />
        </section>

        <section className="px-5 py-10 sm:px-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">Hecho para la vida real</p>
          <h2 className="max-w-lg font-serif text-3xl font-bold leading-tight text-primary">El Método Cuerpo Ligero es para ti si…</h2>
          <ul className="my-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {forYou.map((b) => (<li key={b} className="flex items-start gap-3 text-sm leading-relaxed"><Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />{b}</li>))}
          </ul>
          <div className="mb-8 border-l-2 border-coral pl-5"><p className="max-w-xl font-serif text-xl leading-relaxed">Pequeños cambios todos los días valen más que una dieta extrema que dura una semana.</p></div>
          <Offer button="Quiero comenzar hoy" price />
        </section>
        <section className="border-t border-border bg-mint px-5 py-10 text-center">
          <Leaf className="mx-auto mb-4 h-7 w-7 text-primary" aria-hidden="true" />
          <h2 className="font-serif text-3xl font-bold text-primary">Tu próximo paso puede ser simple.</h2>
          <p className="mx-auto mb-6 mt-3 max-w-md text-sm text-muted-foreground">Sin dejar tus comidas favoritas. Sin empezar otra dieta extrema.</p>
          <Offer button="Quiero mi Método Cuerpo Ligero" price />
        </section>

        <footer className="space-y-3 px-5 py-8 text-center"><p className="font-serif font-bold text-primary">Cuerpo Ligero</p><p className="mx-auto max-w-lg text-xs leading-relaxed text-muted-foreground">Material educativo. No reemplaza la orientación de un profesional de la salud.</p></footer>
      </div>
    </main>
  );
}
