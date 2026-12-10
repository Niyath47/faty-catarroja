# Faty Catarroja

Premium single-page website for **Faty Catarroja**, a women's clothing and
accessories boutique in Catarroja, Valencia, Spain. Built with the same design
system and motion language as the Selma Modas site, retuned to the pink/magenta
and gold identity on Faty's card.

> This project is for Faty Catarroja only. It uses no third-party business
> branding.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

Deploy with Netlify: `netlify.toml` runs `npm ci && npm run build` and publishes
`dist`.

## Stack

React 19, Vite, Tailwind CSS 3, GSAP + ScrollTrigger, Motion (Framer Motion),
Lenis smooth scrolling, lucide-react icons. Motion respects
`prefers-reduced-motion`.

## Details used

- Name: Faty Catarroja
- Address: Camí Real 91, 46470 Catarroja, Valencia
- WhatsApp / orders: +34 672 560 457 (from the card)
- Social: @fatycatarroja (Instagram), @fatycatarroja1 (TikTok) — taken from the
  card. Confirm the exact handles.
- Hours: Mon–Fri 10:00–14:00 & 17:00–20:30; Sat 10:00–14:00; Sun closed.
  Inherited from the listing at the same address; confirm with Faty.
- No customer reviews or ratings are shown — none were supplied.

## Imagery

The enhanced Gemini images are now in place as optimized JPEGs: storefront
(`hero.jpg`), shop interior (`look-dia.jpg`, `knitwear.jpg`), evening looks
(`look-noche.jpg`) and accessories (`pearls.jpg`).

Only `look-celebracion.jpg` remains a stock placeholder for the third lookbook
panel and "Novedades" card. Send an enhanced Faty photo with that filename to
replace it. Unused `satin.jpg` and `selma-*.jpg` files can be deleted.
