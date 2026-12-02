/*
 * Más allá del tablero — plantilla común para todos los juegos.
 *
 * Cada juego es una carpeta con un index.html que define window.GAME_META
 * y carga uno o varios archivos de mazo que hacen
 *   (window.GAME_DECKS = window.GAME_DECKS || []).push({ id, nombre, cartas: [...] })
 *
 * Rutas (todo en el hash, funciona en GitHub Pages y abriendo el archivo en local):
 *   #/alfabetico            listado por título
 *   #/cronologico           listado por fecha
 *     ?mazo=<id>&era=<id>&q=<texto>   filtros opcionales
 *   #/carta/<id>            ficha de una carta (enlace directo)
 *     ?orden=cronologico    recuerda el orden para «anterior / siguiente»
 */
(function () {
  "use strict";

  const META = window.GAME_META || { titulo: "Cartas", eras: {} };
  const DECKS = window.GAME_DECKS || [];
  const IMAGES_CACHE = window.IMAGES_CACHE || null; // generado por tools/fetch-images.mjs
  const app = document.getElementById("app");

  // ───────────── datos ─────────────
  const CARDS = [];
  const BY_ID = new Map();
  DECKS.forEach(deck => {
    (deck.cartas || []).forEach(c => {
      const card = Object.assign({}, c, { mazo: deck.id, mazoNombre: deck.nombre, mazoColor: deck.color });
      CARDS.push(card);
      if (BY_ID.has(card.id)) console.warn("Id de carta repetido:", card.id);
      BY_ID.set(card.id, card);
    });
  });

  const eraInfo = id => (META.eras && META.eras[id]) || { nombre: id || "", orden: 99 };

  const sortKeyAlpha = c => c.titulo.replace(/["“”'‘’«»]/g, "").trim().toLocaleLowerCase("en");
  const collator = new Intl.Collator("es", { sensitivity: "base", numeric: true });
  const dateKey = c => {
    const f = c.fecha || {};
    return (f.anio || 9999) * 10000 + (f.mes || 0) * 100 + (f.dia || 0);
  };

  const ORDERS = {
    alfabetico: { nombre: "A–Z", cmp: (a, b) => collator.compare(sortKeyAlpha(a), sortKeyAlpha(b)) },
    cronologico: { nombre: "Cronológico", cmp: (a, b) => dateKey(a) - dateKey(b) || collator.compare(sortKeyAlpha(a), sortKeyAlpha(b)) },
    juego: { nombre: "Orden del mazo", cmp: (a, b) => collator.compare(a.mazo, b.mazo) || eraInfo(a.era).orden - eraInfo(b.era).orden || (a.n || 0) - (b.n || 0) }
  };

  // ───────────── utilidades ─────────────
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const stripHtml = s => { const d = document.createElement("div"); d.innerHTML = s || ""; return (d.textContent || "").replace(/\s+/g, " ").trim(); };
  const truncate = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [path, qs] = raw.split("?");
    const parts = path.split("/").filter(Boolean).map(decodeURIComponent);
    const params = new URLSearchParams(qs || "");
    return { parts, params };
  }
  function hashFor(parts, params) {
    const qs = params && [...params.entries()].filter(([, v]) => v).length
      ? "?" + new URLSearchParams([...params.entries()].filter(([, v]) => v)).toString() : "";
    return "#/" + parts.map(encodeURIComponent).join("/") + qs;
  }

  function sortedCards(order) {
    return CARDS.slice().sort((ORDERS[order] || ORDERS.alfabetico).cmp);
  }

  const estadoBadge = estado => {
    if (estado === "pendiente") return `<span class="badge badge-warn" title="Referencia histórica aún sin identificar">Pendiente</span>`;
    if (estado === "contexto") return `<span class="badge badge-soft" title="La reseña explica el contexto general al que alude el título">Contexto</span>`;
    return "";
  };

  // ───────────── vistas ─────────────
  function header(extra) {
    return `
      <header class="site-header">
        <div class="wrap">
          ${META.inicio ? `<a class="crumb" href="${esc(META.inicio)}">← Todos los juegos</a>` : ""}
          <h1><a href="#/">${esc(META.titulo)}</a></h1>
          ${META.subtitulo ? `<p class="subtitle">${esc(META.subtitulo)}</p>` : ""}
          ${META.ficha ? `<p class="ficha">${esc(META.ficha)}</p>` : ""}
          ${extra || ""}
        </div>
      </header>`;
  }
  function footer() {
    return `<footer class="site-footer"><div class="wrap"><p>${esc(META.aviso || "")}</p></div></footer>`;
  }

  function renderList(order, params) {
    const mazo = params.get("mazo") || "";
    const era = params.get("era") || "";
    const q = (params.get("q") || "").trim();
    const qn = q.toLocaleLowerCase("es");

    let cards = sortedCards(order).filter(c =>
      (!mazo || c.mazo === mazo) &&
      (!era || c.era === era) &&
      (!qn || (c.titulo + " " + (c.titulo_es || "")).toLocaleLowerCase("es").includes(qn)));

    // agrupación: letra inicial (A–Z) o década (cronológico) o era (orden del juego)
    const groupOf = c => {
      if (order === "cronologico") { const y = (c.fecha && c.fecha.anio) || 0; return y ? `${Math.floor(y / 10) * 10}s` : "Sin fecha"; }
      if (order === "juego") return `${c.mazoNombre} · ${eraInfo(c.era).nombre}`;
      const ch = sortKeyAlpha(c).charAt(0).toUpperCase();
      return /[A-ZÁÉÍÓÚÑ]/.test(ch) ? ch : "#";
    };
    const groups = [];
    cards.forEach(c => {
      const g = groupOf(c);
      if (!groups.length || groups[groups.length - 1].g !== g) groups.push({ g, items: [] });
      groups[groups.length - 1].items.push(c);
    });

    const link = (o, extra) => {
      const p = new URLSearchParams(params);
      Object.entries(extra || {}).forEach(([k, v]) => v ? p.set(k, v) : p.delete(k));
      return hashFor([o], p);
    };
    const eras = Object.entries(META.eras || {}).sort((a, b) => a[1].orden - b[1].orden);

    const controls = `
      <nav class="controls" aria-label="Orden y filtros">
        <div class="seg" role="group" aria-label="Ordenar">
          ${Object.entries(ORDERS).map(([k, o]) => `<a href="${link(k)}" class="${k === order ? "on" : ""}" ${k === order ? 'aria-current="page"' : ""}>${o.nombre}</a>`).join("")}
        </div>
        ${DECKS.length > 1 ? `<div class="chips" role="group" aria-label="Mazo">
          <a href="${link(order, { mazo: "" })}" class="${!mazo ? "on" : ""}">Todos los mazos</a>
          ${DECKS.map(d => `<a href="${link(order, { mazo: d.id })}" class="${mazo === d.id ? "on" : ""}">${esc(d.nombre)}</a>`).join("")}
        </div>` : ""}
        <div class="chips" role="group" aria-label="Era">
          <a href="${link(order, { era: "" })}" class="${!era ? "on" : ""}">Todas las eras</a>
          ${eras.map(([id, e]) => `<a href="${link(order, { era: id })}" class="${era === id ? "on" : ""}">${esc(e.nombre)}</a>`).join("")}
        </div>
        <label class="search"><span class="sr">Buscar carta</span>
          <input type="search" id="q" placeholder="Buscar carta…" value="${esc(q)}" autocomplete="off">
        </label>
      </nav>`;

    const cardItem = c => `
      <li>
        <a class="card-link" href="${hashFor(["carta", c.id], new URLSearchParams({ orden: order }))}" style="--deck:${esc(c.mazoColor || "var(--accent)")}">
          <span class="card-title">${esc(c.titulo)}</span>
          ${c.titulo_es && c.titulo_es !== c.titulo ? `<span class="card-es">${esc(c.titulo_es)}</span>` : ""}
          <span class="card-meta">
            <span>${esc((c.fecha && c.fecha.texto) || "")}</span>
            <span class="dot">·</span><span>${esc(eraInfo(c.era).nombre)}</span>
            ${estadoBadge(c.estado)}
          </span>
        </a>
      </li>`;

    app.innerHTML = header() + `
      <main class="wrap">
        ${DECKS.length === 1 && DECKS[0].descripcion ? `<p class="deck-intro"><strong>Mazo de ${esc(DECKS[0].nombre)}.</strong> ${esc(DECKS[0].descripcion)}</p>` : ""}
        ${controls}
        <p class="count">${cards.length} ${cards.length === 1 ? "carta" : "cartas"}</p>
        ${groups.map(g => `
          <section class="group">
            <h2 class="group-title">${esc(g.g)}</h2>
            <ul class="card-grid">${g.items.map(cardItem).join("")}</ul>
          </section>`).join("") || `<p class="empty">No hay cartas que coincidan.</p>`}
      </main>` + footer();

    document.title = `${META.titulo} · ${ORDERS[order] ? ORDERS[order].nombre : ""}`;

    const input = document.getElementById("q");
    let t;
    input.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const p = new URLSearchParams(params); input.value.trim() ? p.set("q", input.value.trim()) : p.delete("q");
        history.replaceState(null, "", hashFor([order], p));
        const pos = input.selectionStart;
        renderList(order, p);
        const again = document.getElementById("q"); again.focus(); again.setSelectionRange(pos, pos);
      }, 150);
    });
  }

  function renderCard(id, params) {
    const card = BY_ID.get(id);
    if (!card) {
      app.innerHTML = header() + `<main class="wrap"><p class="empty">No existe ninguna carta con el identificador «${esc(id)}». <a href="#/">Ver todas</a></p></main>` + footer();
      return;
    }
    const order = ORDERS[params.get("orden")] ? params.get("orden") : "alfabetico";
    const list = sortedCards(order);
    const i = list.findIndex(c => c.id === id);
    const prev = list[(i - 1 + list.length) % list.length];
    const next = list[(i + 1) % list.length];
    const keep = new URLSearchParams({ orden: order });

    app.innerHTML = header() + `
      <main class="wrap card-page" style="--deck:${esc(card.mazoColor || "var(--accent)")}">
        <nav class="card-nav" aria-label="Navegación entre cartas">
          <a href="${hashFor([order])}" class="back">← Volver al listado (${esc(ORDERS[order].nombre)})</a>
          <span class="pager">
            <a href="${hashFor(["carta", prev.id], keep)}" rel="prev" title="${esc(prev.titulo)}">‹ Anterior</a>
            <span class="pos">${i + 1} / ${list.length}</span>
            <a href="${hashFor(["carta", next.id], keep)}" rel="next" title="${esc(next.titulo)}">Siguiente ›</a>
          </span>
        </nav>

        <article class="card-detail">
          <header class="card-head">
            <p class="kicker"><span class="deck-pill">${esc(card.mazoNombre)}</span> ${esc(eraInfo(card.era).nombre)} ${estadoBadge(card.estado)}</p>
            <h2 class="card-h">${esc(card.titulo)}</h2>
            ${card.titulo_es && card.titulo_es !== card.titulo ? `<p class="card-h-es">${esc(card.titulo_es)}</p>` : ""}
            <p class="card-date">${esc((card.fecha && card.fecha.texto) || "")}</p>
          </header>

          <div class="carousel" id="carousel" aria-roledescription="carrusel" aria-label="Imágenes de ${esc(card.titulo)}">
            <div class="carousel-empty">Cargando imágenes…</div>
          </div>

          <div class="resena">${(card.resena || []).map(p => `<p>${p}</p>`).join("")}</div>

          ${card.fuentes && card.fuentes.length ? `
          <section class="fuentes">
            <h3>Para saber más</h3>
            <ul>${card.fuentes.map(f => `<li><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.texto)}</a></li>`).join("")}</ul>
          </section>` : ""}

          <p class="share"><button type="button" id="copy">Copiar enlace a esta carta</button></p>
        </article>
      </main>` + footer();

    document.title = `${card.titulo} · ${META.titulo}`;
    window.scrollTo(0, 0);

    document.getElementById("copy").addEventListener("click", e => {
      const url = location.href.split("#")[0] + hashFor(["carta", card.id]);
      const done = () => { e.target.textContent = "¡Enlace copiado!"; setTimeout(() => (e.target.textContent = "Copiar enlace a esta carta"), 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, () => prompt("Copia el enlace:", url));
      else prompt("Copia el enlace:", url);
    });

    loadImages(card).then(imgs => { if (location.hash.includes(card.id)) mountCarousel(document.getElementById("carousel"), imgs, card); });
  }

  // ───────────── imágenes ─────────────
  const memo = new Map();
  const SKIP = /(logo|icon|flag_of|seal_of|coat_of_arms|signature|commons-|wikisource|wiktionary|wikiquote|question_book|edit-clear|padlock|symbol|portal|ambox|crystal|nuvola|disambig|increase|decrease|steady|red_pog|location_map|blank|stub|folder|speaker|\.svg)/i;
  const FREE = /(public domain|^pd|cc0|cc-zero|no restrictions)/i;

  async function fetchWikiImages(title) {
    if (IMAGES_CACHE && IMAGES_CACHE[title]) return IMAGES_CACHE[title];
    const key = "img:" + title;
    try { const s = sessionStorage.getItem(key); if (s) return JSON.parse(s); } catch (e) { /* almacenamiento no disponible */ }
    const url = "https://en.wikipedia.org/w/api.php?" + new URLSearchParams({
      action: "query", format: "json", origin: "*", redirects: "1",
      generator: "images", titles: title, gimlimit: "50",
      prop: "imageinfo", iiprop: "url|extmetadata|mime|size", iiurlwidth: "1000"
    });
    try {
      const r = await fetch(url);
      const data = await r.json();
      const pages = Object.values((data.query && data.query.pages) || {});
      const out = pages.map(p => {
        const ii = p.imageinfo && p.imageinfo[0]; if (!ii) return null;
        const m = ii.extmetadata || {};
        const lic = stripHtml((m.LicenseShortName && m.LicenseShortName.value) || (m.License && m.License.value) || "");
        return {
          name: p.title, src: ii.thumburl || ii.url, w: ii.width, h: ii.height, mime: ii.mime,
          titulo: truncate(stripHtml(m.ImageDescription && m.ImageDescription.value) || p.title.replace(/^File:|\.\w+$/g, "").replace(/_/g, " "), 220),
          autor: truncate(stripHtml(m.Artist && m.Artist.value), 120),
          fechaImg: truncate(stripHtml(m.DateTimeOriginal && m.DateTimeOriginal.value), 40),
          licencia: lic, fuente: ii.descriptionurl
        };
      }).filter(x => x && !SKIP.test(x.name) && /jpe?g|png|tiff|gif/i.test(x.mime) && x.w >= 300 && x.h >= 200 && FREE.test(x.licencia));
      try { sessionStorage.setItem(key, JSON.stringify(out)); } catch (e) { /* sin caché */ }
      return out;
    } catch (e) {
      console.warn("No se pudieron cargar imágenes de", title, e);
      return [];
    }
  }

  async function loadImages(card) {
    if (memo.has(card.id)) return memo.get(card.id);
    const fixed = card.imagenes || [];
    const excl = new Set(card.excluirImagenes || []);
    const lists = await Promise.all((card.wiki || []).map(fetchWikiImages));
    const seen = new Set(fixed.map(i => i.src));
    const auto = [];
    lists.flat().forEach(i => { if (!seen.has(i.src) && !excl.has(i.name)) { seen.add(i.src); auto.push(i); } });
    const all = fixed.concat(auto).slice(0, card.maxImagenes || 8);
    memo.set(card.id, all);
    return all;
  }

  function mountCarousel(el, imgs, card) {
    if (!el) return;
    if (!imgs.length) {
      el.innerHTML = `<div class="carousel-empty">Aún no hay imágenes en dominio público para esta carta.</div>`;
      return;
    }
    let k = 0;
    el.innerHTML = `
      <div class="carousel-stage">
        ${imgs.map((im, j) => `
          <figure class="slide${j === 0 ? " on" : ""}" aria-roledescription="diapositiva" aria-label="${j + 1} de ${imgs.length}">
            <div class="frame"><img src="${esc(im.src)}" alt="${esc(im.titulo || card.titulo)}" loading="${j === 0 ? "eager" : "lazy"}" referrerpolicy="no-referrer"></div>
            <figcaption>
              <span class="cap">${esc(im.titulo || "")}</span>
              <span class="credit">${[
                [im.autor, im.fechaImg].filter(Boolean).map(esc).join(", "),
                im.licencia ? esc(im.licencia) : "",
                im.fuente ? `<a href="${esc(im.fuente)}" target="_blank" rel="noopener">fuente</a>` : ""
              ].filter(Boolean).join(" · ")}</span>
            </figcaption>
          </figure>`).join("")}
        ${imgs.length > 1 ? `
          <button class="cbtn prev" type="button" aria-label="Imagen anterior">‹</button>
          <button class="cbtn next" type="button" aria-label="Imagen siguiente">›</button>` : ""}
      </div>
      ${imgs.length > 1 ? `<div class="dots" role="tablist">${imgs.map((_, j) => `<button type="button" role="tab" aria-label="Imagen ${j + 1}" class="${j === 0 ? "on" : ""}"></button>`).join("")}</div>` : ""}`;

    const slides = [...el.querySelectorAll(".slide")];
    const dots = [...el.querySelectorAll(".dots button")];
    const go = n => {
      k = (n + slides.length) % slides.length;
      slides.forEach((s, j) => s.classList.toggle("on", j === k));
      dots.forEach((d, j) => { d.classList.toggle("on", j === k); d.setAttribute("aria-selected", j === k); });
    };
    const p = el.querySelector(".prev"), n = el.querySelector(".next");
    if (p) p.addEventListener("click", () => go(k - 1));
    if (n) n.addEventListener("click", () => go(k + 1));
    dots.forEach((d, j) => d.addEventListener("click", () => go(j)));
    el.tabIndex = 0;
    el.addEventListener("keydown", e => { if (e.key === "ArrowLeft") go(k - 1); if (e.key === "ArrowRight") go(k + 1); });
    let x0 = null;
    el.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(dx < 0 ? k + 1 : k - 1); x0 = null; });
    // ocultar imágenes que fallen al cargar
    el.querySelectorAll("img").forEach((img, j) => img.addEventListener("error", () => { slides[j].classList.add("broken"); }));
  }

  // ───────────── router ─────────────
  function route() {
    const { parts, params } = parseHash();
    if (parts[0] === "carta" && parts[1]) return renderCard(parts[1], params);
    const order = ORDERS[parts[0]] ? parts[0] : "alfabetico";
    renderList(order, params);
  }
  window.addEventListener("hashchange", route);
  route();
})();
