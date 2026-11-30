# Test visual contra el prototipo
Compara el sitio construido con `reference/screens/` (375/768/1440). Falla si la diferencia supera el umbral.
Rutas a cubrir (mapear al router real): home, soluciones, solucion-ficha, industrias, industria-ficha, casos, caso-ficha, quienes-somos, contacto, legal. Banner de cookies: solo 1440/768/375 `banner-cookies`.
Notas: capturas hechas con movimiento reducido, banner de cookies cerrado (`localStorage tk-cookies={"an":false,"mk":false,"t":1}`), fullPage tras scroll. El logo del header/footer se ve roto en las capturas (limitación del standalone): ignorar esa zona o usar `reference/ds/logo-*.svg`.
Uso: `npm i -D @playwright/test pixelmatch pngjs sharp && npx playwright test tests/visual` con `BASE_URL`.
