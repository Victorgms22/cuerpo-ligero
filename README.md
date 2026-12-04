# Cuerpo Ligero

Adicione o meu Meta Pixel ao site:

1. No arquivo index.html, cole este código dentro do <head>, logo antes de </head>, exatamente como está:

<!-- Meta Pixel Code -->

<script>

!function(f,b,e,v,n,t,s)

{if(f.fbq)return;n=f.fbq=function(){n.callMethod?

n.callMethod.apply(n,arguments):n.queue.push(arguments)};

if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';

n.queue=[];t=b.createElement(e);t.async=!0;

t.src=v;s=b.getElementsByTagName(e)[0];

s.parentNode.insertBefore(t,s)}(window, document,'script',

'https://connect.facebook.net/en_US/fbevents.js');

fbq('init', '1076494222101375');

fbq('track', 'PageView');

</script>

<noscript><img height="1" width="1" style="display:none"

src="https://www.facebook.com/tr?id=1076494222101375&ev=PageView&noscript=1"

/></noscript>

<!-- End Meta Pixel Code -->

2. Remova o componente/variável VITE_META_PIXEL_ID que criamos antes, para o pixel não ser carregado duas vezes.

3. Crie um helper track(event, params?) que chama window.fbq só se ele existir (sem quebrar se um bloqueador de anúncios impedir o pixel).

4. Dispare estes eventos (cada um só uma vez por sessão):

   - fbq('trackCustom', 'QuizStart') ao clicar em "Empezar el quiz"

   - fbq('track', 'Lead') ao abrir a tela de resultado

   - fbq('track', 'ViewContent', {content_name: 'Método Cuerpo Ligero', value: 7.99, currency: 'USD'}) ao abrir /oferta

   - fbq('track', 'InitiateCheckout', {value: 7.99, currency: 'USD'}) ao clicar em qualquer botão de compra que leve para pay.cakto.com.br

5. Não dispare PageView de novo nas trocas de pergunta do quiz (só o do carregamento inicial). Não envie respostas do quiz nem o nome para o pixel.
Substitua o placeholder da rota /oferta por esta página, mantendo o quiz e o pixel como estão. Todos os botões de compra devem abrir https://pay.cakto.com.br/3a5hzku_1375184

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://cuerpo-ligero.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/64b984d2-0bcc-484f-b460-4524d3be71f8).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
