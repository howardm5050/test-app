# Stone Dermatology — redesign concepts

Live demo: https://stone-dermatology-concepts.netlify.app (Netlify project `stone-dermatology-concepts`, team Humboldt).
Redeploy after changes: from this folder run the deploy command the Netlify MCP `deploy-site` operation returns, or drag the folder onto app.netlify.com/drop.

Two design directions for stonedermatology.com, built as a static site ready for Netlify.

```
stone-dermatology/
├── index.html            Options landing page (side-by-side comparison)
├── option-a/             "Dermatoscope" — clinical, cool teal, geometric type
├── option-b/             "Lakeside Journal" — warm editorial, serif, journal-first
├── option-c/             "Precision" — premium photography-forward, graphite/ivory/copper, compiled Tailwind
├── content/posts.json    Shared post feed (both options read it)
├── content/editorial-calendar.md
├── assets/posts.js       Renders the feed; assets/img holds provider photos
└── netlify.toml
```

## Run locally
```
cd stone-dermatology && python3 -m http.server 8080
```
Open http://localhost:8080. Posts load with `fetch`, so the site must be served over HTTP.

## Deploy to Netlify
Drag the `stone-dermatology` folder onto https://app.netlify.com/drop, or connect the repo and set
Base directory and Publish directory to `stone-dermatology`. The appointment form uses Netlify Forms
(`data-netlify="true"`) and will start collecting submissions as soon as it is deployed.

## Facts taken from the live site (Dec 2026) — verify before launch
- Founded 1956 by Dr. Julius Stone in Mt. Clemens; now led by Dr. Richard A. Stone (board-certified).
- Providers: Richard A. Stone, MD; Colleen Pingston, PA-C; Teri Custer, DMSc, PA-C.
- 14460 Lakeside Circle, Suite 100, Sterling Heights, MI 48313 · P (586) 685-3285 · F (586) 685-3286 · stone.derm@gmail.com
- Hours: Mon/Tue/Thu 8:30–5, Wed 8:30–8, Fri 7–5, Sat 8–3, Sun closed. Same-day appointments usually available.
- Insurance: most major commercial plans and Medicare; no Medicaid.
- Cosmetic menu: Botox, Juvéderm, Kybella, Excel V+, Laser Genesis, CoolPeel CO2, VirtueRF, PicoSure Pro, truSculpt, sclerotherapy, ear piercing.
- Testimonials are quoted from the current site.
- "Allē rewards provider" comes from the Allē directory, not the practice site.
- Provider photos are the low-resolution images from the current site; new portraits are recommended.
- Patient portal, new patient forms and skin care product links are placeholders (`#`) pending the real URLs.

## Not yet on the concept pages
Privacy policy, accessibility statement, HIPAA notice, online scheduling integration, Google Maps embed.

## Option C and Superdesign
Option C was authored from `.superdesign/design-system.md` and imported onto the Superdesign canvas (project "Stone Dermatology — Option C Precision", draft b38e6259-5d0c-4c94-bcd0-196f5d9d7ea3) because the Personal team had no generation credits. The canvas version lives in `.superdesign/tmp/` (ignored); the repo version is built by `/tmp/.../build_c.py` logic: same template, compiled Tailwind in `option-c/tailwind.css`, inline SVG icons.
