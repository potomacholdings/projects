// Draws the pages from projects.js. You shouldn't need to edit this file.
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeUrl = u => (/^https?:\/\//i.test(u || "") ? esc(u) : "");
const el = id => document.getElementById(id);
const page = p => `project.html?p=${encodeURIComponent(p.id)}`;
const meta = p => [p.status, p.year].filter(Boolean).map(esc).join(", ");
const accent = p => (/^#[0-9a-f]{6}$/i.test(p.accent || "") ? ` style="--accent:${p.accent}"` : "");
const shot = (i, p) => `<img src="${esc(i.src)}" alt="${esc(i.caption || p.name)}">`;

function home() {
  document.title = SITE.title;
  el("head").innerHTML = `<div class="home-head"><h1>${esc(SITE.title)}</h1><p>${esc(SITE.intro)}</p></div>`;
  const [first, ...rest] = PROJECTS;
  if (!first) { el("main").innerHTML = "<p>No projects yet.</p>"; return; }
  el("main").innerHTML = `<section class="lead"${accent(first)}>
      <div><h2>${esc(first.name)}</h2><p class="meta">${meta(first)}</p>
        <p class="summary">${esc(first.summary)}</p><div class="actions">${safeUrl(first.url)
          ? `<a class="btn" href="${safeUrl(first.url)}">Open ${esc(first.name)}</a><a href="${page(first)}">About ${esc(first.name)}</a>`
          : `<a class="btn" href="${page(first)}">See ${esc(first.name)}</a>`}</div></div>
      ${first.images?.[0] ? `<a class="pic" href="${page(first)}">${shot(first.images[0], first)}</a>` : ""}
    </section>` + rest.map(p => `<a class="row" href="${page(p)}">
      ${p.images?.[0] ? shot(p.images[0], p) : "<span></span>"}
      <div><h3>${esc(p.name)}</h3><p>${esc(p.summary)}</p></div><span class="meta">${meta(p)}</span></a>`).join("");
}

function project() {
  el("head").innerHTML = `<a class="back" href="index.html">← All projects</a>`;
  const p = PROJECTS.find(x => x.id === new URLSearchParams(location.search).get("p"));
  if (!p) { el("main").innerHTML = "<h1>Project not found</h1><p>It may have been renamed or removed.</p>"; return; }
  document.title = p.name;
  document.querySelector('meta[name="description"]').content = p.summary;
  const url = safeUrl(p.url), code = safeUrl(p.code);
  el("main").innerHTML = `<article class="project"${accent(p)}>
    <h1>${esc(p.name)}</h1><p class="meta">${meta(p)}</p><p class="summary">${esc(p.summary)}</p>
    ${url || code ? `<div class="actions">${url ? `<a class="btn" href="${url}">Open ${esc(p.name)}</a>` : ""}${code ? `<a href="${code}">Source code</a>` : ""}</div>` : ""}
    <div class="shots">${(p.images || []).map(i => `<figure>${shot(i, p)}<figcaption>${esc(i.caption)}</figcaption></figure>`).join("")}</div>
    <div class="body"><div class="about">${(p.about || []).map(t => `<p>${esc(t)}</p>`).join("")}</div>
      <div>${p.features?.length ? `<h2>What it does</h2><ul>${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
        ${p.builtWith ? `<h2>Built with</h2><p>${esc(p.builtWith)}</p>` : ""}</div></div>
    ${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}</article>`;
}

document.body.dataset.page === "home" ? home() : project();
el("foot").innerHTML = [
  ...(SITE.links || []).filter(l => safeUrl(l.url)).map(l => `<a href="${safeUrl(l.url)}">${esc(l.label)}</a>`),
  SITE.email ? `<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>` : "",
].join("");
