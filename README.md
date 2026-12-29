# Sumit Kumar Baranwal — GitHub Pages Portfolio

Static single-page portfolio built in pure HTML, CSS, and JavaScript (zero build step) — modeled on the fixed-sidebar portfolio layout style and styled with the RNCalis / RatNawn Tech palette (`#141416` charcoal, `#AB5405` burnt orange, `#FDF8F4` warm ivory).

## Files

- `index.html` — All sections (Hero, About & Facts, Ventures & Products, Core Expertise, Experience & Education, Highlights, Contact)
- `styles.css` — Responsive layout, fixed sidebar (with mobile drawer), brand palette, reveal animations
- `script.js` — Typing tagline, active nav scroll-spy, KPI counters, venture filters, detail modal, copy buttons
- `assets/rncalis-logo-original.jpeg` — Official RNCalis logo (copied verbatim)
- `assets/favicon.svg` — SKB monogram favicon
- `assets/profile-dp.jpg` — Sidebar profile photo (640×640, cropped from EXPO1631.JPG)
- `assets/portrait-about.jpg` — About section studio portrait (720×900, cropped from EXPO1628.JPG)

## Local Preview

Open `portfolio/index.html` directly in a browser, or run a local server:

```bash
cd "/Users/mac/Documents/Default Project/portfolio"
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Host on GitHub Pages

1. Create a public GitHub repository named `portfolio` (for `https://<username>.github.io/portfolio/`) or `<username>.github.io` (for the root domain).
2. Push the contents of this `portfolio/` folder to the `main` branch:
   ```bash
   cd "/Users/mac/Documents/Default Project/portfolio"
   git init -b main
   git add .
   git commit -m "Initial portfolio site"
   git remote add origin https://github.com/<username>/portfolio.git
   git push -u origin main
   ```
3. In GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Your site goes live in ~1–2 minutes at `https://<username>.github.io/portfolio/`.

## Easy Items to Edit Later

- **Profile Photo (optional):** No portrait was added automatically. Place a square photo at `assets/profile-photo.jpg` and swap the `<div class="avatar-monogram">` in `index.html` with the commented `<img>` tag right above it.
- **WorthyLeads start date & personal role blurb:** Search `Active Role` in `index.html`.
- **TechRelieve start year:** Currently reflects LinkedIn (`Sep 2025 – Present · Full-time`). Update to include `Founded 2021` if desired (matches `techrelieve.ai/about-us/`).
- **Degree branch, college name & graduation year:** Search `WBUT / MAKAUT` in `index.html`.
- **Contact details:** Currently uses business-safe details (`sumit@ratnawnai.com`, `+91 97410 81717`, Bengaluru only). Personal phone, birthday, and street/apartment address were intentionally omitted.
- **Contact Form backend:** Currently opens the visitor's email app via `mailto:`. To receive submissions directly without leaving the page, wire `contactForm` to Formspree or Web3Forms.
- **Additional metrics/links:** Add `100,000+ calls/month` (from `rncalis.in`), your GitHub profile URL, speaking talks, or specific LinkedIn post links whenever ready.
