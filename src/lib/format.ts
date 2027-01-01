const n0 = new Intl.NumberFormat("en-MY", { maximumFractionDigits: 0 });
const n2 = new Intl.NumberFormat("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const num = (v: number) => n0.format(v);
export const rm = (v: number | null) => (v === null || !Number.isFinite(v) ? "–" : `RM${Math.abs(v) >= 1000 ? n0.format(v) : n2.format(v)}`);
export const pct = (v: number | null, digits = 2) => (v === null || !Number.isFinite(v) ? "–" : `${(v * 100).toFixed(digits)}%`);
export const mult = (v: number | null) => (v === null || !Number.isFinite(v) ? "–" : `${v.toFixed(2)}x`);
/** Safe division: null means "no denominator", which the UI prints as a dash. */
export const ratio = (a: number, b: number): number | null => (b > 0 ? a / b : null);
export const day = (iso: string) => new Date(iso).toLocaleDateString("en-MY", { day: "numeric", month: "short", year: "numeric" });
export const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
/** For heading links. */
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
