# Components — Stone Dermatology redesign concepts

Framework: none. Static HTML + vanilla CSS, one stylesheet per design option. Shared JS renders posts from `stone-dermatology/content/posts.json`.

## Buttons (Option A) — `stone-dermatology/option-a/styles.css`
```css
.btn{display:inline-flex;align-items:center;gap:8px;padding:14px 22px;border-radius:999px;font-weight:600;font-size:15px;text-decoration:none;border:1.5px solid transparent;transition:transform .15s,background .15s,color .15s}
.btn:active{transform:translateY(1px)}
.btn--primary{background:var(--teal);color:#fff}.btn--primary:hover{background:var(--teal-deep)}
.btn--ghost{border-color:var(--ink);color:var(--ink);background:transparent}.btn--ghost:hover{background:var(--ink);color:#fff}
.btn--light{background:#fff;color:var(--ink)}.btn--light:hover{background:var(--teal-soft)}
```
## Buttons (Option B) — `stone-dermatology/option-b/styles.css`
```css
.btn{display:inline-flex;align-items:center;gap:10px;padding:15px 24px;font-weight:600;font-size:15px;text-decoration:none;border:1.5px solid var(--fern);border-radius:4px;transition:background .15s,color .15s}
.btn--solid{background:var(--fern);color:var(--paper)}.btn--solid:hover{background:var(--fern-deep)}
.btn--line{color:var(--fern);background:transparent}.btn--line:hover{background:var(--fern);color:var(--paper)}
.btn--sand{background:var(--sand);border-color:var(--sand);color:var(--fern)}.btn--sand:hover{background:#CFAA86}
```
## Post card (shared markup from `stone-dermatology/assets/posts.js`)
```js
  function card(p, i) {
    return `<article class="post-card${i === 0 ? ' is-latest' : ''}">
      <a class="post-card__link" href="post.html?p=${encodeURIComponent(p.slug)}">
        <div class="post-card__meta"><span class="post-card__cat">${esc(p.category)}</span><time datetime="${p.date}">${fmtShort(p.date)}</time><span class="post-card__read">${p.readMinutes} min</span></div>
        <h3 class="post-card__title">${esc(p.title)}</h3>
        <p class="post-card__dek">${esc(p.dek)}</p>
        <span class="post-card__more">Read the post</span>
      </a>
    </article>`;
  }
```
## Appointment form (Netlify Forms) — markup used in both options
```html
    <form class="form" name="appointment" method="POST" data-netlify="true" netlify-honeypot="company">
      <input type="hidden" name="form-name" value="appointment">
      <p style="display:none"><label>Company<input name="company"></label></p>
      <h3>Request an appointment</h3>
      <p>We will call you within one business day to confirm a time. For urgent concerns, call the office.</p>
      <div class="row">
        <div><label for="fn">First name</label><input id="fn" name="first" required></div>
        <div><label for="ln">Last name</label><input id="ln" name="last" required></div>
      </div>
      <label for="ph">Phone</label><input id="ph" name="phone" type="tel" required>
      <label for="rs">Reason for visit</label>
      <select id="rs" name="reason"><option>Skin check / mole</option><option>Acne</option><option>Rash or eczema</option><option>Psoriasis</option><option>Cosmetic consultation</option><option>Other</option></select>
      <label for="nt">Anything we should know?</label><textarea id="nt" name="notes" rows="3"></textarea>
      <button class="btn btn--primary" type="submit">Send request</button>
      <small>Please do not include medical details beyond what is needed to schedule. This form is not for emergencies.</small>
    </form>
```
