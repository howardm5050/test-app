# Layouts

## Option A nav + footer — `stone-dermatology/option-a/index.html`
```html
<header class="nav" id="nav">
  <div class="wrap">
    <a class="logo" href="index.html"><span class="logo__mark" aria-hidden="true"></span>Stone Dermatology</a>
    <nav aria-label="Primary">
      <ul class="nav__links">
        <li><a href="#medical">Medical</a></li>
        <li><a href="#surgical">Surgical</a></li>
        <li><a href="#spa">Cosmetic &amp; Spa</a></li>
        <li><a href="#team">Providers</a></li>
        <li><a href="#story">About</a></li>
        <li><a href="journal.html">Journal</a></li>
        <li><a href="#visit">Visit</a></li>
      </ul>
    </nav>
    <div class="nav__cta">
      <a class="nav__phone" href="tel:+15866853285">(586) 685-3285</a>
      <a class="btn btn--primary" href="#visit">Request an appointment</a>
      <button class="nav__toggle" aria-label="Menu" onclick="document.getElementById('nav').classList.toggle('is-open')">Menu</button>
    </div>
  </div>
</header>
<footer>
  <div class="wrap">
    <div>
      <a class="logo" href="index.html"><span class="logo__mark" aria-hidden="true"></span>Stone Dermatology</a>
      <p style="margin-top:14px;max-width:320px">Medical, surgical and cosmetic dermatology in Sterling Heights, Michigan. Family-owned since 1956.</p>
    </div>
    <div><h4>Care</h4><ul><li><a href="#medical">Medical dermatology</a></li><li><a href="#surgical">Surgical dermatology</a></li><li><a href="#spa">Esthetic Spa</a></li><li><a href="#check">Skin cancer screening</a></li></ul></div>
    <div><h4>Patients</h4><ul><li><a href="#visit">Request an appointment</a></li><li><a href="#visit">Insurance</a></li><li><a href="#">Patient portal</a></li><li><a href="#">New patient forms</a></li><li><a href="#">Skin care products</a></li></ul></div>
    <div><h4>Contact</h4><ul><li>14460 Lakeside Circle, Suite 100</li><li>Sterling Heights, MI 48313</li><li><a href="tel:+15866853285">(586) 685-3285</a></li><li><a href="mailto:stone.derm@gmail.com">stone.derm@gmail.com</a></li><li><a href="journal.html">Journal</a></li></ul></div>
  </div>
  <div class="wrap"><div class="foot-bottom" style="grid-column:1/-1"><span>© 2026 Stone Dermatology</span><span>Privacy · Accessibility · Notice of privacy practices</span></div></div>
</footer>
```

## Option B topbar + nav + footer — `stone-dermatology/option-b/index.html`
```html
<div class="topbar"><div class="wrap"><div><span>Sterling Heights, Michigan</span><span>Family practice since 1956</span><span>Same-day appointments usually available</span></div><a href="tel:+15866853285">(586) 685-3285</a></div></div>
<header class="nav" id="nav"><div class="wrap">
  <nav aria-label="Primary"><ul class="nav__links"><li><a href="index.html#care">Care</a></li><li><a href="index.html#people">Providers</a></li><li><a href="index.html#spa">Spa</a></li><li><a href="journal.html">Journal</a></li><li><a href="index.html#visit">Visit</a></li></ul></nav>
  <a class="wordmark" href="index.html"><b>STONE</b><small>Dermatology</small></a>
  <div class="nav__right"><a class="btn btn--solid" href="index.html#visit">Request an appointment</a><button class="nav__toggle" aria-label="Menu" onclick="document.getElementById('nav').classList.toggle('is-open')">Menu</button></div>
</div></header>
<footer><div class="wrap"><div class="grid">
  <div><a class="wordmark" href="index.html"><b>STONE</b><small>Dermatology</small></a><p style="margin-top:16px;max-width:320px">Medical, surgical and cosmetic dermatology in Sterling Heights, Michigan. A family practice since 1956.</p></div>
  <div><h4>Care</h4><ul><li><a href="index.html#care">Medical dermatology</a></li><li><a href="index.html#care">Surgical dermatology</a></li><li><a href="index.html#spa">Cosmetic &amp; Esthetic Spa</a></li><li><a href="journal.html">Journal</a></li></ul></div>
  <div><h4>Patients</h4><ul><li><a href="index.html#visit">Request an appointment</a></li><li><a href="index.html#visit">Insurance &amp; first visit</a></li><li><a href="#">Patient portal</a></li><li><a href="#">New patient forms</a></li><li><a href="#">Skin care products</a></li></ul></div>
  <div><h4>Office</h4><ul><li>14460 Lakeside Circle, Suite 100</li><li>Sterling Heights, MI 48313</li><li><a href="tel:+15866853285">(586) 685-3285</a> · Fax (586) 685-3286</li><li><a href="mailto:stone.derm@gmail.com">stone.derm@gmail.com</a></li></ul></div>
</div><div class="foot-bottom"><span>© 2026 Stone Dermatology</span><span>Privacy · Accessibility · Notice of privacy practices</span></div></div></footer>
```
