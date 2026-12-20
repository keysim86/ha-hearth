// Szambo: własna integracja HA liczy napełnienie zbiornika z wodomierza (zużycie wody od ostatniego wywozu) i termin,
// do którego trzeba zamówić wywóz. Kafelek czyta tylko encje bez danych osobowych: sensor.szambo_napelnienie
// (stan = %, atrybuty status / dni_do_zamowienia / zamowic_do / pelne_dnia / zapas_dni …) i sensor.szambo_zamowiony_wywoz
// (stan = uzgodniony termin, atrybut zamowione). Dane zamawiającego, faktury i samo zamawianie są w osobnym panelu.

import type { Hass } from "../types";

export const SEPTIC_FILL = "sensor.szambo_napelnienie";
export const SEPTIC_ORDER = "sensor.szambo_zamowiony_wywoz";
/** Pulpit integracji (tylko administratorzy HA). */
export const SEPTIC_PANEL = "/szambo-wywoz";

export interface Septic {
  /** ok | brak_wywozu | brak_stanu_przy_wywozie | brak_licznika | licznik_wymieniony | brak_zuzycia | niedostepne */
  status: string;
  /** Napełnienie w % (może przekraczać 100); null = brak danych. */
  pct: number | null;
  /** Dni do ostatniego terminu zamówienia (≤ 0 = termin minął). */
  daysToOrder: number | null;
  /** RRRR-MM-DD: do kiedy zamówić / kiedy zbiornik będzie pełny. */
  orderBy: string | null;
  fullOn: string | null;
  /** Od ilu dni przed terminem kafelek ostrzega (zapas z ustawień panelu). */
  alertDays: number;
  ordered: boolean;
  /** Termin wywozu uzgodniony z firmą (RRRR-MM-DD). */
  term: string | null;
}

const missing = (s: string | undefined) => !s || s === "unknown" || s === "unavailable";
const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);
const day = (v: unknown): string | null => (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null);

export function septic(hass: Pick<Hass, "states">): Septic | null {
  const fill = hass.states[SEPTIC_FILL];
  if (!fill) return null;
  const a = fill.attributes ?? {};
  const pct = missing(fill.state) ? null : Number(fill.state);
  const order = hass.states[SEPTIC_ORDER];
  return {
    status: fill.state === "unavailable" ? "niedostepne" : typeof a.status === "string" ? a.status : missing(fill.state) ? "brak_wywozu" : "ok",
    pct: pct !== null && Number.isFinite(pct) ? pct : null,
    daysToOrder: num(a.dni_do_zamowienia),
    orderBy: day(a.zamowic_do),
    fullOn: day(a.pelne_dnia),
    alertDays: num(a.zapas_dni) ?? 4,
    ordered: order?.attributes?.zamowione === true,
    term: order && !missing(order.state) ? day(order.state) : null,
  };
}

export type SepticTone = "ok" | "warn" | "crit" | "idle";

/** „12.01” z RRRR-MM-DD. */
const dm = (iso: string | null) => (iso ? `${Number(iso.slice(8, 10))}.${iso.slice(5, 7)}` : "");
const days = (n: number) => `${n} ${Math.abs(n) === 1 ? "dzień" : "dni"}`;

const PROBLEMS: Record<string, [string, string, SepticTone]> = {
  brak_wywozu: ["Szambo", "zapisz ostatni wywóz w panelu", "idle"],
  brak_stanu_przy_wywozie: ["Szambo", "w ostatnim wpisie brakuje stanu licznika", "warn"],
  licznik_wymieniony: ["Szambo: licznik cofnięty", "wymieniono wodomierz? popraw wpis w panelu", "warn"],
  brak_licznika: ["Szambo", "wodomierz nie podaje odczytu", "warn"],
  brak_zuzycia: ["Szambo", "brak zużycia wody — nie da się przewidzieć terminu", "warn"],
  niedostepne: ["Szambo", "brak danych z integracji", "warn"],
};

/** Napis, podpis i „temperatura” kafelka. */
export function septicState(s: Septic): { title: string; sub: string; tone: SepticTone } {
  const p = PROBLEMS[s.status];
  if (p) return { title: p[0], sub: p[1], tone: p[2] };
  if (s.ordered) return { title: "Szambo: zamówione", sub: s.term ? `wywóz ${dm(s.term)}` : "czekamy na termin od firmy", tone: "ok" };
  const d = s.daysToOrder;
  if (d === null || !s.orderBy) return { title: "Szambo", sub: "", tone: "ok" };
  if (d <= 0) return { title: "Szambo: zamów wywóz!", sub: `termin zamówienia minął ${dm(s.orderBy)}`, tone: "crit" };
  if (d <= s.alertDays) return { title: "Szambo: czas zamówić wywóz", sub: `zamów do ${dm(s.orderBy)} (za ${days(d)})`, tone: "warn" };
  return { title: "Szambo", sub: `zamów do ${dm(s.orderBy)}${s.fullOn ? ` · pełne ok. ${dm(s.fullOn)}` : ""}`, tone: "ok" };
}
