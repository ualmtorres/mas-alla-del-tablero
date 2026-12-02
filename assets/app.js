/*
 * Más allá del tablero — plantilla común para todos los juegos.
 *
 * Cada juego es una carpeta con un index.html que define window.GAME_META
 * y carga uno o varios archivos de mazo que hacen
 *   (window.GAME_DECKS = window.GAME_DECKS || []).push({ id, nombre, cartas: [...] })
 *
 * Opcionalmente define páginas de texto (introducción, guía del jugador, reglas…):
 *   (window.GAME_PAGES = window.GAME_PAGES || []).push({ id, nombre, titulo, html, indice? })
 * El menú del juego muestra: primera página · Cartas · resto de páginas.
 *
 * Rutas (todo en el hash, funciona en GitHub Pages y abriendo el archivo en local):
 *   #/                      primera página (o el listado de cartas si no hay páginas)
 *   #/<id-de-página>        página de texto (p. ej. #/guia)
 *   #/cartas                índice de mazos (con un solo mazo, su listado)
 *   #/cartas/<mazo>         cartas de un mazo, A–Z
 *   #/cartas/<mazo>/<orden> cartas de un mazo: alfabetico | cronologico | mazo
 *   #/alfabetico            todas las cartas de todos los mazos (también cronologico | mazo)
 *     ?era=<id>&q=<texto>   filtros opcionales
 *   #/carta/<id>            ficha de una carta (enlace directo)
 *     ?orden=cronologico    orden para «anterior / siguiente» (por defecto, dentro de su mazo)
 *     &mazo=todos           recorre todas las cartas en lugar de solo las de su mazo
 *
 * GAME_META.tituloPrincipal: "es" (defecto) muestra primero el título de la edición
 * en español (titulo_es) y debajo el original (titulo); "original" hace lo contrario.
 */
(function () {
  "use strict";

  const META = window.GAME_META || { titulo: "Cartas", eras: {} };
  const DECKS = window.GAME_DECKS || [];
  const PAGES = window.GAME_PAGES || [];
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

  const deckIndex = c => DECKS.findIndex(d => d.id === c.mazo);
  const eraInfo = id => (META.eras && META.eras[id]) || { nombre: id || "", orden: 99 };

  // Títulos: principal y secundario según GAME_META.tituloPrincipal
  const ES_FIRST = META.tituloPrincipal !== "original";
  const mainTitle = c => (ES_FIRST ? (c.titulo_es || c.titulo) : (c.titulo || c.titulo_es)) || c.id;
  const altTitle = c => { const a = ES_FIRST ? c.titulo : c.titulo_es; return a && a !== mainTitle(c) ? a : ""; };
  // Para ordenar se ignoran signos iniciales y artículos (El, La, Los, Las, The, A).
  const sortKeyAlpha = c => mainTitle(c).replace(/["“”'‘’«»¡!¿?]/g, "").trim()
    .replace(/^(el|la|los|las|the|a|an)\s+/i, "").toLocaleLowerCase("es");
  const collator = new Intl.Collator("es", { sensitivity: "base", numeric: true });
  const dateKey = c => {
    const f = c.fecha || {};
    return (f.anio || 9999) * 10000 + (f.mes || 0) * 100 + (f.dia || 0);
  };

  const ORDERS = {
    alfabetico: { nombre: "A–Z", cmp: (a, b) => collator.compare(sortKeyAlpha(a), sortKeyAlpha(b)) },
    cronologico: { nombre: "Cronológico", cmp: (a, b) => dateKey(a) - dateKey(b) || collator.compare(sortKeyAlpha(a), sortKeyAlpha(b)) },
    mazo: { nombre: "Orden del mazo", cmp: (a, b) => deckIndex(a) - deckIndex(b) || eraInfo(a.era).orden - eraInfo(b.era).orden || (a.n || 0) - (b.n || 0) }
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
  // Menú del juego: primera página · Cartas · resto de páginas
  function menu(active) {
    if (!PAGES.length) return "";
    const items = [
      { id: PAGES[0].id, nombre: PAGES[0].nombre, href: "#/" },
      CARDS.length ? { id: "cartas", nombre: "Cartas", href: "#/cartas" } : null,
      ...PAGES.slice(1).map(p => ({ id: p.id, nombre: p.nombre, href: hashFor([p.id]) }))
    ].filter(Boolean);
    return `<nav class="game-menu" aria-label="Secciones del juego"><div class="wrap">${items.map(i =>
      `<a href="${i.href}" class="${i.id === active ? "on" : ""}" ${i.id === active ? 'aria-current="page"' : ""}>${esc(i.nombre)}</a>`).join("")}</div></nav>`;
  }

  function header(active) {
    return `
      <header class="site-header">
        <div class="wrap">
          ${META.inicio ? `<a class="crumb" href="${esc(META.inicio)}">← Todos los juegos</a>` : ""}
          <h1><a href="#/">${esc(META.titulo)}</a></h1>
          ${META.subtitulo ? `<p class="subtitle">${esc(META.subtitulo)}</p>` : ""}
          ${META.ficha ? `<p class="ficha">${esc(META.ficha)}</p>` : ""}
        </div>
      </header>` + menu(active || "cartas");
  }

  // Páginas de texto. Si page.indice, genera un índice con los <h2>.
  function renderPage(page) {
    const tmp = document.createElement("div");
    tmp.innerHTML = page.html || "";
    const heads = [...tmp.querySelectorAll("h2")];
    heads.forEach((h, i) => { if (!h.id) h.id = "s" + (i + 1); });
    const toc = page.indice && heads.length > 2 ? `
      <nav class="toc" aria-label="Índice"><p class="toc-title">En esta página</p><ol>${heads.map(h =>
        `<li><a href="${hashFor([page.id])}" data-ir="${esc(h.id)}">${esc(h.textContent)}</a></li>`).join("")}</ol></nav>` : "";
    // el párrafo de entrada (.lead) va antes del índice
    const lead = tmp.firstElementChild && tmp.firstElementChild.classList.contains("lead") ? tmp.firstElementChild : null;
    const leadHtml = lead ? lead.outerHTML : "";
    if (lead) lead.remove();
    app.innerHTML = header(page.id) + `
      <main class="wrap page">
        <article class="prose">
          ${page.titulo ? `<h2 class="page-title">${esc(page.titulo)}</h2>` : ""}
          ${leadHtml}${toc}
          ${tmp.innerHTML}
        </article>
      </main>` + footer();
    document.title = `${page.titulo || page.nombre} · ${META.titulo}`;
    window.scrollTo(0, 0);
    app.querySelectorAll("[data-ir]").forEach(a => a.addEventListener("click", e => {
      e.preventDefault();
      const t = document.getElementById(a.dataset.ir);
      if (t) { t.scrollIntoView({ behavior: "smooth", block: "start" }); t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
    }));
  }
  function footer() {
    return `<footer class="site-footer"><div class="wrap"><p>${esc(META.aviso || "")}</p></div></footer>`;
  }

  const deckById = id => DECKS.find(d => d.id === id);
  const countBy = (arr, f) => arr.reduce((m, x) => (m[f(x)] = (m[f(x)] || 0) + 1, m), {});

  // Índice de mazos (#/cartas)
  function renderHub() {
    const eras = Object.entries(META.eras || {}).sort((a, b) => a[1].orden - b[1].orden);
    app.innerHTML = header("cartas") + `
      <main class="wrap">
        <h2 class="hub-title">Las cartas</h2>
        <p class="deck-intro">Elige un mazo. Cada carta tiene su propio enlace, una ampliación histórica y un referente de nuestros días.</p>
        <ul class="decks">
          ${DECKS.map(d => {
            const cards = CARDS.filter(c => c.mazo === d.id);
            const byEra = countBy(cards, c => c.era);
            return `
            <li class="deck-tile" style="--deck:${esc(d.color || "var(--accent)")}">
              <a class="deck-main" href="${hashFor(["cartas", d.id])}">
                <span class="deck-name">${esc(d.nombre)}</span>
                <span class="deck-count">${cards.length} cartas</span>
                ${d.descripcion ? `<span class="deck-desc">${esc(d.descripcion)}</span>` : ""}
                <span class="deck-eras">${eras.filter(([id]) => byEra[id]).map(([id, e]) => `${esc(e.nombre)}: ${byEra[id]}`).join(" · ")}</span>
              </a>
              <span class="deck-links">
                <a href="${hashFor(["cartas", d.id, "alfabetico"])}">Por título</a>
                <a href="${hashFor(["cartas", d.id, "cronologico"])}">Por fecha</a>
                <a href="${hashFor(["cartas", d.id, "mazo"])}">Orden del mazo</a>
              </span>
            </li>`;
          }).join("")}
        </ul>
        <p class="all-cards"><a href="${hashFor(["cronologico"])}">Ver las ${CARDS.length} cartas de todos los mazos juntas, por fecha →</a></p>
      </main>` + footer();
    document.title = `Cartas · ${META.titulo}`;
    window.scrollTo(0, 0);
  }

  // Listado. deckId = mazo fijado por la ruta (#/cartas/<mazo>); sin él, todos los mazos.
  function renderList(order, params, deckId) {
    const deck = deckId ? deckById(deckId) : null;
    const era = params.get("era") || "";
    const q = (params.get("q") || "").trim();
    const qn = q.toLocaleLowerCase("es");
    const base = o => deck ? ["cartas", deck.id, o] : [o];

    const cards = sortedCards(order).filter(c =>
      (!deck || c.mazo === deck.id) &&
      (!era || c.era === era) &&
      (!qn || (mainTitle(c) + " " + altTitle(c)).toLocaleLowerCase("es").includes(qn)));

    // agrupación: letra inicial (A–Z), década (cronológico) o mazo y era (orden del mazo)
    const groupOf = c => {
      if (order === "cronologico") { const y = (c.fecha && c.fecha.anio) || 0; return y ? `${Math.floor(y / 10) * 10}s` : "Sin fecha"; }
      if (order === "mazo") return deck ? eraInfo(c.era).nombre : `${c.mazoNombre} · ${eraInfo(c.era).nombre}`;
      const ch = sortKeyAlpha(c).normalize("NFD").charAt(0).toUpperCase();
      return /[A-ZÑ]/.test(ch) ? ch : "#";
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
      return hashFor(base(o), p);
    };
    const eras = Object.entries(META.eras || {}).sort((a, b) => a[1].orden - b[1].orden);
    const keepFilters = new URLSearchParams(params);

    const deckSwitch = DECKS.length > 1 ? `
      <div class="chips" role="group" aria-label="Mazo">
        ${DECKS.map(d => `<a href="${hashFor(["cartas", d.id, order], keepFilters)}" class="${deck && deck.id === d.id ? "on" : ""}" style="--deck:${esc(d.color || "var(--accent)")}">${esc(d.nombre)}</a>`).join("")}
        <a href="${hashFor([order], keepFilters)}" class="${!deck ? "on" : ""}">Todos los mazos</a>
      </div>` : "";

    const controls = `
      <nav class="controls" aria-label="Orden y filtros">
        <div class="seg" role="group" aria-label="Ordenar">
          ${Object.entries(ORDERS).map(([k, o]) => `<a href="${link(k)}" class="${k === order ? "on" : ""}" ${k === order ? 'aria-current="page"' : ""}>${o.nombre}</a>`).join("")}
        </div>
        ${deckSwitch}
        <div class="chips" role="group" aria-label="Era">
          <a href="${link(order, { era: "" })}" class="${!era ? "on" : ""}">Todas las eras</a>
          ${eras.map(([id, e]) => `<a href="${link(order, { era: id })}" class="${era === id ? "on" : ""}">${esc(e.nombre)}</a>`).join("")}
        </div>
        <label class="search"><span class="sr">Buscar carta</span>
          <input type="search" id="q" placeholder="Buscar carta…" value="${esc(q)}" autocomplete="off">
        </label>
      </nav>`;

    const cardParams = new URLSearchParams({ orden: order });
    if (!deck && DECKS.length > 1) cardParams.set("mazo", "todos");
    const cardItem = c => `
      <li>
        <a class="card-link" href="${hashFor(["carta", c.id], cardParams)}" style="--deck:${esc(c.mazoColor || "var(--accent)")}">
          <span class="card-title">${esc(mainTitle(c))}</span>
          ${altTitle(c) ? `<span class="card-es">${esc(altTitle(c))}</span>` : ""}
          <span class="card-meta">
            ${!deck && DECKS.length > 1 ? `<span class="mini-deck">${esc(c.mazoNombre)}</span>` : ""}
            <span>${esc((c.fecha && c.fecha.texto) || "")}</span>
            <span class="dot">·</span><span>${esc(eraInfo(c.era).nombre)}</span>
            ${estadoBadge(c.estado)}
          </span>
        </a>
      </li>`;

    const intro = deck
      ? `${DECKS.length > 1 ? `<p class="breadcrumb"><a href="#/cartas">Cartas</a> › ${esc(deck.nombre)}</p>` : ""}
         <h2 class="hub-title" style="--deck:${esc(deck.color || "var(--accent)")}">${esc(deck.nombre)}</h2>
         ${deck.descripcion ? `<p class="deck-intro">${esc(deck.descripcion)}</p>` : ""}`
      : `${DECKS.length > 1 ? `<p class="breadcrumb"><a href="#/cartas">Cartas</a> › Todos los mazos</p><h2 class="hub-title">Todas las cartas</h2>` : ""}`;

    app.innerHTML = header("cartas") + `
      <main class="wrap">
        ${intro}
        ${controls}
        <p class="count">${cards.length} ${cards.length === 1 ? "carta" : "cartas"}</p>
        ${groups.map(g => `
          <section class="group">
            <h2 class="group-title">${esc(g.g)}</h2>
            <ul class="card-grid">${g.items.map(cardItem).join("")}</ul>
          </section>`).join("") || `<p class="empty">No hay cartas que coincidan.</p>`}
      </main>` + footer();

    document.title = `${deck ? deck.nombre + " · " : ""}${META.titulo} · ${ORDERS[order] ? ORDERS[order].nombre : ""}`;

    const input = document.getElementById("q");
    let t;
    input.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const p = new URLSearchParams(params); input.value.trim() ? p.set("q", input.value.trim()) : p.delete("q");
        history.replaceState(null, "", hashFor(base(order), p));
        const pos = input.selectionStart;
        renderList(order, p, deckId);
        const again = document.getElementById("q"); again.focus(); again.setSelectionRange(pos, pos);
      }, 150);
    });
  }

  // Cuerpo de la ficha. Con «ampliacion» + «actualizacion» (formato nuevo), la reseña breve
  // y las fuentes pasan a un desplegable «Más datos»; sin ellas, se muestra la reseña.
  // «actualizacion» puede ser un objeto o una lista (referente principal + adicionales).
  const paras = arr => (arr || []).map(p => `<p>${p}</p>`).join("");
  const ext = (url, txt) => `<a href="${esc(url)}" target="_blank" rel="noopener">${txt}</a>`;
  function cardBody(card) {
    const fuentes = card.fuentes && card.fuentes.length
      ? `<ul class="fuentes-lista">${card.fuentes.map(f => `<li>${ext(f.url, esc(f.texto))}</li>`).join("")}</ul>` : "";
    const b = card.buscarImagenes || {};
    const links = [b.historicas && ext(b.historicas, "de la época"), b.actuales && ext(b.actuales, "del referente actual")].filter(Boolean);
    const buscar = links.length ? `<p class="buscar-img">Buscar más imágenes: ${links.join(" · ")}</p>` : "";

    if (!card.ampliacion) {
      return `<div class="resena">${paras(card.resena)}</div>${buscar}
        ${fuentes ? `<section class="fuentes"><h3>Para saber más</h3>${fuentes}</section>` : ""}`;
    }
    const acts = Array.isArray(card.actualizacion) ? card.actualizacion : card.actualizacion ? [card.actualizacion] : [];
    return `
      <section class="bloque ampliacion">
        <h3>Ampliación histórica</h3>
        <div class="resena">${paras(card.ampliacion)}</div>
      </section>
      ${acts.map((a, i) => `
      <section class="bloque actualizacion${i ? " adicional" : ""}" aria-label="${i ? "Otro referente" : "Actualización"}">
        <p class="act-kicker">${i ? "Otro referente" : "Actualización · un referente para comparar"}</p>
        <h3 class="act-titulo">${esc(a.titulo)}</h3>
        ${a.periodo ? `<p class="act-periodo">${esc(a.periodo)}</p>` : ""}
        ${paras(a.texto)}
        ${a.imagenes ? `<p class="act-img">${ext(a.imagenes, "Buscar imágenes de este referente")}</p>` : ""}
      </section>`).join("")}
      ${buscar}
      ${(card.resena && card.resena.length) || fuentes ? `
      <details class="mas-datos">
        <summary>Más datos y fuentes</summary>
        ${paras(card.resena)}
        ${fuentes}
      </details>` : ""}`;
  }

  function renderCard(id, params) {
    const card = BY_ID.get(id);
    if (!card) {
      app.innerHTML = header() + `<main class="wrap"><p class="empty">No existe ninguna carta con el identificador «${esc(id)}». <a href="#/cartas">Ver las cartas</a></p></main>` + footer();
      return;
    }
    const order = ORDERS[params.get("orden")] ? params.get("orden") : "alfabetico";
    const allDecks = params.get("mazo") === "todos" || DECKS.length < 2;
    const list = sortedCards(order).filter(c => allDecks || c.mazo === card.mazo);
    const i = list.findIndex(c => c.id === id);
    const prev = list[(i - 1 + list.length) % list.length];
    const next = list[(i + 1) % list.length];
    const keep = new URLSearchParams({ orden: order });
    if (allDecks && DECKS.length > 1) keep.set("mazo", "todos");
    const backHref = allDecks ? hashFor([order]) : hashFor(["cartas", card.mazo, order]);
    const backTxt = allDecks ? (DECKS.length > 1 ? "Todas las cartas" : "Volver al listado") : card.mazoNombre;

    app.innerHTML = header() + `
      <main class="wrap card-page" style="--deck:${esc(card.mazoColor || "var(--accent)")}">
        <nav class="card-nav" aria-label="Navegación entre cartas">
          <a href="${backHref}" class="back">← ${esc(backTxt)} (${esc(ORDERS[order].nombre)})</a>
          <span class="pager">
            <a href="${hashFor(["carta", prev.id], keep)}" rel="prev" title="${esc(mainTitle(prev))}">‹ Anterior</a>
            <span class="pos">${i + 1} / ${list.length}</span>
            <a href="${hashFor(["carta", next.id], keep)}" rel="next" title="${esc(mainTitle(next))}">Siguiente ›</a>
          </span>
        </nav>

        <article class="card-detail">
          <header class="card-head">
            <p class="kicker"><a class="deck-pill" href="${hashFor(["cartas", card.mazo])}">${esc(card.mazoNombre)}</a> ${esc(eraInfo(card.era).nombre)} ${estadoBadge(card.estado)}</p>
            <h2 class="card-h">${esc(mainTitle(card))}</h2>
            ${altTitle(card) ? `<p class="card-h-es">${esc(altTitle(card))}</p>` : ""}
            <p class="card-date">${esc((card.fecha && card.fecha.texto) || "")}</p>
          </header>

          <div class="carousel" id="carousel" aria-roledescription="carrusel" aria-label="Imágenes de ${esc(mainTitle(card))}">
            <div class="carousel-empty">Cargando imágenes…</div>
          </div>

          ${cardBody(card)}

          <p class="share"><button type="button" id="copy">Copiar enlace a esta carta</button></p>
        </article>
      </main>` + footer();

    document.title = `${mainTitle(card)} · ${META.titulo}`;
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
            <div class="frame"><img src="${esc(im.src)}" alt="${esc(im.titulo || mainTitle(card))}" loading="${j === 0 ? "eager" : "lazy"}" referrerpolicy="no-referrer"></div>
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
    if (!parts.length && PAGES.length) return renderPage(PAGES[0]);
    const page = PAGES.find(p => p.id === parts[0]);
    if (page) return renderPage(page);
    if (parts[0] === "cartas") {
      if (parts[1] && deckById(parts[1])) return renderList(ORDERS[parts[2]] ? parts[2] : "alfabetico", params, parts[1]);
      if (DECKS.length > 1) return renderHub();
      return renderList("alfabetico", params, DECKS[0] && DECKS[0].id);
    }
    const order = ORDERS[parts[0]] ? parts[0] : "alfabetico";
    renderList(order, params);
  }
  window.addEventListener("hashchange", route);
  route();
})();
