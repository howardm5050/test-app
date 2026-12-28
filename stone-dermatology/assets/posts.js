/* Shared content feed renderer. Both design options read /content/posts.json.
   In production this file would be replaced by the CMS or static-site build. */
(function () {
  const fmt = (iso) => {
    const d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };
  const fmtShort = (iso) => {
    const d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  async function load() {
    const res = await fetch('/content/posts.json', { cache: 'no-store' });
    const posts = await res.json();
    posts.sort((a, b) => (a.date < b.date ? 1 : -1));
    return posts;
  }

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

  async function renderList(selector, limit) {
    const el = document.querySelector(selector);
    if (!el) return;
    try {
      const posts = await load();
      const slice = limit ? posts.slice(0, limit) : posts;
      el.innerHTML = slice.map(card).join('');
      document.querySelectorAll('[data-latest-date]').forEach((n) => (n.textContent = fmt(posts[0].date)));
      document.querySelectorAll('[data-latest-title]').forEach((n) => (n.textContent = posts[0].title));
      document.querySelectorAll('[data-latest-link]').forEach((n) => (n.href = 'post.html?p=' + encodeURIComponent(posts[0].slug)));
      document.querySelectorAll('[data-post-count]').forEach((n) => (n.textContent = posts.length));
    } catch (e) {
      el.innerHTML = '<p class="post-empty">Posts load from /content/posts.json. Open this site through a web server or the Netlify deploy to see them.</p>';
    }
  }

  async function renderPost(selector) {
    const el = document.querySelector(selector);
    if (!el) return;
    const slug = new URLSearchParams(location.search).get('p');
    try {
      const posts = await load();
      const p = posts.find((x) => x.slug === slug) || posts[0];
      document.title = p.title + ' · Stone Dermatology';
      const others = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
      el.innerHTML = `
        <header class="post__head">
          <div class="post__meta"><span class="post-card__cat">${esc(p.category)}</span><time datetime="${p.date}">${fmt(p.date)}</time><span>${p.readMinutes} min read</span></div>
          <h1 class="post__title">${esc(p.title)}</h1>
          <p class="post__dek">${esc(p.dek)}</p>
        </header>
        <div class="post__body">${p.body.map((para) => `<p>${esc(para)}</p>`).join('')}</div>
        <footer class="post__foot">
          <p class="post__note">This article is general information from ${esc(p.author)} and is not a substitute for an examination. Call <a href="tel:+15866853285">(586) 685-3285</a> to schedule.</p>
          <h2 class="post__more-title">More from the practice</h2>
          <div class="post-grid post-grid--compact">${others.map(card).join('')}</div>
        </footer>`;
    } catch (e) {
      el.innerHTML = '<p class="post-empty">This post loads from /content/posts.json. Open the site through a web server or the Netlify deploy.</p>';
    }
  }

  window.StonePosts = { renderList, renderPost };
})();
