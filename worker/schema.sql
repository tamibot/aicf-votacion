CREATE TABLE IF NOT EXISTS votos (
  cid TEXT PRIMARY KEY,          -- id aleatorio del teléfono: si vuelve a votar, reemplaza su voto
  f1 TEXT, f2 TEXT, f3 TEXT, f4 TEXT, f5 TEXT,   -- ids elegidos, separados por coma (máx. 3)
  nombre TEXT,
  prueba INTEGER DEFAULT 0,      -- 1 = voto de prueba de Claude (no cuenta)
  at TEXT
);
