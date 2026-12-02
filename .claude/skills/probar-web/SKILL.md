---
name: probar-web
description: Probar el sitio en Chrome sin interfaz (Playwright) antes de entregar cambios: rutas, órdenes, filtros, páginas de texto, ficha de carta, carrusel, móvil y errores de JavaScript, con capturas para revisarlas. Úsala siempre tras tocar assets/ o los datos de un juego.
---

# Probar la web

## Requisitos
- Python con `playwright` y un Chrome o Chromium. En el entorno de la IA está en `/usr/bin/google-chrome`. Si no hay: `pip install playwright --break-system-packages && playwright install chromium`.
- Prueba sobre una **copia de trabajo** en la nube, no en el Mac de Manolo (allí la shell no tiene navegador).

## Pasos
1. Sintaxis: `node --check assets/app.js` y la validación de datos de la skill `fichas-de-cartas`.
2. Ejecuta el script desde la raíz del repo, con la carpeta del juego:
   ```bash
   python3 .claude/skills/probar-web/probar.py votes-for-women /tmp/capturas
   ```
   Recorre la portada del sitio, la portada del juego, el menú, la guía con índice, los tres órdenes, el filtro por era, la ficha con anterior/siguiente, una carta inexistente y la vista móvil. Al final imprime los errores de JavaScript: deben ser **cero** (si hay alguno, sale con código 1).
3. **Mira las capturas** (`Read` sobre cada PNG): maquetación, textos cortados, contraste y móvil.
4. Las imágenes del carrusel no cargan en el entorno de la IA (no hay acceso a Wikimedia): es normal. Basta con que haya elementos `.slide`. La carga real la comprueba Manolo en su Mac.
