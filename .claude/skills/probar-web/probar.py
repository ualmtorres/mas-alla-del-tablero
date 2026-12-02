#!/usr/bin/env python3
"""Prueba de humo del sitio con Playwright.

Uso (desde la raíz del repo):
    python3 .claude/skills/probar-web/probar.py <carpeta-del-juego> [carpeta-capturas]
"""
import pathlib
import shutil
import sys

from playwright.sync_api import sync_playwright

juego = sys.argv[1] if len(sys.argv) > 1 else "votes-for-women"
shots = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else "/tmp/capturas")
shots.mkdir(parents=True, exist_ok=True)
base = (pathlib.Path(juego) / "index.html").resolve().as_uri()
portal = pathlib.Path("index.html").resolve().as_uri()
chrome = shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chromium-browser")

errores = []


def info(*a):
    print("·", *a)


with sync_playwright() as p:
    b = p.chromium.launch(executable_path=chrome) if chrome else p.chromium.launch()
    pg = b.new_page(viewport={"width": 1200, "height": 900})
    pg.on("pageerror", lambda e: errores.append(f"{pg.url}: {e}"))

    pg.goto(portal); pg.wait_for_timeout(300)
    info("portada del sitio:", pg.locator("h1").inner_text(), "| juegos:", pg.locator(".games li").count())
    pg.screenshot(path=str(shots / "00-portada.png"), full_page=True)

    pg.goto(base); pg.wait_for_timeout(400)
    info("menú del juego:", pg.locator(".game-menu a").all_inner_texts())
    if pg.locator(".prose").count():
        info("primera página:", pg.locator(".page-title").inner_text())
    pg.screenshot(path=str(shots / "01-juego.png"), full_page=True)

    pg.goto(base + "#/guia"); pg.wait_for_timeout(300)
    if pg.locator(".prose").count():
        info("guía: índice con", pg.locator(".toc li").count(), "entradas")
        pg.screenshot(path=str(shots / "02-guia.png"), full_page=True)
    else:
        info("guía: no existe la página #/guia")

    pg.goto(base + "#/cartas"); pg.wait_for_timeout(300)
    if pg.locator(".deck-tile").count():
        info("índice de mazos:", pg.locator(".deck-name").all_inner_texts(), pg.locator(".deck-count").all_inner_texts())
        pg.screenshot(path=str(shots / "02b-mazos.png"), full_page=True)
        primer = pg.locator(".deck-main").first.get_attribute("href")
        pg.goto(base + primer.replace("#", "#", 1) + "/cronologico"); pg.wait_for_timeout(300)
        info("mazo", primer, "cronológico:", pg.locator(".count").inner_text(), pg.locator(".card-title").all_inner_texts()[:3])
        pg.locator(".card-link").first.click(); pg.wait_for_timeout(500)
        info("ficha desde mazo:", pg.locator(".card-h").inner_text(), "| pos:", pg.locator(".pos").inner_text(),
             "| referentes:", pg.locator(".actualizacion").count(), "| volver:", pg.locator(".back").inner_text())
        pg.screenshot(path=str(shots / "02c-ficha-mazo.png"), full_page=True)
    for orden in ["alfabetico", "cronologico", "mazo"]:
        pg.goto(base + f"#/{orden}"); pg.wait_for_timeout(300)
        titulos = pg.locator(".card-title").all_inner_texts()
        info(f"{orden}: {len(titulos)} cartas; primeras: {titulos[:3]}")
    pg.screenshot(path=str(shots / "03-cronologico.png"))

    pg.goto(base + "#/cronologico?era=media"); pg.wait_for_timeout(300)
    if pg.locator(".count").count():
        info("filtro era=media:", pg.locator(".count").inner_text())

    pg.goto(base + "#/alfabetico"); pg.wait_for_timeout(300)
    if pg.locator(".card-link").count():
        primera = pg.locator(".card-link").first
        href = primera.get_attribute("href")
        primera.click(); pg.wait_for_timeout(800)
        info("ficha:", pg.locator(".card-h").inner_text(), "| posición:", pg.locator(".pos").inner_text(),
             "| diapositivas:", pg.locator(".slide").count(), "| href:", href)
        pg.screenshot(path=str(shots / "04-ficha.png"), full_page=True)
        pg.click("a[rel=next]"); pg.wait_for_timeout(300)
        info("siguiente:", pg.locator(".card-h").inner_text())

    pg.goto(base + "#/carta/no-existe"); pg.wait_for_timeout(200)
    info("carta inexistente:", pg.locator(".empty").inner_text()[:50])

    m = b.new_page(viewport={"width": 390, "height": 844})
    m.on("pageerror", lambda e: errores.append(f"móvil {m.url}: {e}"))
    m.goto(base + "#/guia"); m.wait_for_timeout(400)
    m.screenshot(path=str(shots / "05-movil-guia.png"))
    m.goto(base + "#/cartas"); m.wait_for_timeout(300)
    m.screenshot(path=str(shots / "06-movil-cartas.png"))
    b.close()

print(f"\nCapturas en {shots}")
print("ERRORES JS:", errores if errores else "ninguno")
sys.exit(1 if errores else 0)
