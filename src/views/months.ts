// Słupki „ostatnie miesiące” wspólne dla prądu i gazu: bieżący miesiąc, ten sam rok wcześniej i jeszcze jeden przed nim.

import { monthsAgo, type StatPoint } from "../data/stats";
import { f1 } from "../format";
import type { Bar } from "../svg";
import type { Ctx } from "./common";

const MONTHS = ["sty", "lut", "mar", "kwi", "maj", "cze", "lip", "sie", "wrz", "paź", "lis", "gru"];
export const MONTH_NAMES = ["styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec", "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień"];
/** Ile miesięcy wstecz od bieżącego (razem 14 słupków). */
const BACK = 13;

/** Zmiany miesięczne ze statystyk. Miesiąc z ujemną sumą (wyzerowany licznik albo statystyki dopisane wstecz od ujemnej
 *  wartości) liczymy z dodatnich zmian dziennych; statystyki dzienne pobieramy tylko wtedy. */
export function monthChanges(ctx: Ctx, ids: string[]): Record<string, StatPoint[]> {
  const from = monthsAgo(BACK);
  const month = ctx.stats.get(ctx.hass, ids, "month", from, ctx.refresh);
  const broken = ids.filter((id) => month[id]?.some((p) => (p.change ?? 0) < 0));
  if (!broken.length) return month;
  const day = ctx.stats.get(ctx.hass, broken, "day", from, ctx.refresh);
  const out = { ...month };
  for (const id of broken)
    out[id] = month[id].map((p) => {
      if ((p.change ?? 0) >= 0) return p;
      const end = new Date(p.start);
      end.setMonth(end.getMonth() + 1);
      return { ...p, change: (day[id] ?? []).filter((d) => d.start >= p.start && d.start < end.getTime()).reduce((s, d) => s + Math.max(0, d.change ?? 0), 0) };
    });
  return out;
}

/** Średnie miesięczne temperatury na zewnątrz: czujnik z opcji `gas_outdoor`, a bez niej pierwszy z czujników
 *  zewnętrznych, który ma statystyki w HA. */
export function monthTemps(ctx: Ctx): Map<number, number> {
  const o = ctx.opts;
  const ids = (o.gas_outdoor ? [o.gas_outdoor] : [o.outdoor_temperature, o.boiler_outdoor, o.boiler_outdoor_avg]).filter((x): x is string => Boolean(x));
  const rows = ctx.stats.get(ctx.hass, ids, "month", monthsAgo(BACK), ctx.refresh, "mean");
  const id = ids.find((x) => rows[x]?.some((p) => typeof p.mean === "number"));
  return new Map((id ? rows[id] : []).flatMap((p) => (typeof p.mean === "number" ? [[p.start, p.mean] as [number, number]] : [])));
}

/** `values(start)` = wartości serii w miesiącu; `temps` = średnie temperatury pod podpisami. Miesięcy sprzed początku
 *  danych nie pokazujemy (brak danych nie może wyglądać jak zerowe zużycie), ale słupków jest co najmniej 12. */
export function monthBars(values: (start: number) => number[], temps?: Map<number, number>): Bar[] {
  const has = (k: number) => values(monthsAgo(k).getTime()).some((v) => v > 0);
  let back = BACK;
  while (back > 11 && !has(back)) back--;
  return [...Array(back + 1).keys()].reverse().map((k) => {
    const d = monthsAgo(k), t = temps?.get(d.getTime());
    return {
      label: MONTHS[d.getMonth()],
      // Miesiące, które się powtarzają, dostają rok przy podpisie („gru 25”).
      sub: k > 11 ? String(d.getFullYear()).slice(2) : undefined,
      title: `${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}${k === 0 ? " (do dziś)" : ""}`,
      values: values(d.getTime()),
      now: k === 0,
      // „+ 0” zamienia −0 na 0.
      note: t === undefined ? undefined : { text: `${f1(t)}°`, short: `${Math.round(t) + 0}°`, tip: `na zewnątrz średnio ${f1(t)}°C` },
    };
  });
}
