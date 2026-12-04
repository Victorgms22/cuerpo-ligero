import { createFileRoute, redirect } from "@tanstack/react-router";

// La página de oferta vive en "/". Esta ruta solo redirige, conservando los
// parámetros del anuncio (utm_*, src, sck) para que lleguen al checkout.
export const Route = createFileRoute("/oferta")({
  beforeLoad: ({ location }) => {
    throw redirect({
      to: "/",
      search: location.search as never,
      replace: true,
    });
  },
});
