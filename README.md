# Votación del photo wall · AI Content Fest 2026

Página estática (GitHub Pages) para que cualquiera vote desde el teléfono, sin cuenta: se tocan hasta 3 afiches por frase y «Enviar mi voto» lo manda a un Worker de Cloudflare (cuenta del festival) que lo guarda en una base D1.

- `index.html`: la página. `opciones.json`: las 48 opciones (5 frases aprobadas). `img/`, `ref/`: miniaturas de 800 px.
- `worker/`: el receptor (https://aicf-votos.aicontentfest.workers.dev). `POST /voto` valida máx. 3 por frase y opciones reales; un voto por teléfono (`cid` aleatorio guardado en el navegador, volver a votar reemplaza). `GET /resultados`: conteo por frase y opción, sin los votos de prueba.
- Base D1 `aicf-votos`, tabla `votos` (`worker/schema.sql`). Leer todo: `npx wrangler d1 execute aicf-votos --remote --command "SELECT * FROM votos"` con `CLOUDFLARE_API_TOKEN`/`CLOUDFLARE_ACCOUNT_ID` del `.env` del repo del festival.
- Publicar el Worker: `cd worker && npx wrangler deploy`. Votos de prueba: abrir la página con `?prueba` (se guardan con `prueba=1` y no cuentan).

Repo público a propósito (GitHub Pages gratis): no lleva datos personales, claves ni votos (los votos viven en D1).
