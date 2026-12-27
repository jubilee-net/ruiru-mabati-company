# Ruiru Mabati Factory Ltd. — Website

Static website (Next.js static export). No database. All content is in the `content/` folder as JSON files.

## Run locally
```
npm install
npm run dev
```
Open http://localhost:3000

## Production check
```
npm run build
```

## Where to change things
- Phone, WhatsApp, email, location, hours: `content/settings/site.json`
- Products and prices: `content/products/*.json` (`variants` holds the gauge prices; `order` sets the display order)
- Categories: `content/categories/*.json`
- Logo: `public/images/branding/logo.png`
- Product photos: `public/images/products/`

## Vercel environment variables (optional)
- `NEXT_PUBLIC_SITE_URL` — for example `https://www.yourdomain.co.ke`
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — Google Analytics ID (G-...)
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — Search Console verification code
