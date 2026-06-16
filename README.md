# Full Steam Detail — Website

Premium lead-generation & booking site for **Full Steam Detail**, mobile auto
detailing, paint correction, and ceramic coating across NJ's premier corridor.

Built as a fast, dependency-free static site so it loads instantly, ranks well,
and is trivial to host (GitHub Pages, Netlify, Vercel, or any static host).

## Structure

```
index.html        One-page premium landing site
styles.css        Design system — uses the exact Brand Kit tokens
script.js         Mobile nav, scroll reveals, before/after slider, form handling
assets/
  favicon.svg     Circular FS badge (favicon / social avatar)
  og-image.svg    Social share preview
```

## The site converts in three ways

1. **Always-visible CTAs** — header "Book Your Detail", hero buttons, and a
   sticky click-to-call/text bar on mobile (the brand's number is text-friendly).
2. **A booking lead form** (`#book`) capturing name, phone, email, town,
   vehicle, and service interest.
3. **Trust & proof** — before/after slider, results, testimonials, named
   service-area towns, and recurring-plan (maintenance) framing.

## Configure the booking form (important)

The form works out of the box: with no backend it opens a pre-filled email to
`fullsteamdetail@gmail.com` so **no lead is ever lost**.

For a smoother inbox-style experience, point it at a free
[Formspree](https://formspree.io) endpoint:

1. Create a form at formspree.io and copy your form ID.
2. In `index.html`, replace `your-form-id` in:
   ```html
   <form ... action="https://formspree.io/f/your-form-id" method="POST">
   ```
3. Submissions then post directly and show an in-page success message
   (with email fallback if anything fails).

## Brand assets

The logo is currently rendered as an on-brand inline SVG badge so the site is
fully self-contained. When the real logo PNGs (or, ideally, vector SVG/AI/PDF)
from the Brand Kit are available, drop them into `assets/` and swap the inline
`<svg class="brand__badge">` in the header/footer for an `<img>`, and replace
`assets/favicon.svg` / `assets/og-image.svg`.

## Brand & content notes

- Colors, type scale, and tokens follow the Brand Kit (`~70% neutral / 25%
  black / 5% green`). Green is accent-only; no discount language anywhere.
- NAP is consistent everywhere:
  - **Phone:** (908) 977-5226 (call or text)
  - **Email:** fullsteamdetail@gmail.com
  - **Social:** @fullsteamdetail (Instagram / TikTok)
- Real before/after photos of premium vehicles are the brand's best asset.
  Replace the placeholder gradients in `.ba__before` / `.ba__after`
  (`styles.css`) with `background-image` of real shots, and consider adding a
  gallery of finished work.

## Local preview

Just open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```
