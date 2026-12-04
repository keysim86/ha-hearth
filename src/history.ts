// Historia 24 h z rekordera HA (jedno zapytanie na wszystkie encje, odświeżane co 5 minut).

import type { Hass } from "./types";

export type Point = [number, string];
const DAY = 24 * 3600e3;

interface Minimal {
  s: string;
  lu?: number;
  lc?: number;
  a?: Record<string, unknown>;
}

/** Identyfikator serii z atrybutu encji: „climate.x#current_temperature”. */
const split = (id: string) => id.split("#") as [string, string | undefined];

export class HistoryStore {
  private data = new Map<string, Point[]>();
  private ids = "";
  private loadedAt = 0;
  private loading?: Promise<void>;

  /** Zwraca true, gdy pobrano nowe dane (trzeba przerysować). */
  async ensure(hass: Hass, ids: string[]): Promise<boolean> {
    const key = [...new Set(ids)].sort().join(",");
    if (!key) return false;
    if (key === this.ids && Date.now() - this.loadedAt < 5 * 60e3) return false;
    if (this.loading) {
      await this.loading;
      return false;
    }
    this.loading = this.load(hass, key.split(","));
    try {
      await this.loading;
      this.ids = key;
      return true;
    } finally {
      this.loading = undefined;
    }
  }

  private async load(hass: Hass, ids: string[]) {
    const query = (entity_ids: string[], attributes: boolean) =>
      hass.callWS<Record<string, Minimal[]>>({
        type: "history/history_during_period",
        start_time: new Date(Date.now() - DAY).toISOString(),
        entity_ids,
        // Z atrybutami bez minimal_response — inaczej HA pomija je w punktach pośrednich.
        minimal_response: !attributes,
        no_attributes: !attributes,
        significant_changes_only: false,
      });
    const plain = ids.filter((id) => !split(id)[1]);
    const attr = ids.filter((id) => split(id)[1]);
    const [states, withAttrs] = await Promise.all([
      plain.length ? query(plain, false) : {},
      attr.length ? query([...new Set(attr.map((id) => split(id)[0]))], true) : {},
    ]);
    this.data.clear();
    const at = (x: Minimal) => ((x.lu ?? x.lc) ?? 0) * 1000;
    for (const [id, list] of Object.entries(states as Record<string, Minimal[]>)) {
      this.data.set(id, list.map((x) => [at(x), x.s]));
    }
    for (const id of attr) {
      const [entity, name] = split(id);
      const list = (withAttrs as Record<string, Minimal[]>)[entity] ?? [];
      this.data.set(id, list.filter((x) => x.a?.[name!] != null).map((x) => [at(x), String(x.a![name!])]));
    }
    this.loadedAt = Date.now();
  }

  /** Punkty z ostatnich 24 h + bieżący stan (albo atrybut) na końcu. */
  series(hass: Hass, id: string | undefined): Point[] {
    if (!id) return [];
    const pts = [...(this.data.get(id) ?? [])];
    const [entity, name] = split(id);
    const now = hass.states[entity];
    const value = name ? now?.attributes[name] : now?.state;
    if (now && value != null && (!pts.length || pts[pts.length - 1][1] !== String(value)))
      pts.push([Date.parse(name ? now.last_updated : now.last_changed), String(value)]);
    return pts;
  }

  /** Odcinki czasu w ostatnich 24 h, gdy warunek był spełniony. */
  periods(hass: Hass, id: string | undefined, cond: (v: string) => boolean): Array<[number, number]> {
    const t1 = Date.now(), t0 = t1 - DAY;
    const out: Array<[number, number]> = [];
    let from: number | null = null;
    for (const [t, v] of this.series(hass, id)) {
      const tt = Math.max(t, t0);
      if (cond(v) && from === null) from = tt;
      if (!cond(v) && from !== null) {
        out.push([from, tt]);
        from = null;
      }
    }
    if (from !== null) out.push([from, t1]);
    return out.filter(([, b]) => b > t0);
  }
}

export const sumPeriods = (p: Array<[number, number]>) => p.reduce((s, [a, b]) => s + (b - a), 0);
