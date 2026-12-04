import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, Check, Heart, Leaf, LockKeyhole, ShoppingBasket, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import transformation from "@/assets/cuerpo-ligero-antes-despues.png.asset.json";
import { PlateSvg } from "@/components/offer/PlateSvg";
import { faqs, familiarSigns, familiarText, heroChecks, materialDetails, methodIncludes } from "@/lib/offerContent";
import { CHECKOUT_URL, PRICE, checkoutUrl, trackOnce } from "@/lib/track";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Método Cuerpo Ligero — Siéntete más liviana sin dietas extremas" },
      {
        name: "description",
        content:
          "Aprende a armar tu plato, controlar los antojos y seguir comiendo arroz, pan y tortilla, con un plan simple para empezar hoy.",
      },
      { property: "og:title", content: "Método Cuerpo Ligero" },
      {
        property: "og:description",
        content: "Siéntete más liviana sin dietas extremas. Pago único de US$ 7,99.",
      },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SalesPage,
});

const materialIcons = [Utensils, ShoppingBasket, BookOpen, Heart];

function useCheckoutHref() {
  const [href, setHref] = useState(CHECKOUT_URL);
  useEffect(() => {
    setHref(checkoutUrl());
  }, []);
  return href;
}

function BuyButton({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <Button
      asChild
      className="offer-buy h-auto min-h-14 w-full whitespace-normal rounded-lg px-5 py-4 text-base font-bold"
    >
      <a
        href={href}
        onClick={() => trackOnce("InitiateCheckout", { value: PRICE, currency: "USD" })}
      >
        {children}
        <ArrowRight aria-hidden="true" />
      </a>
    </Button>
  );
}

function SalesPage() {
  const href = useCheckoutHref();
  const heroButton = useRef<HTMLDivElement>(null);
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    trackOnce("ViewContent", { content_name: "Método Cuerpo Ligero", value: PRICE, currency: "USD" });
  }, []);

  useEffect(() => {
    const el = heroButton.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      (entries) => setShowBar(!entries[0]?.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="offer-page min-h-screen bg-background">
      <div className="bg-primary px-4 py-2 text-center text-xs font-semibold text-primary-foreground">
        Acceso inmediato · Pago único de US$ 7,99
      </div>

      <section className="mx-auto w-full max-w-md px-5 pb-8 pt-6 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">
          Para mujeres cansadas de las dietas extremas
        </p>
        <h1 className="font-serif text-[2rem] font-bold leading-tight text-primary sm:text-5xl">
          Siéntete más liviana sin dietas extremas
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">
          Aprende a armar tu plato, controlar los antojos y seguir comiendo arroz, pan y tortilla,
          con un plan simple para empezar hoy.
        </p>
        <ul className="mx-auto mt-5 max-w-sm space-y-2 text-left">
          {heroChecks.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <div ref={heroButton} className="mt-6">
          <BuyButton href={href}>Quiero empezar hoy</BuyButton>
        </div>
        <p className="mt-3 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
          Pago único · Sin suscripción · Acceso inmediato
        </p>
      </section>

      <section className="border-y border-border bg-mint px-5 py-10">
        <div className="mx-auto w-full max-w-md">
          <h2 className="text-center font-serif text-3xl font-bold text-primary">¿Te suena familiar?</h2>
          <ul className="my-6 space-y-3">
            {familiarSigns.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p className="border-l-2 border-coral pl-5 text-sm leading-relaxed text-muted-foreground">
            {familiarText}
          </p>
        </div>
      </section>

      <section className="px-5 py-10 text-center">
        <div className="mx-auto w-full max-w-md">
          <h2 className="font-serif text-3xl font-bold text-primary">El Plato Ligero: la base del método</h2>
          <PlateSvg className="mx-auto my-6 h-56 w-56" labels />
          <p className="mx-auto max-w-sm text-base leading-relaxed">
            Con esta proporción puedes comer arroz, pan y tortilla sin pasar hambre.
          </p>
          <div className="mt-6">
            <BuyButton href={href}>Quiero aprender mi Plato Ligero</BuyButton>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-mint px-5 py-10">
        <div className="mx-auto w-full max-w-md">
          <h2 className="text-center font-serif text-3xl font-bold text-primary">
            Qué incluye el Método Cuerpo Ligero
          </h2>
          <ul className="my-7 grid gap-4 sm:grid-cols-2">
            {methodIncludes.map((item, i) => {
              const Icon = materialIcons[i] ?? BookOpen;
              return (
                <li key={item} className="rounded-lg border border-border bg-card p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                    <span className="font-serif text-xl text-muted-foreground">0{i + 1}</span>
                  </div>
                  <h3 className="font-semibold leading-snug">{item}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{materialDetails[i]}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="px-5 py-10 text-center">
        <figure className="mx-auto w-full max-w-sm">
          <div className="offer-photo overflow-hidden rounded-lg border border-border">
            <div className="relative">
              <div className="absolute inset-x-0 top-3 z-10 flex justify-around text-xs font-semibold">
                <span className="rounded-full bg-background/95 px-3 py-1 text-muted-foreground">Antes</span>
                <span className="rounded-full bg-primary px-3 py-1 text-primary-foreground">Después</span>
              </div>
              <img
                src={transformation.url}
                alt="Foto de antes y después compartida en el testimonio de Rose"
                className="mx-auto h-[290px] w-full object-contain pt-7 sm:h-[310px]"
                loading="lazy"
              />
            </div>
            <figcaption className="border-t border-border bg-card px-4 py-4">
              <div className="mb-2 flex justify-center gap-1 text-primary" aria-label="5 estrellas">
                {Array.from({ length: 5 }, (_, i) => (
                  <Heart key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="font-serif text-xl font-bold">“¡Perdí 11 kg en 5 semanas!”</blockquote>
              <p className="mt-1 text-xs text-muted-foreground">Rose, 52 años</p>
            </figcaption>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
            Testimonio individual. Los resultados pueden variar de una persona a otra.
          </p>
        </figure>
      </section>

      <section className="px-5 pb-10 text-center">
        <div className="mx-auto w-full max-w-md">
          <p>
            <span className="block text-sm text-muted-foreground">Acceso completo por solo</span>
            <span className="my-2 block font-serif text-5xl font-bold text-primary">US$ 7,99</span>
            <span className="block text-sm text-muted-foreground">Pago único. Sin suscripción.</span>
          </p>
          <div className="mt-5">
            <BuyButton href={href}>Quiero mi Método Cuerpo Ligero</BuyButton>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-mint px-5 py-10">
        <div className="mx-auto w-full max-w-md">
          <h2 className="text-center font-serif text-3xl font-bold text-primary">Preguntas frecuentes</h2>
          <Accordion type="single" collapsible className="mt-6">
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`faq-${i}`}>
                <AccordionTrigger className="text-left text-base font-semibold">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="px-5 py-10 text-center">
        <div className="mx-auto w-full max-w-md">
          <Leaf className="mx-auto mb-4 h-7 w-7 text-primary" aria-hidden="true" />
          <h2 className="font-serif text-3xl font-bold text-primary">Tu próximo paso puede ser simple.</h2>
          <p className="mx-auto mb-6 mt-3 max-w-md text-sm text-muted-foreground">
            Sin dejar tus comidas favoritas. Sin empezar otra dieta extrema.
          </p>
          <BuyButton href={href}>Quiero comenzar hoy</BuyButton>
        </div>
      </section>

      <footer className="space-y-3 px-5 pb-28 pt-8 text-center">
        <p className="font-serif font-bold text-primary">Cuerpo Ligero</p>
        <p className="mx-auto max-w-lg text-xs leading-relaxed text-muted-foreground">
          Material educativo. No reemplaza la orientación de un profesional de la salud.
        </p>
      </footer>

      <div className={`offer-sticky${showBar ? " offer-sticky--on" : ""}`} aria-hidden={!showBar}>
        <div className="mx-auto w-full max-w-md">
          <BuyButton href={href}>Quiero empezar hoy · US$ 7,99</BuyButton>
        </div>
      </div>
    </main>
  );
}
