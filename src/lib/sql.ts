import type { Database, SqlValue } from "sql.js";
import { CAMPAIGNS, CUSTOMERS, ORDERS } from "@/content/datasets";

export interface SqlResult {
  columns: string[];
  rows: SqlValue[][];
}

let ready: Promise<() => Database> | null = null;

/** Loads SQLite (WebAssembly) once, then hands out fresh databases so a DELETE can't break the next query. */
function loader() {
  ready ??= import("sql.js")
    .then((m) => m.default({ locateFile: () => "/vendor/sql-wasm-browser.wasm" }))
    .then((SQL) => () => {
      const db = new SQL.Database();
      db.run("CREATE TABLE campaigns (month TEXT, channel TEXT, campaign TEXT, impressions INTEGER, clicks INTEGER, cost REAL, conversions INTEGER, revenue REAL)");
      for (const c of CAMPAIGNS) db.run("INSERT INTO campaigns VALUES (?,?,?,?,?,?,?,?)", [c.month, c.channel, c.campaign, c.impressions, c.clicks, c.cost, c.conversions, c.revenue]);
      db.run("CREATE TABLE customers (id INTEGER, name TEXT, state TEXT, source TEXT)");
      for (const c of CUSTOMERS) db.run("INSERT INTO customers VALUES (?,?,?,?)", c);
      db.run("CREATE TABLE orders (id INTEGER, customer_id INTEGER, order_date TEXT, total REAL)");
      for (const o of ORDERS) db.run("INSERT INTO orders VALUES (?,?,?,?)", o);
      return db;
    });
  ready.catch(() => (ready = null));
  return ready;
}

export async function runSql(query: string): Promise<SqlResult | null> {
  const db = (await loader())();
  try {
    const last = db.exec(query).at(-1);
    return last ? { columns: last.columns, rows: last.values } : null;
  } finally {
    db.close();
  }
}

const cell = (v: SqlValue) => (typeof v === "number" ? v.toFixed(2) : String(v));
/** Compares values, not column names. Row order matters only when the task asks for it. */
export function sameResult(a: SqlResult | null, b: SqlResult | null, ordered = false): boolean {
  if (!a || !b || a.columns.length !== b.columns.length || a.rows.length !== b.rows.length) return false;
  // Column order is free: sort the cells of each row the same way on both sides.
  const norm = (r: SqlResult) => {
    const rows = r.rows.map((x) => x.map(cell).sort().join("\u0001"));
    return ordered ? rows : rows.sort();
  };
  const x = norm(a), y = norm(b);
  return x.every((v, i) => v === y[i]);
}
