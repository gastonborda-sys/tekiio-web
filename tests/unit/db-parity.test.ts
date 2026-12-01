import { describe, expect, it } from 'vitest';
import pg from 'pg';
import { localData } from '@/lib/data/local';
import { fromRows, TABLES, type Rows } from '@/lib/data/db';
// Paridad seed.sql → tablas → SiteData == semilla local. Requiere un Postgres con schema + 002 + seed aplicados: PG_TEST_URL=postgres://...
const url = process.env.PG_TEST_URL;
// quita null/undefined/''/[] para comparar sin ruido de campos vacíos
const norm = (v: unknown): unknown => Array.isArray(v) ? v.map(norm) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([, x]) => !(x === null || x === undefined || x === '' || (Array.isArray(x) && x.length === 0))).map(([k, x]) => [k, norm(x)])) : v;
describe.skipIf(!url)('seed → SiteData', () => {
  it('es igual a la semilla local', async () => {
    const c = new pg.Client({ connectionString: url }); await c.connect(); const rows: Rows = {};
    for (const t of TABLES) rows[t] = (await c.query(`select * from ${t}`)).rows; await c.end();
    const db = fromRows(rows); const loc = localData();
    for (const k of Object.keys(loc) as (keyof typeof loc)[]) expect(norm(db[k]), k).toEqual(norm(loc[k]));
  });
});
