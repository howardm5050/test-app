# Theme tokens

## Option A — Dermatoscope (clinical)
```css
:root{
  --ink:#0E2A36; --teal:#177E85; --teal-deep:#0F5F66; --teal-soft:#D7EBEC; --mist:#F1F5F6;
  --white:#FFFFFF; --skin:#E8C8B2; --skin-deep:#C99C7F; --text:#1C2B32; --muted:#5B6E76; --line:#D8E1E4;
  --display:"Sora",system-ui,sans-serif; --body:"Inter",system-ui,sans-serif; --mono:"IBM Plex Mono",ui-monospace,monospace;
  --max:1180px; --r:14px;
}
```

## Option B — Lakeside Journal (warm editorial)
```css
:root{
  --fern:#22372E; --fern-deep:#172822; --euc:#DCE5DB; --euc-light:#EDF2EB; --lake:#5C7A89; --lake-light:#C9D7DE;
  --sand:#D9B99B; --sand-light:#F0E3D3; --paper:#FBFAF7; --ink:#1B2420; --muted:#5A665F; --line:#CBD5CC;
  --display:"Bodoni Moda",Didot,"Times New Roman",serif; --body:"Karla",system-ui,sans-serif;
  --max:1200px;
}
```

## Full stylesheets
### option-a/styles.css
```css
/* Option A — "Dermatoscope". Clinical clarity: cool teal, white, geometric type.
   Signature: the dermatoscope circle (ruler ticks + crosshair) used for the hero
   visual and for provider portraits. */
:root{
  --ink:#0E2A36; --teal:#177E85; --teal-deep:#0F5F66; --teal-soft:#D7EBEC; --mist:#F1F5F6;
  --white:#FFFFFF; --skin:#E8C8B2; --skin-deep:#C99C7F; --text:#1C2B32; --muted:#5B6E76; --line:#D8E1E4;
  --display:"Sora",system-ui,sans-serif; --body:"Inter",system-ui,sans-serif; --mono:"IBM Plex Mono",ui-monospace,monospace;
  --max:1180px; --r:14px;
}
*{box-sizing:border-box} html{scroll-behavior:smooth}
body{margin:0;font-family:var(--body);color:var(--text);background:var(--white);line-height:1.55;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block} a{color:inherit}
h1,h2,h3{font-family:var(--display);letter-spacing:-0.02em;line-height:1.1;margin:0;color:var(--ink)}
h2{font-size:clamp(28px,3.4vw,40px);font-weight:600}
h3{font-size:20px;font-weight:600}
p{margin:0}
.wrap{max-width:var(--max);margin:0 auto;padding:0 24px}
.eyebrow{font-family:var(--mono);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--teal-deep)}
.btn{display:inline-flex;align-items:center;gap:8px;padding:14px 22px;border-radius:999px;font-weight:600;font-size:15px;text-decoration:none;border:1.5px solid transparent;transition:transform .15s,background .15s,color .15s}
.btn:active{transform:translateY(1px)}
.btn--primary{background:var(--teal);color:#fff}.btn--primary:hover{background:var(--teal-deep)}
.btn--ghost{border-color:var(--ink);color:var(--ink);background:transparent}.btn--ghost:hover{background:var(--ink);color:#fff}
.btn--light{background:#fff;color:var(--ink)}.btn--light:hover{background:var(--teal-soft)}
:focus-visible{outline:3px solid var(--skin-deep);outline-offset:3px}
section{padding:88px 0}
.section-head{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:44px;flex-wrap:wrap}
.section-head p{max-width:520px;color:var(--muted);font-size:17px}

/* nav */
.nav{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.92);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav .wrap{display:flex;align-items:center;justify-content:space-between;height:72px;gap:24px}
.logo{display:flex;align-items:center;gap:12px;text-decoration:none;font-family:var(--display);font-weight:700;font-size:19px;color:var(--ink);letter-spacing:-0.01em}
.logo__mark{width:34px;height:34px;border-radius:50%;border:3px solid var(--ink);position:relative;background:radial-gradient(circle at 40% 40%,var(--skin),var(--skin-deep))}
.logo__mark::after{content:"";position:absolute;inset:-7px;border-radius:50%;border:1px dashed var(--teal)}
.nav__links{display:flex;gap:28px;list-style:none;margin:0;padding:0}
.nav__links a{text-decoration:none;font-size:15px;font-weight:500;color:var(--text)}
.nav__links a:hover{color:var(--teal)}
.nav__cta{display:flex;align-items:center;gap:18px}
.nav__phone{font-family:var(--mono);font-size:14px;text-decoration:none;color:var(--ink);white-space:nowrap}
.nav__cta .btn{padding:11px 18px;font-size:14px;white-space:nowrap}
.nav__toggle{display:none;background:none;border:1.5px solid var(--line);border-radius:8px;padding:8px 10px;font:inherit}

/* hero */
.hero{padding:72px 0 64px;background:linear-gradient(180deg,var(--mist) 0%,#fff 100%);overflow:hidden}
.hero .wrap{display:grid;grid-template-columns:1.05fr .95fr;gap:48px;align-items:center}
.hero h1{font-size:clamp(40px,5.4vw,66px);font-weight:600;margin:18px 0 22px}
.hero h1 em{font-style:normal;color:var(--teal)}
.hero__lede{font-size:19px;color:var(--muted);max-width:520px;margin-bottom:34px}
.hero__actions{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:30px}
.hero__facts{display:flex;gap:22px;flex-wrap:wrap;font-family:var(--mono);font-size:13px;color:var(--ink)}
.hero__facts span::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--teal);margin-right:8px;vertical-align:1px}

/* dermatoscope */
.scope{position:relative;aspect-ratio:1;width:min(100%,520px);justify-self:end}
.scope__ring{position:absolute;inset:0;border-radius:50%;background:
  repeating-conic-gradient(from 0deg,var(--ink) 0deg 0.6deg,transparent 0.6deg 6deg);
  -webkit-mask:radial-gradient(circle,transparent 46%,#000 46.5%,#000 50%,transparent 50.5%);mask:radial-gradient(circle,transparent 46%,#000 46.5%,#000 50%,transparent 50.5%)}
.scope__ring--major{background:repeating-conic-gradient(from 0deg,var(--ink) 0deg 1.2deg,transparent 1.2deg 30deg);
  -webkit-mask:radial-gradient(circle,transparent 44%,#000 44.5%,#000 50%,transparent 50.5%);mask:radial-gradient(circle,transparent 44%,#000 44.5%,#000 50%,transparent 50.5%)}
.scope__lens{position:absolute;inset:9%;border-radius:50%;border:2px solid var(--ink);overflow:hidden;
  background:radial-gradient(circle at 38% 34%,#F4DCCB 0%,var(--skin) 38%,#D9AE92 72%,#BE8B6E 100%);
  box-shadow:inset 0 0 0 10px rgba(255,255,255,.55),0 30px 60px -30px rgba(14,42,54,.45)}
.scope__lens::before{content:"";position:absolute;inset:0;background:
  radial-gradient(ellipse 18% 14% at 62% 58%,rgba(120,70,50,.45),transparent 70%),
  radial-gradient(ellipse 6% 5% at 30% 70%,rgba(120,70,50,.35),transparent 70%),
  radial-gradient(ellipse 4% 4% at 70% 30%,rgba(120,70,50,.3),transparent 70%);
  mix-blend-mode:multiply}
.scope__lens::after{content:"";position:absolute;inset:0;opacity:.35;background-image:
  radial-gradient(rgba(255,255,255,.7) .6px,transparent .7px);background-size:7px 7px}
.scope__cross{position:absolute;inset:0;pointer-events:none}
.scope__cross::before,.scope__cross::after{content:"";position:absolute;background:var(--ink);opacity:.55}
.scope__cross::before{left:50%;top:14%;bottom:14%;width:1px}
.scope__cross::after{top:50%;left:14%;right:14%;height:1px}
.scope__tag{position:absolute;font-family:var(--mono);font-size:12px;color:var(--ink);background:#fff;border:1px solid var(--line);padding:8px 12px;border-radius:8px;box-shadow:0 10px 30px -18px rgba(14,42,54,.5)}
.scope__tag--a{top:6%;left:-4%}.scope__tag--b{bottom:8%;right:-2%}
.scope__tag b{display:block;font-family:var(--display);font-size:14px;letter-spacing:0}
@media (prefers-reduced-motion:no-preference){
  .scope__ring{animation:spin 90s linear infinite}
  .scope__ring--major{animation:spin 140s linear infinite reverse}
  @keyframes spin{to{transform:rotate(360deg)}}
}

/* trust strip */
.strip{border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:22px 0;background:#fff}
.strip ul{display:flex;gap:12px 40px;flex-wrap:wrap;justify-content:center;list-style:none;margin:0;padding:0;font-family:var(--mono);font-size:13px;color:var(--ink)}
.strip li::before{content:"✓";color:var(--teal);margin-right:8px;font-weight:700}

/* services */
.services{background:#fff}
.svc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.svc{border:1px solid var(--line);border-radius:var(--r);padding:30px 28px;background:#fff;position:relative;overflow:hidden;transition:border-color .15s,transform .15s}
.svc:hover{border-color:var(--teal);transform:translateY(-2px)}
.svc__head{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.svc__dot{width:12px;height:12px;border-radius:50%;background:var(--teal)}
.svc--surgical .svc__dot{background:var(--ink)}.svc--cosmetic .svc__dot{background:var(--skin-deep)}
.svc p{color:var(--muted);font-size:15px;margin-bottom:18px}
.svc ul{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:8px 12px;font-size:14px}
.svc li{padding-left:14px;position:relative}.svc li::before{content:"";position:absolute;left:0;top:9px;width:6px;height:1.5px;background:var(--teal)}
.svc__link{display:inline-block;margin-top:22px;font-weight:600;font-size:14px;color:var(--teal-deep);text-decoration:none}

/* skin check band */
.check{background:var(--ink);color:#fff;padding:72px 0}
.check .wrap{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
.check h2{color:#fff}.check .eyebrow{color:var(--skin)}
.check p{color:rgba(255,255,255,.78);font-size:17px;margin:16px 0 28px}
.check__steps{list-style:none;margin:0;padding:0;display:grid;gap:14px}
.check__steps li{display:grid;grid-template-columns:44px 1fr;gap:16px;align-items:start;padding:18px 20px;border:1px solid rgba(255,255,255,.14);border-radius:12px;background:rgba(255,255,255,.04)}
.check__steps b{font-family:var(--mono);font-weight:500;font-size:13px;color:var(--skin);padding-top:3px}
.check__steps span{font-size:15px;color:rgba(255,255,255,.9)}

/* providers */
.team{background:var(--mist)}
.team-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:26px}
.doc{text-align:center}
.doc__photo{width:150px;height:150px;margin:0 auto 18px;border-radius:50%;position:relative;display:grid;place-items:center;font-family:var(--display);font-weight:600;font-size:34px;color:var(--ink);
  background:radial-gradient(circle at 40% 35%,#F2DACB,var(--skin) 60%,#D1A98E)}
.doc__photo::before{content:"";position:absolute;inset:-8px;border-radius:50%;background:repeating-conic-gradient(from 0deg,var(--ink) 0deg 1deg,transparent 1deg 10deg);
  -webkit-mask:radial-gradient(circle,transparent 45%,#000 45.5%,#000 50%,transparent 50.5%);mask:radial-gradient(circle,transparent 45%,#000 45.5%,#000 50%,transparent 50.5%)}
.doc h3{font-size:18px}.doc .role{font-family:var(--mono);font-size:12px;color:var(--teal-deep);margin:4px 0 10px;text-transform:uppercase;letter-spacing:.06em}
.doc p{font-size:14px;color:var(--muted)}

/* spa */
.spa{background:#fff}
.spa .wrap{display:grid;grid-template-columns:.9fr 1.1fr;gap:48px;align-items:center}
.spa__art{aspect-ratio:4/5;border-radius:var(--r);background:
  radial-gradient(circle at 70% 20%,rgba(23,126,133,.25),transparent 50%),
  radial-gradient(circle at 20% 80%,rgba(232,200,178,.9),transparent 55%),
  linear-gradient(160deg,#F7EFE9,#DCEDEE)}
.spa__list{display:grid;grid-template-columns:1fr 1fr;gap:10px 24px;list-style:none;margin:24px 0 30px;padding:0;font-size:15px}
.spa__list li{padding:12px 0;border-bottom:1px solid var(--line)}
.spa p.lede{color:var(--muted);font-size:17px;margin-top:14px}

/* journal */
.journal{background:var(--mist)}
.post-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.post-card{background:#fff;border:1px solid var(--line);border-radius:var(--r);transition:transform .15s,border-color .15s}
.post-card:hover{transform:translateY(-2px);border-color:var(--teal)}
.post-card__link{display:block;padding:26px;text-decoration:none;height:100%}
.post-card__meta{display:flex;gap:12px;align-items:center;font-family:var(--mono);font-size:12px;color:var(--muted);margin-bottom:14px}
.post-card__cat{color:var(--teal-deep);background:var(--teal-soft);padding:3px 8px;border-radius:6px;font-weight:500}
.post-card__title{font-size:19px;line-height:1.25;margin-bottom:10px}
.post-card__dek{font-size:14.5px;color:var(--muted);margin-bottom:18px}
.post-card__more{font-size:14px;font-weight:600;color:var(--teal-deep)}
.post-card.is-latest{grid-column:span 1}
.journal__cadence{display:flex;align-items:center;gap:14px;font-family:var(--mono);font-size:13px;color:var(--ink);margin-top:32px;padding:16px 20px;background:#fff;border:1px dashed var(--teal);border-radius:10px}
.journal__cadence::before{content:"";width:10px;height:10px;border-radius:50%;background:var(--teal);box-shadow:0 0 0 4px var(--teal-soft)}
.post-empty{color:var(--muted);font-size:14px;grid-column:1/-1}

/* visit */
.visit .wrap{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:start}
.visit dl{display:grid;grid-template-columns:120px 1fr;gap:14px 20px;margin:28px 0 0;font-size:15px}
.visit dt{font-family:var(--mono);font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--teal-deep);padding-top:3px}
.visit dd{margin:0}
.visit .ins{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.visit .ins span{border:1px solid var(--line);border-radius:6px;padding:4px 10px;font-size:13px}
.form{background:var(--mist);border-radius:var(--r);padding:32px}
.form h3{margin-bottom:6px}.form p{font-size:14px;color:var(--muted);margin-bottom:22px}
.form label{display:block;font-size:13px;font-weight:600;margin-bottom:6px}
.form input,.form select,.form textarea{width:100%;padding:12px 14px;border:1px solid var(--line);border-radius:8px;font:inherit;font-size:15px;background:#fff;margin-bottom:16px}
.form .row{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}
.form small{display:block;color:var(--muted);font-size:12px;margin-top:12px}

/* footer */
footer{background:var(--ink);color:rgba(255,255,255,.8);padding:56px 0 32px;font-size:14px}
footer .wrap{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:32px}
footer h4{color:#fff;font-family:var(--display);font-size:14px;margin:0 0 14px;letter-spacing:.02em}
footer ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
footer a{text-decoration:none}footer a:hover{color:#fff}
footer .logo{color:#fff}footer .logo__mark{border-color:#fff}
.foot-bottom{margin-top:40px;padding-top:20px;border-top:1px solid rgba(255,255,255,.14);font-family:var(--mono);font-size:12px;color:rgba(255,255,255,.55);display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px}

/* journal + post pages */
.page-head{padding:64px 0 40px;background:var(--mist)}
.page-head h1{font-size:clamp(34px,4.5vw,54px);font-weight:600;margin-top:14px}
.page-head p{color:var(--muted);font-size:17px;max-width:600px;margin-top:14px}
.post{max-width:720px;margin:0 auto;padding:64px 24px 96px}
.post__meta{display:flex;gap:14px;font-family:var(--mono);font-size:13px;color:var(--muted);margin-bottom:20px;flex-wrap:wrap}
.post__title{font-size:clamp(32px,4.4vw,48px);font-weight:600;margin-bottom:18px}
.post__dek{font-size:20px;color:var(--muted);line-height:1.5}
.post__body{margin-top:40px;font-size:18px;line-height:1.7}
.post__body p{margin-bottom:24px}
.post__body p:first-child::first-letter{font-family:var(--display);font-size:3.2em;float:left;line-height:.85;margin:6px 12px 0 0;color:var(--teal)}
.post__foot{margin-top:56px;padding-top:32px;border-top:1px solid var(--line)}
.post__note{font-size:14px;color:var(--muted);padding:16px 18px;background:var(--mist);border-radius:10px;margin-bottom:40px}
.post__more-title{font-size:22px;margin-bottom:20px}
.post-grid--compact{grid-template-columns:1fr}
.post-grid--compact .post-card__dek{display:none}

/* concept badge */
.concept{position:fixed;left:16px;bottom:16px;z-index:60;font-family:var(--mono);font-size:11px;letter-spacing:.04em;background:var(--ink);color:#fff;padding:8px 12px;border-radius:999px;text-decoration:none;opacity:.85}
.concept:hover{opacity:1}

@media (max-width:980px){
  .hero .wrap,.check .wrap,.spa .wrap,.visit .wrap{grid-template-columns:1fr}
  .scope{width:min(100%,420px);justify-self:center}
  .svc-grid,.post-grid{grid-template-columns:1fr 1fr}
  .team-grid{grid-template-columns:1fr 1fr}
  footer .wrap{grid-template-columns:1fr 1fr}
  .nav__links{display:none}.nav__toggle{display:block}
  .nav.is-open .nav__links{display:flex;position:absolute;top:72px;left:0;right:0;background:#fff;flex-direction:column;padding:20px 24px;border-bottom:1px solid var(--line)}
  .nav__phone{display:none}
}
@media (max-width:600px){
  section{padding:64px 0}
  .nav__cta .btn{display:none}
  .svc-grid,.post-grid,.team-grid,footer .wrap{grid-template-columns:1fr}
  .svc ul,.spa__list,.form .row{grid-template-columns:1fr}
  .scope__tag--a{left:0}.scope__tag--b{right:0}
}

/* additions after reading the live site */
.team-grid--3{grid-template-columns:repeat(3,1fr);max-width:1000px;margin:0 auto}
.doc__photo{overflow:hidden}
.doc__photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:50%}
.doc__photo span{position:relative}
.doc p em{font-style:italic}
.story{background:#fff;border-top:1px solid var(--line)}
.story__grid{display:grid;grid-template-columns:1.1fr .9fr;gap:56px;align-items:center}
.story .lede{color:var(--muted);font-size:17px;margin-top:16px}
.quotes{margin:0;padding:32px;background:var(--mist);border-radius:var(--r);display:grid;gap:18px}
.quotes p{font-family:var(--display);font-size:18px;line-height:1.4;color:var(--ink)}
.quotes cite{font-family:var(--mono);font-style:normal;font-size:12px;color:var(--muted)}
.hours{border-collapse:collapse;font-size:14px}.hours td{padding:2px 14px 2px 0}.hours td:first-child{font-family:var(--mono);font-size:12px;color:var(--muted)}
.visit small{display:block;color:var(--muted);font-size:12px;margin-top:8px}
@media (max-width:980px){.team-grid--3{grid-template-columns:1fr 1fr}.story__grid{grid-template-columns:1fr}}
@media (max-width:600px){.team-grid--3{grid-template-columns:1fr}}
```
### option-b/styles.css
```css
/* Option B — "Lakeside Journal". Warm editorial: eucalyptus, fern, lake and sand,
   drawn from the Lakeside Circle address and Michigan's woods and water.
   Signature: the weekly journal is the hero, so fresh content is the first thing a
   visitor sees. Secondary motif: arched frames, a nod to a 1956 family practice. */
:root{
  --fern:#22372E; --fern-deep:#172822; --euc:#DCE5DB; --euc-light:#EDF2EB; --lake:#5C7A89; --lake-light:#C9D7DE;
  --sand:#D9B99B; --sand-light:#F0E3D3; --paper:#FBFAF7; --ink:#1B2420; --muted:#5A665F; --line:#CBD5CC;
  --display:"Bodoni Moda",Didot,"Times New Roman",serif; --body:"Karla",system-ui,sans-serif;
  --max:1200px;
}
*{box-sizing:border-box} html{scroll-behavior:smooth}
body{margin:0;font-family:var(--body);color:var(--ink);background:var(--paper);line-height:1.6;-webkit-font-smoothing:antialiased}
a{color:inherit} p{margin:0} img{max-width:100%;display:block}
h1,h2,h3{font-family:var(--display);font-weight:500;line-height:1.05;margin:0;color:var(--fern);letter-spacing:-0.01em}
h2{font-size:clamp(34px,4.2vw,54px)} h3{font-size:24px}
em{font-style:italic}
.wrap{max-width:var(--max);margin:0 auto;padding:0 28px}
.label{font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:600;color:var(--lake)}
.btn{display:inline-flex;align-items:center;gap:10px;padding:15px 24px;font-weight:600;font-size:15px;text-decoration:none;border:1.5px solid var(--fern);border-radius:4px;transition:background .15s,color .15s}
.btn--solid{background:var(--fern);color:var(--paper)}.btn--solid:hover{background:var(--fern-deep)}
.btn--line{color:var(--fern);background:transparent}.btn--line:hover{background:var(--fern);color:var(--paper)}
.btn--sand{background:var(--sand);border-color:var(--sand);color:var(--fern)}.btn--sand:hover{background:#CFAA86}
:focus-visible{outline:3px solid var(--sand);outline-offset:3px}
section{padding:96px 0}

/* masthead */
.topbar{background:var(--fern);color:var(--euc);font-size:12.5px;letter-spacing:.06em;text-transform:uppercase}
.topbar .wrap{display:flex;justify-content:space-between;gap:20px;height:36px;align-items:center}
.topbar a{text-decoration:none}.topbar span+span::before{content:"·";margin:0 10px;opacity:.5}
.nav{background:var(--paper);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:50}
.nav .wrap{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:84px}
.wordmark{text-decoration:none;text-align:center;font-family:var(--display);color:var(--fern);line-height:1}
.wordmark b{display:block;font-weight:600;font-size:26px;letter-spacing:.08em}
.wordmark small{display:block;font-family:var(--body);font-size:10px;letter-spacing:.3em;text-transform:uppercase;margin-top:5px;color:var(--lake)}
.nav__links{display:flex;gap:26px;list-style:none;margin:0;padding:0;font-size:14px;font-weight:600;letter-spacing:.02em}
.nav__links a{text-decoration:none}.nav__links a:hover{color:var(--lake)}
.nav__right{display:flex;justify-content:flex-end;gap:12px;align-items:center}
.nav__right .btn{padding:11px 18px;font-size:13.5px}
.nav__toggle{display:none;background:none;border:1.5px solid var(--line);border-radius:4px;padding:8px 12px;font:inherit;font-weight:600}

/* hero: journal-first */
.hero{padding:72px 0 80px;background:var(--euc-light)}
.hero .wrap{display:grid;grid-template-columns:1.1fr .9fr;gap:64px;align-items:stretch}
.hero__intro{display:flex;flex-direction:column;justify-content:center}
.hero h1{font-size:clamp(46px,6.2vw,86px);margin:20px 0 26px;font-weight:400}
.hero h1 em{color:var(--lake)}
.hero__lede{font-size:19px;color:var(--muted);max-width:520px;margin-bottom:36px}
.hero__actions{display:flex;gap:14px;flex-wrap:wrap}
.issue{background:var(--paper);border:1px solid var(--line);padding:36px;display:flex;flex-direction:column;position:relative;box-shadow:0 30px 60px -40px rgba(34,55,46,.5)}
.issue::before{content:"";position:absolute;inset:10px;border:1px solid var(--line);pointer-events:none}
.issue__head{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid var(--fern);padding-bottom:12px;margin-bottom:22px}
.issue__head .label{color:var(--fern)}
.issue__date{font-family:var(--display);font-style:italic;font-size:17px;color:var(--muted)}
.issue h2{font-size:clamp(26px,2.6vw,34px);margin-bottom:14px}
.issue h2 a{text-decoration:none}.issue h2 a:hover{color:var(--lake)}
.issue p{color:var(--muted);font-size:16px;margin-bottom:22px}
.issue__foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--muted);padding-top:18px;border-top:1px solid var(--line)}
.issue__foot a{font-weight:600;color:var(--fern);text-decoration:none}
.issue__cadence{position:absolute;top:-16px;right:28px;background:var(--sand);color:var(--fern);font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;padding:7px 12px}

/* departments */
.depts{padding:0;background:var(--euc-light)}
.depts .wrap{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--line)}
.dept{padding:36px 28px 40px;border-right:1px solid var(--line);text-decoration:none;transition:background .15s}
.dept:last-child{border-right:0}.dept:hover{background:var(--euc)}
.dept h3{font-size:30px;font-style:italic;font-weight:400;margin:8px 0 10px}
.dept p{font-size:14.5px;color:var(--muted)}

/* care */
.care{background:var(--paper)}
.care__head{max-width:720px;margin-bottom:56px}
.care__head p{font-size:18px;color:var(--muted);margin-top:18px}
.care__grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.panel{padding:40px 34px 44px;border-radius:0 0 160px 0;min-height:460px;display:flex;flex-direction:column}
.panel--medical{background:var(--euc)}.panel--surgical{background:var(--lake-light)}.panel--cosmetic{background:var(--sand-light)}
.panel .label{color:var(--fern);opacity:.7}
.panel h3{font-size:40px;font-style:italic;font-weight:400;margin:10px 0 16px}
.panel p{font-size:15px;color:var(--muted);margin-bottom:22px}
.panel ul{list-style:none;margin:0 0 26px;padding:0;columns:2;column-gap:18px;font-size:14.5px}
.panel li{padding:5px 0;break-inside:avoid;border-bottom:1px solid rgba(34,55,46,.12)}
.panel a.more{margin-top:auto;font-weight:700;font-size:14px;text-decoration:none;color:var(--fern)}

/* providers with arches */
.people{background:var(--fern);color:var(--euc)}
.people h2{color:var(--paper)}
.people .label{color:var(--sand)}
.people__head{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:56px;flex-wrap:wrap}
.people__head p{max-width:460px;color:rgba(237,242,235,.75);font-size:17px}
.people__grid{display:grid;grid-template-columns:repeat(3,1fr);gap:40px}
.person{display:grid;grid-template-columns:150px 1fr;gap:24px;align-items:start}
.arch{width:150px;aspect-ratio:3/4;border-radius:75px 75px 6px 6px;background:linear-gradient(180deg,var(--sand),#B99274);position:relative;overflow:hidden;display:grid;place-items:center;font-family:var(--display);font-size:40px;color:var(--fern)}
.arch img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.person h3{color:var(--paper);font-size:24px;margin-bottom:4px}
.person .role{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--sand);font-weight:600;margin-bottom:12px}
.person p{font-size:14.5px;color:rgba(237,242,235,.8)}

/* history timeline (a real sequence, so dates lead) */
.history{background:var(--paper)}
.history .wrap{display:grid;grid-template-columns:.8fr 1.2fr;gap:64px}
.history__lede{font-size:18px;color:var(--muted);margin-top:18px}
.timeline{list-style:none;margin:0;padding:0;border-left:1px solid var(--line)}
.timeline li{display:grid;grid-template-columns:110px 1fr;gap:20px;padding:0 0 32px 28px;position:relative}
.timeline li::before{content:"";position:absolute;left:-5px;top:12px;width:9px;height:9px;border-radius:50%;background:var(--lake)}
.timeline b{font-family:var(--display);font-weight:500;font-size:28px;color:var(--fern);line-height:1}
.timeline span{font-size:15.5px;color:var(--muted);padding-top:6px}
.pull{margin:48px 0 0;padding:0;font-family:var(--display);font-style:italic;font-size:clamp(22px,2.2vw,28px);line-height:1.35;color:var(--fern)}
.pull cite{display:block;font-family:var(--body);font-style:normal;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--lake);margin-top:14px}

/* spa */
.spa{background:var(--sand-light)}
.spa .wrap{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
.spa__art{aspect-ratio:4/5;border-radius:200px 200px 0 0;background:
  radial-gradient(circle at 30% 25%,rgba(251,250,247,.9),transparent 40%),
  radial-gradient(circle at 70% 80%,rgba(92,122,137,.35),transparent 50%),
  linear-gradient(180deg,#E9D6C2,#C9A98B)}
.spa h2{margin:10px 0 18px}
.spa p.lede{color:var(--muted);font-size:17px;margin-bottom:26px}
.menu{list-style:none;margin:0 0 32px;padding:0;border-top:1px solid rgba(34,55,46,.2)}
.menu li{display:flex;justify-content:space-between;gap:16px;padding:11px 0;border-bottom:1px solid rgba(34,55,46,.2);font-size:15px}
.menu li span:last-child{color:var(--muted);font-style:italic;font-family:var(--display);font-size:15px}

/* journal listing */
.journal{background:var(--paper)}
.journal__head{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:48px;flex-wrap:wrap}
.journal__head p{max-width:520px;color:var(--muted);font-size:17px}
.post-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border-top:1px solid var(--line)}
.post-card{border-bottom:1px solid var(--line);border-right:1px solid var(--line)}
.post-card:nth-child(3n){border-right:0}
.post-card__link{display:flex;flex-direction:column;height:100%;padding:30px 28px 32px;text-decoration:none;transition:background .15s}
.post-card__link:hover{background:var(--euc-light)}
.post-card__meta{display:flex;gap:12px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:16px}
.post-card__cat{color:var(--lake);font-weight:700}
.post-card__title{font-size:24px;line-height:1.15;margin-bottom:12px;font-weight:500}
.post-card__dek{font-size:15px;color:var(--muted);margin-bottom:20px}
.post-card__more{margin-top:auto;font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--fern)}
.post-card.is-latest .post-card__title{font-style:italic}
.cadence{margin-top:32px;display:inline-flex;gap:12px;align-items:center;font-size:14px;color:var(--fern);background:var(--euc);padding:12px 18px}
.cadence b{font-family:var(--display);font-size:18px;font-weight:500}
.post-empty{padding:40px 0;color:var(--muted);grid-column:1/-1}

/* visit */
.visit{background:var(--euc-light)}
.visit .wrap{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:start}
.visit dl{margin:28px 0 0;display:grid;grid-template-columns:110px 1fr;gap:16px 20px;font-size:15px}
.visit dt{font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:var(--lake);padding-top:4px}
.visit dd{margin:0}
.hours{border-collapse:collapse;font-size:14.5px}.hours td{padding:2px 16px 2px 0}.hours td:first-child{color:var(--muted);font-weight:600;font-size:12px;letter-spacing:.06em;text-transform:uppercase}
.visit small{display:block;color:var(--muted);font-size:12.5px;margin-top:8px}
.form{background:var(--paper);border:1px solid var(--line);padding:36px}
.form h3{margin-bottom:6px}.form>p{font-size:14.5px;color:var(--muted);margin-bottom:22px}
.form label{display:block;font-size:12px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;margin-bottom:6px;color:var(--fern)}
.form input,.form select,.form textarea{width:100%;padding:12px 14px;border:1px solid var(--line);border-radius:4px;font:inherit;font-size:15px;background:#fff;margin-bottom:16px}
.form .row{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}
.form small{display:block;color:var(--muted);font-size:12px;margin-top:12px}

/* footer */
footer{background:var(--fern);color:rgba(237,242,235,.75);padding:64px 0 32px;font-size:14px}
footer .grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:32px}
footer .wordmark{text-align:left;color:var(--paper)}footer .wordmark small{color:var(--sand)}
footer h4{color:var(--paper);font-size:12px;letter-spacing:.14em;text-transform:uppercase;margin:0 0 14px}
footer ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
footer a{text-decoration:none}footer a:hover{color:#fff}
.foot-bottom{margin-top:44px;padding-top:20px;border-top:1px solid rgba(237,242,235,.15);font-size:12px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;color:rgba(237,242,235,.5)}

/* journal + post pages */
.page-head{padding:72px 0 48px;background:var(--euc-light);text-align:center}
.page-head h1{font-size:clamp(40px,5.5vw,72px);font-weight:400;margin-top:14px}
.page-head h1 em{color:var(--lake)}
.page-head p{color:var(--muted);font-size:17px;max-width:600px;margin:18px auto 0}
.post{max-width:740px;margin:0 auto;padding:72px 28px 110px}
.post__meta{display:flex;justify-content:center;gap:16px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:22px;flex-wrap:wrap}
.post__title{font-size:clamp(36px,5vw,60px);font-weight:400;text-align:center;margin-bottom:22px}
.post__dek{font-size:21px;color:var(--muted);text-align:center;line-height:1.5;font-style:italic;font-family:var(--display)}
.post__body{margin-top:48px;font-size:18.5px;line-height:1.75}
.post__body p{margin-bottom:26px}
.post__body p:first-child::first-letter{font-family:var(--display);font-size:3.6em;float:left;line-height:.8;margin:8px 12px 0 0;color:var(--lake)}
.post__foot{margin-top:64px;padding-top:36px;border-top:1px solid var(--line)}
.post__note{font-size:14px;color:var(--muted);padding:18px 20px;background:var(--euc-light);margin-bottom:44px}
.post__more-title{font-size:28px;margin-bottom:22px}
.post-grid--compact{grid-template-columns:1fr}
.post-grid--compact .post-card{border-right:0}
.post-grid--compact .post-card__dek{display:none}

.concept{position:fixed;left:16px;bottom:16px;z-index:60;font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;background:var(--sand);color:var(--fern);padding:9px 13px;text-decoration:none;opacity:.9}
.concept:hover{opacity:1}

@media (prefers-reduced-motion:no-preference){
  .issue{animation:rise .7s ease both .15s}
  @keyframes rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
}
@media (max-width:1000px){
  .hero .wrap,.history .wrap,.spa .wrap,.visit .wrap{grid-template-columns:1fr}
  .care__grid,.people__grid,.post-grid{grid-template-columns:1fr 1fr}
  .post-card:nth-child(3n){border-right:1px solid var(--line)}.post-card:nth-child(2n){border-right:0}
  footer .grid{grid-template-columns:1fr 1fr}
  .nav .wrap{grid-template-columns:auto 1fr auto}
  .nav__links{display:none}.nav__toggle{display:block}
  .nav.is-open .nav__links{display:flex;position:absolute;top:84px;left:0;right:0;background:var(--paper);flex-direction:column;padding:20px 28px;border-bottom:1px solid var(--line)}
  .topbar .wrap span:nth-child(n+3){display:none}
}
@media (max-width:640px){
  section{padding:64px 0}
  .care__grid,.people__grid,.post-grid,footer .grid,.depts .wrap{grid-template-columns:1fr}
  .post-card{border-right:0!important}
  .dept{border-right:0;border-bottom:1px solid var(--line)}
  .person{grid-template-columns:1fr}.panel{min-height:0;border-radius:0 0 100px 0}
  .panel ul{columns:1}.form .row{grid-template-columns:1fr}
  .timeline li{grid-template-columns:1fr}
}
```
