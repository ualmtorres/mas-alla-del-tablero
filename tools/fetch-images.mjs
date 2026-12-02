#!/usr/bin/env node
/*
 * Resuelve de antemano las imágenes en dominio público de cada carta y las guarda en
 * <juego>/data/imagenes.js, para que la web no dependa de la API de Wikipedia en cada visita
 * y para poder revisar (y quitar) imágenes a mano antes de publicar.
 *
 * Uso (Node 18 o superior, desde la raíz del repo):
 *   node tools/fetch-images.mjs votes-for-women            # solo lo que falta (reanuda)
 *   node tools/fetch-images.mjs votes-for-women --todo     # vuelve a consultarlo todo
 *
 * Wikimedia pide identificarse con un contacto. Opcional pero recomendable:
 *   CONTACTO="tu@correo.es" node tools/fetch-images.mjs votes-for-women
 *
 * Lee todos los data/*.js del juego excepto imagenes.js, recoge los títulos de "wiki"
 * de cada carta y consulta la API de en.wikipedia. Solo guarda imágenes cuya licencia
 * sea dominio público o CC0. Si una imagen no te convence, añade su nombre
 * ("File:...") al array "excluirImagenes" de la carta.
 *
 * Guarda el progreso después de cada artículo: si la API corta por exceso de peticiones,
 * basta con volver a lanzarlo y seguirá donde lo dejó.
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";

const args = process.argv.slice(2);
const game = args.find(a => !a.startsWith("--"));
const refetchAll = args.includes("--todo");
if (!game) { console.error("Uso: node tools/fetch-images.mjs <carpeta-del-juego> [--todo]"); process.exit(1); }
const dataDir = join(game, "data");
const outFile = join(dataDir, "imagenes.js");

const CONTACT = process.env.CONTACTO || "https://github.com/";
const HEADERS = {
  "User-Agent": `MasAllaDelTablero/1.1 (${CONTACT}) node-fetch`,
  "Api-User-Agent": `MasAllaDelTablero/1.1 (${CONTACT})`,
  "Accept": "application/json"
};
const PAUSE_MS = 1500;          // pausa entre artículos
const MAX_RETRIES = 6;

const SKIP = /(logo|icon|flag_of|seal_of|coat_of_arms|signature|commons-|wikisource|wiktionary|wikiquote|question_book|edit-clear|padlock|symbol|portal|ambox|crystal|nuvola|disambig|increase|decrease|steady|red_pog|location_map|blank|stub|folder|speaker|\.svg)/i;
const FREE = /(public domain|^pd|cc0|cc-zero|no restrictions)/i;
const strip = s => String(s || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const trunc = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ── petición con reintentos: 429, 5xx o respuesta que no es JSON ──
async function api(params) {
  const url = "https://en.wikipedia.org/w/api.php?" + new URLSearchParams({ format: "json", formatversion: "2", maxlag: "5", ...params });
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    let res, text;
    try {
      res = await fetch(url, { headers: HEADERS });
      text = await res.text();
    } catch (e) {
      text = String(e);
    }
    if (res && res.ok) {
      try {
        const data = JSON.parse(text);
        if (data.error?.code === "maxlag") throw new Error("maxlag");
        return data;
      } catch { /* no es JSON o maxlag: reintentar */ }
    }
    const retryAfter = Number(res?.headers.get("retry-after")) || 0;
    const wait = Math.max(retryAfter * 1000, 2000 * 2 ** (attempt - 1)); // 2s, 4s, 8s, 16s…
    console.log(`     … ${res ? res.status : "error de red"}: ${trunc(strip(text), 70)} — reintento ${attempt}/${MAX_RETRIES} en ${Math.round(wait / 1000)} s`);
    await sleep(wait);
  }
  throw new Error("La API de Wikipedia sigue rechazando peticiones. Espera unos minutos y vuelve a lanzar el script: continuará donde lo dejó.");
}

// ── leer los mazos del juego ──
const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of (await readdir(dataDir)).filter(f => f.endsWith(".js") && f !== "imagenes.js")) {
  vm.runInContext(await readFile(join(dataDir, f), "utf8"), sandbox, { filename: f });
}
const titles = [...new Set((sandbox.window.GAME_DECKS || []).flatMap(d => d.cartas.flatMap(c => c.wiki || [])))];

// ── caché previa (para reanudar) ──
let cache = {};
if (!refetchAll && existsSync(outFile)) {
  const prev = { window: {} };
  vm.createContext(prev);
  try { vm.runInContext(await readFile(outFile, "utf8"), prev); cache = prev.window.IMAGES_CACHE || {}; } catch { cache = {}; }
}
const save = () => writeFile(outFile,
  "// Generado por tools/fetch-images.mjs el " + new Date().toISOString().slice(0, 10) + ". Puedes editarlo a mano.\n" +
  "window.IMAGES_CACHE = " + JSON.stringify(cache, null, 1) + ";\n");

// quitar de la caché los artículos que ya no usa ninguna carta
const unused = Object.keys(cache).filter(t => !titles.includes(t));
unused.forEach(t => delete cache[t]);
if (unused.length) { console.log(`Quitados de la caché (ya no se usan): ${unused.join(", ")}`); await save(); }

const pending = titles.filter(t => !(t in cache));
console.log(`${titles.length} artículos; ${titles.length - pending.length} ya en caché; ${pending.length} por consultar.\n`);

const problems = [];
for (const title of pending) {
  const data = await api({
    action: "query", redirects: "1", generator: "images", titles: title, gimlimit: "50",
    prop: "imageinfo", iiprop: "url|extmetadata|mime|size", iiurlwidth: "1000"
  });
  // Ojo: las imágenes de Commons aparecen como "missing" en en.wikipedia; eso es normal.
  const pages = data?.query?.pages || [];
  const imgs = pages.map(p => {
    const ii = p.imageinfo?.[0]; if (!ii) return null;
    const m = ii.extmetadata || {};
    return {
      name: p.title, src: ii.thumburl || ii.url, w: ii.width, h: ii.height, mime: ii.mime,
      titulo: trunc(strip(m.ImageDescription?.value) || p.title.replace(/^File:|\.\w+$/g, "").replace(/_/g, " "), 220),
      autor: trunc(strip(m.Artist?.value), 120),
      fechaImg: trunc(strip(m.DateTimeOriginal?.value), 40),
      licencia: strip(m.LicenseShortName?.value || m.License?.value),
      fuente: ii.descriptionurl
    };
  }).filter(x => x && !SKIP.test(x.name) && /jpe?g|png|tiff|gif/i.test(x.mime) && x.w >= 300 && x.h >= 200 && FREE.test(x.licencia));

  let note = "";
  if (!pages.length) {
    // Sin imágenes: comprobar si el artículo existe de verdad
    await sleep(PAUSE_MS);
    const chk = await api({ action: "query", redirects: "1", titles: title });
    const pg = chk?.query?.pages?.[0];
    if (!pg || pg.missing) { note = "  ⚠ artículo no encontrado: revisa el título en el campo wiki"; problems.push(title); }
    else note = "  (el artículo no tiene imágenes)";
  } else if (!imgs.length) {
    note = "  (ninguna imagen en dominio público)";
  }
  cache[title] = imgs;
  await save();
  console.log(`${String(imgs.length).padStart(3)}  ${title}${note}`);
  await sleep(PAUSE_MS);
}

await save();
console.log(`\nGuardado ${outFile}.`);
if (problems.length) {
  console.log("\nArtículos que no existen en en.wikipedia (corrige el campo wiki de las cartas):");
  problems.forEach(t => console.log("  - " + t));
}
