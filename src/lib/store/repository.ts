import { parseState, type AppState } from "./state";

/**
 * Everything the app knows about persistence. The UI only ever talks to this
 * interface, so moving to Supabase means writing one more class and returning
 * it from `getRepository()`. See supabase/README.md.
 */
export interface ProgressRepository {
  readonly label: string;
  load(): Promise<AppState | null>;
  save(state: AppState): Promise<void>;
  clear(): Promise<void>;
  /** Calls back when another tab or device changed the data. Returns an unsubscribe function. */
  onExternalChange(cb: (state: AppState) => void): () => void;
}

const KEY = "marketinglab.state";
const BACKUP_KEY = "marketinglab.state.unreadable";

export class LocalRepository implements ProgressRepository {
  readonly label = "This browser";

  async load() {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    let parsed: AppState | null = null;
    try {
      parsed = parseState(JSON.parse(raw));
    } catch {
      parsed = null;
    }
    if (!parsed) {
      // Keep the original so nothing is silently destroyed.
      window.localStorage.setItem(BACKUP_KEY, raw);
      throw new Error("Your saved progress could not be read. A copy was kept in this browser, and a fresh workspace was opened.");
    }
    return parsed;
  }

  async save(state: AppState) {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  }

  async clear() {
    window.localStorage.removeItem(KEY);
  }

  onExternalChange(cb: (state: AppState) => void) {
    const handler = (e: StorageEvent) => {
      if (e.key !== KEY || !e.newValue) return;
      try {
        const next = parseState(JSON.parse(e.newValue));
        if (next) cb(next);
      } catch {
        /* another tab wrote something unreadable: keep what we have */
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }
}

export function getRepository(): ProgressRepository {
  return new LocalRepository();
}
