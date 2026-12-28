"use strict";

const site = window.portfolio;
const homeTitle = document.title;
const main = document.querySelector("#main");
const modal = document.querySelector("#modal");
const nav = document.querySelector("#nav");
const theme = document.querySelector(".theme-button");
const menu = document.querySelector(".menu-button");
const esc = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
function date(value) {
  const options = { year: "numeric", timeZone: "UTC" };
  if (value.length >= 7) options.month = "short";
  if (value.length === 10) options.day = "numeric";
  const label = new Intl.DateTimeFormat("en-US", options).format(new Date(value));
  return `<time datetime="${esc(value)}">${label}</time>`;
}
const paths = {
  orcid: '<circle cx="12" cy="12" r="10"/><circle cx="8" cy="8" r="1" fill="currentColor" stroke="none"/><path d="M8 11v5m3-8h2a4 4 0 0 1 0 8h-2Z"/>',
  moon: '<path d="M20.8 13.1A9 9 0 1 1 10.9 3.2a7 7 0 0 0 9.9 9.9Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  email: '<rect width="20" height="15" x="2" y="4.5" rx="2.5"/><path d="m3 6 7.8 6a2 2 0 0 0 2.4 0L21 6"/>',
  file: '<path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM13 2v6h6M8 12h7m-7 4h5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/>',
  scholar: '<path d="M2 9l10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6m4-2v7"/>'
};
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[key]}</svg>`;
const external = (url, label) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;

function bio() {
  const mailto = address => `<a href="mailto:${esc(address)}">${esc(address)}</a>`;
  const links = {
    division: external(site.division.url, esc(site.division.label)),
    email: mailto(site.email),
    nyuEmail: mailto(site.nyuEmail)
  };
  const text = site.introduction.map(p => {
    const html = esc(p)
      .replace(/\*([^*\n]+)\*/g, "<em>$1</em>")
      .replace(/\{(division|email|nyuEmail)\}/g, (_, key) => links[key]);
    return `<p>${html}</p>`;
  }).join("");
  return `<section class="hero ${!site.artwork ? "no-art" : ""}" aria-labelledby="name">
    <div class="bio">
      <h1 id="name">${esc(site.name)}</h1>
      ${text}
      <div class="contact">
        ${site.email ? `<button type="button" data-email>${icon("email")}Email</button>` : ""}
        ${site.orcid ? external("https://orcid.org/" + site.orcid, icon("orcid") + "ORCID") : ""}
        ${site.scholar ? external(site.scholar, icon("scholar") + "Google Scholar") : ""}
        <a href="#cv" data-cv>${icon("file")}CV</a>
        ${site.github ? external(site.github, "GitHub") : ""}
      </div>
    </div>
    ${site.artwork ? `<img class="portrait" src="${esc(site.artwork)}" alt="Portrait of ${esc(site.name)}" fetchpriority="high">` : ""}
  </section>`;
}

function englishCitation(p) {
  const authors = p.authors.map((name, i) => {
    // Invert only the first author, leaving subsequent names in reading order.
    const display = i === 0 ? name.replace(/^(.+) (\S+)$/, "$2, $1") : name;
    const author = name === site.name ? `<strong>${esc(display)}</strong>` : esc(display);
    return i > 0 && i === p.authors.length - 1 ? "and " + author : author;
  });
  const title = esc(p.title) + (/[.!?]$/.test(p.title) ? "" : ".");
  const article = p.url ? external(p.url, title) : title;
  const volume = p.volume ? " " + esc(p.volume) : "";
  const issue = p.number ? `(${esc(p.number)})` : "";
  const pages = p.pages ? (volume || issue ? ":" : " ") + esc(p.pages) : "";
  const note = p.note ? ` (${esc(p.note)})` : "";
  return `${authors.join(", ")}. ${esc(p.year)}. “${article}” <em>${esc(p.venue)}</em>${volume}${issue}${pages}${note}.`;
}

function chineseCitation(p) {
  const issue = p.number ? `(${p.number})` : "";
  const pages = p.pages ? `: ${p.pages}` : "";
  return `${p.authors.join(", ")}. ${p.title}[J]. ${p.venue}, ${p.year}${issue}${pages}.`;
}

function papers(list, showYear = false) {
  return list.map((p, index) => {
    const citation = p.lang === "zh-CN"
      ? `<p class="chinese-citation" lang="zh-CN">${esc(chineseCitation(p))}</p>`
      : `<p>${englishCitation(p)}</p>`;
    const firstOfYear = index === 0 || p.year !== list[index - 1].year;
    const year = showYear && firstOfYear
      ? `<time class="year" aria-hidden="true" datetime="${esc(p.year)}">${esc(p.year)}</time>` : "";
    return `<article id="${esc(p.id)}" class="paper">${year}${citation}</article>`;
  }).join("");
}

function mediaImage(item) {
  if (!item.image) return "";
  const fallback = item.fallbackImage
    ? `data-fallback="${esc(item.fallbackImage)}" data-fallback-alt="${esc(item.fallbackAlt || "")}"`
    : 'loading="lazy"';
  return `<img class="media-image${item.banner ? " media-banner" : ""}" src="${esc(item.image)}"
    alt="${esc(item.imageAlt || "")}" ${fallback}>`;
}

// Catch image errors even when switching between pages or loading from cache.
main.addEventListener("error", ({ target }) => {
  if (!target.matches("img.media-image")) return;
  const { fallback, fallbackAlt } = target.dataset;
  if (!fallback) {
    target.remove();
    return;
  }
  delete target.dataset.fallback;
  target.classList.remove("media-banner");
  target.alt = fallbackAlt;
  target.src = fallback;
}, true);

function mediaList(items) {
  return items.map(item => `<a class="media-row" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">
    ${mediaImage(item)}
    <span class="media-copy">
      ${date(item.date)}
      <span class="media-title">${esc(item.title)}</span>
      <span class="meta">${esc(item.source)}${item.language === "zh-CN" ? " · In Chinese" : ""}</span>
    </span>
  </a>`).join("");
}

function section(heading, link, label, content) {
  return content ? `<section class="section">
    <div class="section-top"><h2>${heading}</h2><a href="#${link}">${label}</a></div>${content}
  </section>` : "";
}

function about() {
  return bio()
    + section("Selected publications", "research", "View all research", papers(site.research.filter(p => p.featured)))
    + section("In the media", "media", "View all media", mediaList(site.media.slice(0, 2)));
}

function research() {
  return `<div class="page"><h1>Research</h1>
    <section class="research-list" aria-label="Papers">${papers(site.research, true)}</section></div>`;
}

function media() {
  return `<div class="page"><h1>Media</h1><div class="media-list">${mediaList(site.media)}</div></div>`;
}

function cv() {
  return `<section class="cv-view" aria-labelledby="cv-heading">
    <h1 id="cv-heading" class="sr-only">Curriculum vitae</h1>
    <a class="cv-download" href="${esc(site.cvFile)}" download="Minghao-Tang-CV.pdf">${icon("file")}Download CV (PDF)</a>
    <div class="cv-pages" aria-busy="true"></div>
  </section>`;
}

let cvSession;
async function showCV(container) {
  // A page opened from disk can't fetch a local PDF as a web module.
  const embedPDF = () => {
    container.innerHTML = `<object class="cv-embed" type="application/pdf"
      data="${esc(site.cvFile)}#toolbar=0&amp;navpanes=0&amp;view=FitH" aria-label="Curriculum vitae">
      This browser cannot preview the PDF. Use the download button above to read the CV.
    </object>`;
    container.setAttribute("aria-busy", "false");
  };
  if (location.protocol === "file:") return embedPDF();
  cvSession = new AbortController();
  const { signal } = cvSession;
  try {
    const { renderCV } = await import("./cv-view.js");
    if (!signal.aborted) await renderCV(container, site.cvFile, signal);
  } catch (error) {
    if (!signal.aborted) {
      console.warn("Using the browser’s PDF viewer.", error);
      embedPDF();
    }
  }
}

function showEmail() {
  modal.innerHTML = `<div class="section-top">
    <h2 id="modal-title">Email</h2>
    <button class="icon-button" data-close aria-label="Close">${icon("close")}</button></div>
    <a class="address" href="mailto:${esc(site.email)}">${esc(site.email)}</a>
    <div class="actions">
      <button data-copy aria-live="polite">${icon("copy")}Copy email</button>
    </div>`;
  modal.querySelector("[data-copy]").onclick = async function () {
    try {
      await navigator.clipboard.writeText(site.email);
      this.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(modal.querySelector(".address"));
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      this.textContent = "Selected for copying";
    }
  };
  modal.showModal();
}

function setMenu(open) {
  nav.classList.toggle("visible", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.innerHTML = icon(open ? "close" : "menu");
}

function render(focus = true) {
  const [page] = location.hash.slice(1).split("/");
  if (page === "main") {
    main.focus();
    return;
  }
  if (modal.open) modal.close();
  cvSession?.abort();
  cvSession = undefined;
  setMenu(false);
  const views = { about, research, media, cv };
  const route = page === "notes" ? "media" : Object.hasOwn(views, page) ? page : "about";
  if (page === "notes") history.replaceState(null, "", "#media");
  if (page === "research" && location.hash !== "#research") history.replaceState(null, "", "#research");
  document.body.classList.toggle("cv-open", route === "cv");
  main.innerHTML = views[route]();
  if (route === "cv") showCV(main.querySelector(".cv-pages"));
  const image = main.querySelector(".hero img");
  if (image) {
    const hide = () => { image.closest(".hero").classList.add("no-art"); image.remove(); };
    image.onerror = hide;
    if (image.complete && !image.naturalWidth) hide();
  }
  for (const a of nav.querySelectorAll("a")) {
    if (a.hash === "#" + route) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  document.title = route === "about" ? homeTitle : main.querySelector("h1").textContent + " · " + site.name;
  if (focus) {
    window.scrollTo(0, 0);
    main.focus({preventScroll: true});
  }
}

function updateTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  theme.innerHTML = icon(dark ? "sun" : "moon");
  theme.title = "Switch to " + (dark ? "light" : "dark") + " mode";
  theme.setAttribute("aria-label", theme.title);
  document.querySelector('meta[name="theme-color"]').content = dark ? "#101927" : "#ffffff";
}

theme.onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("portfolio-theme", root.dataset.theme); } catch {}
  updateTheme();
};
menu.onclick = () => setMenu(!nav.classList.contains("visible"));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && nav.classList.contains("visible")) { setMenu(false); menu.focus(); }
});
document.addEventListener("click", e => {
  if (nav.classList.contains("visible") && !e.composedPath().includes(menu)) setMenu(false);
  const el = e.target.closest("button, a");
  if (!el) return;
  if (el.matches(".skip-link")) { e.preventDefault(); main.focus(); }
  if (el.matches("[data-email]")) showEmail();
  if (el.matches("[data-close]")) modal.close();
});
modal.onclick = e => {
  if (e.target !== modal) return;
  const b = modal.getBoundingClientRect();
  if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) modal.close();
};
document.querySelector("#brand-name").textContent = site.name;
if (site.nameZh) document.querySelector(".brand .name-zh").textContent = `（${site.nameZh}）`;
document.querySelector(".footer").innerHTML = `<span>© ${new Date().getFullYear()} ${esc(site.name)}</span>
  ${site.email ? '<button data-email>Email</button>' : ""}`;
window.addEventListener("hashchange", () => render());
updateTheme();
render(false);
