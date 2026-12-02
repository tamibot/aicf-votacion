# Votación del photo wall · AI Content Fest 2026

Página estática (GitHub Pages) para que cualquiera vote desde el teléfono, sin cuenta: se tocan hasta 3 afiches por frase y «Enviar mi voto» manda un POST a un Formulario de Google que funciona como base de datos.

- `index.html`: la página. `opciones.json`: las 48 opciones (5 frases aprobadas). `img/`, `ref/`: miniaturas de 800 px.
- `config.json`: `formId` (el id público `1FAIpQL…` del formulario) y `campos` (`f1`…`f5`, `nombre` → `entry.NNN`). Vacío = la página avisa que la votación todavía no abre.
- Los votos se leen con `gws forms forms responses list` (cuenta tamibotperu). Cada respuesta trae, por frase, los ids elegidos separados por coma.

Repo público a propósito (GitHub Pages gratis): no lleva datos personales, claves ni votos.
