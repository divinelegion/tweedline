# TWEEDLINE — storefront + full admin

Theme from your screenshots: deep brown `#3B2113`, cream, tan, Playfair serif, circular "B / TWEEDLINE" mark, "TWEED FEMME — Timeless Confidence" hero.

## Run locally
```
node server.js
```
Open http://localhost:3000 — admin at http://localhost:3000/admin

Default admin: `admin@tweedline.com` / `admin123` (change before launch, see below).

## Admin controls (full control)
Dashboard stats • **Products:** add / edit / delete, price, compare-at, stock, sizes, colour, badge, featured, image URL • **Orders:** view, change status (New→Delivered), delete • **Store settings:** name, hero, announcement, about, contact, socials, shipping/payment notes • **Subscribers:** newsletter list.

Data persists in `data/db.json` (created on first run, seeded with 8 sample products).

## Go live on your domain
Set these env vars on your host (Render / Railway / Vercel server / any Node host, or a VPS with `node server.js` behind HTTPS):
- `PORT` (host usually sets this)
- `ADMIN_EMAIL=you@yourdomain.com`
- `ADMIN_PASSWORD=<strong-long-password>`
- `ADMIN_SECRET=<random-string>`

Point your domain's DNS to the host. Back up `data/db.json` to keep products/orders, or move it to a persistent disk — on ephemeral hosts it resets on redeploy.

Note: checkout records orders in admin (pay-on-delivery / manual confirmation). To take cards automatically, connect Stripe/PayPal payment links or Stripe Checkout keys next — tell me your domain + payment preference and I'll wire it in, plus swap in your real product photos/prices.
