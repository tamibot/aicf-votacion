// Receptor de votos del photo wall (AI Content Fest 2026). Cloudflare Worker + D1.
// POST /voto  {cid, f1..f5: [ids], nombre?, prueba?}  -> guarda (un voto por teléfono; volver a votar reemplaza)
// GET  /resultados                                     -> conteo por frase y opción (sin votos de prueba)
import { VALIDOS } from "./validos.js";

const ORIGENES = ["https://tamibot.github.io"];
const cors = (req) => {
  const o = req.headers.get("Origin") || "";
  return {
    "Access-Control-Allow-Origin": ORIGENES.includes(o) || o.startsWith("http://localhost") ? o : ORIGENES[0],
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
};
const json = (req, data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", ...cors(req) } });

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { headers: cors(req) });

    if (url.pathname === "/voto" && req.method === "POST") {
      let b;
      try { b = await req.json(); } catch { return json(req, { ok: false, error: "json" }, 400); }
      const cid = String(b.cid || "");
      if (!/^[a-z0-9-]{8,64}$/i.test(cid)) return json(req, { ok: false, error: "cid" }, 400);
      const fila = {};
      let total = 0;
      for (const k of Object.keys(VALIDOS)) {
        const xs = Array.isArray(b[k]) ? [...new Set(b[k].map(String))] : [];
        if (xs.length > 3) return json(req, { ok: false, error: `máximo 3 en ${k}` }, 400);
        if (xs.some((x) => !VALIDOS[k].includes(x))) return json(req, { ok: false, error: `opción inválida en ${k}` }, 400);
        fila[k] = xs.join(",");
        total += xs.length;
      }
      if (!total) return json(req, { ok: false, error: "vacío" }, 400);
      const nombre = String(b.nombre || "").slice(0, 60);
      await env.DB.prepare(
        `INSERT INTO votos (cid, f1, f2, f3, f4, f5, nombre, prueba, at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)
         ON CONFLICT(cid) DO UPDATE SET f1=?2, f2=?3, f3=?4, f4=?5, f5=?6, nombre=?7, prueba=?8, at=?9`
      ).bind(cid, fila.f1, fila.f2, fila.f3, fila.f4, fila.f5, nombre, b.prueba ? 1 : 0, new Date().toISOString()).run();
      return json(req, { ok: true });
    }

    if (url.pathname === "/resultados" && req.method === "GET") {
      const { results } = await env.DB.prepare("SELECT f1, f2, f3, f4, f5 FROM votos WHERE prueba = 0").all();
      const conteo = {};
      for (const k of Object.keys(VALIDOS)) {
        conteo[k] = {};
        for (const r of results) for (const id of (r[k] || "").split(",").filter(Boolean)) conteo[k][id] = (conteo[k][id] || 0) + 1;
      }
      return json(req, { personas: results.length, conteo });
    }

    return json(req, { ok: false, error: "no existe" }, 404);
  },
};
