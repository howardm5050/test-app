# Stone Dermatology — Option C "Precision" design system

## Product context
Website redesign for Stone Dermatology, a family-owned dermatology practice in Sterling Heights, Michigan (Macomb County), founded 1956 by Dr. Julius Stone in Mt. Clemens and led today by his son Dr. Richard A. Stone. Medical, surgical and cosmetic dermatology plus an Esthetic Dermatology Spa (Botox, Juvéderm, Kybella, Excel V+, Laser Genesis, CoolPeel CO2, VirtueRF microneedling, PicoSure Pro, truSculpt, sclerotherapy, peels, microdermabrasion, ear piercing).

The owner wants a markedly more professional look than the current WordPress site, and a journal with a new post every one to two weeks. Two other directions already exist: Option A is clinical teal/white with geometric sans and a dermatoscope motif; Option B is warm sage/sand editorial with a Didone serif. Option C must be a third, clearly different direction: **premium, photography-forward, high-contrast modern**. Think the websites of leading destination dermatology and aesthetic practices: large imagery, big quiet type, graphite and ivory, one metallic accent, confident whitespace.

Audience: adults 30–70 in suburban Detroit choosing a dermatologist for a skin check, a chronic condition, or a cosmetic treatment; many arrive on a phone from Google Maps. Jobs to be done: trust the practice in five seconds, see what they treat, book or call.

## Pages / architecture (homepage first)
Homepage sections, in order:
1. Nav: wordmark "STONE DERMATOLOGY" left, links (Medical, Surgical, Cosmetic & Spa, Providers, Journal, Visit), phone (586) 685-3285 and a "Request an appointment" button right.
2. Hero: full-bleed photographic hero (use a placeholder image of clear healthy skin / a calm clinical interior, dark overlay), headline about seventy years of skin care in Sterling Heights, two CTAs (Request an appointment / Call), a slim fact row: Same-day appointments usually available · Evening & Saturday hours · Board-certified.
3. Three care lanes: Medical (acne, eczema, psoriasis, rosacea, rashes, warts, hair loss, nails), Surgical (skin cancer screening, biopsies, excisions, mole and cyst removal), Cosmetic (the spa menu above).
4. Skin cancer screening feature: "A full-body skin exam takes fifteen minutes", short steps, CTA.
5. Providers: Richard A. Stone, MD (board-certified dermatologist; Wayne State; retired Major General, U.S. Army Reserve; author of "Save Every Life You Can"); Colleen Pingston, PA-C; Teri Custer, DMSc, PA-C (fluent in Polish). Portrait placeholders.
6. Esthetic Dermatology Spa: treatment menu with the real device/brand names; "Allē rewards provider".
7. Journal: three latest posts with dates and categories, note "a new post every week or two". Latest: "Why eczema flares in a Michigan winter, and what actually helps" (Dec 23, 2026); "The mole you keep noticing: when to stop watching and book a check" (Dec 16); "Keeping a retinoid routine going when the air turns dry" (Dec 9).
8. Visit: 14460 Lakeside Circle, Suite 100, Sterling Heights, MI 48313 · (586) 685-3285 · Fax (586) 685-3286 · stone.derm@gmail.com. Hours Mon/Tue/Thu 8:30 am–5 pm, Wed 8:30 am–8 pm, Fri 7 am–5 pm, Sat 8 am–3 pm, Sun closed. Most major commercial plans and Medicare; not Medicaid. Appointment request form (first name, last name, phone, reason, notes).
9. Footer: graphite, four columns, "Family practice since 1956".

## Visual direction
- **Palette (use only these):** Graphite `#17191B` (ink, hero overlay, footer); Ivory `#F5F2EC` (page background); Bone `#E8E2D8` (panels, cards); White `#FFFFFF` (cards on ivory); Copper `#B5703C` (accent: primary buttons, one hairline rule, active states only); Slate `#6B7378` (secondary text, captions); Line `#D9D3C8`.
- **Typography:** one family, **DM Sans** (Google Fonts, optical sizes), two roles. Display: DM Sans 500, very large (72–96px desktop hero, 44–56px section titles), letter-spacing -0.03em, line-height 1.0. Body: DM Sans 400, 17px, line-height 1.6. Captions/eyebrows: DM Sans 500, 12px, uppercase, letter-spacing 0.14em, Slate. No serif anywhere. No teal or green.
- **Layout:** 1240px max container, 12-column grid, generous section padding (120px desktop). Full-bleed photographic bands alternate with ivory content sections. Square corners (radius 0–4px); buttons are rectangular with 4px radius. Images are large and cropped tight; use `https://images.unsplash.com` placeholders or neutral gradient blocks labelled as photo placeholders.
- **Signature element:** oversized numerals as section anchors that carry real information (1956 · the founding year, 15 · minutes for a full-body skin exam, 3 · providers, 7 · days of hours shown as a slim timetable). Numerals set in DM Sans 500 at 120–160px in Bone or Copper, behind or beside the section title.
- **Shadows:** none. Depth comes from image bands and tonal contrast (ivory on graphite).
- **Motion:** subtle. Fade-up on scroll for section titles (200ms, 12px), image bands with a slow 1.03 scale on hover. Respect prefers-reduced-motion.
- **Components:** primary button Copper background, white text, 4px radius, 16px/28px padding; secondary button 1.5px Graphite outline. Cards: White on Ivory, 1px Line border, 32px padding. Hours table: two columns, day labels in caption style. Post cards: category eyebrow, 24px title, date in Slate.
- **Accessibility:** WCAG AA contrast (Copper only on white/ivory at button size or as a rule; body text always Graphite on Ivory/White). Visible focus rings in Copper. Tap targets 44px.

## Copy voice
Plain, specific, calm. Sentence case. Say what happens ("Request an appointment", "Call (586) 685-3285"). No stock phrases like "state of the art". Michigan-specific where it helps (winter skin, lake season, Macomb County).

## Hard constraints
- Use ONLY the fonts, colors, spacing and component styles defined above. Do not introduce other fonts, colors, gradients, glassmorphism or decorative blobs.
- Real content only: the names, address, hours, services and post titles listed here. Do not invent awards, statistics, prices or additional staff.
- Mobile-first responsive layout, sticky bottom "Call / Request" bar on small screens.
