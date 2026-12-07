// Kocioł → Ostatnie 30 dni: gaz na dobę w kWh i czas pracy palnika (min), po obiegach (ogrzewanie / ciepła woda).
// kWh: źródła gazu w Wh / kWh / MWh wprost, w m³ razy dzienna średnia współczynnika konwersji (opcja gas_factor;
// brak średniej z danego dnia = bieżąca wartość). Czas pracy: dobowe przyrosty liczników z opcji boiler_runtime.

import { html, nothing, type TemplateResult } from "lit";
import { daysAgo, type StatPoint } from "../data/stats";
import { num } from "../format";
import { bars, type Bar } from "../svg";
import { st, unitOf, type Ctx } from "./common";
import { DAYS, GAS_COLORS, dayFrom, gasIds, seriesLabels } from "./gas";

const TO_KWH: Record<string, number> = { wh: 0.001, kwh: 1, mwh: 1000 };
const TO_MIN: Record<string, number> = { ms: 1 / 60000, s: 1 / 60, min: 1, h: 60, d: 1440 };

const changeAt = (rows: StatPoint[] | undefined, start: number) => Math.max(0, rows?.find((x) => x.start === start)?.change ?? 0);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const total = (b: Bar) => b.values.reduce((a, v) => a + v, 0);
const ddmm = (d: Date) => `${d.getDate()}.${String(d.getMonth() + 1).padStart(2, "0")}`;

/** Minuty jako „20 h 5 min”. */
export function hoursMinutes(min: number): string {
  const m = Math.round(min);
  return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`;
}

/** Średnia z pełnych dni (bez dzisiejszego) z danymi. */
function average(data: Bar[]): number | null {
  const full = data.filter((b) => !b.now && total(b) > 0);
  return full.length ? full.reduce((a, b) => a + total(b), 0) / full.length : null;
}

const legend = (names: string[]) =>
  names.length > 1 ? html`<div class="mlegend">${names.map((n, i) => html`<span><i style="background:${GAS_COLORS[i % GAS_COLORS.length]}"></i>${n}</span>`)}</div>` : nothing;

export function boilerRecent(ctx: Ctx): TemplateResult | typeof nothing {
  const o = ctx.opts;
  const days = [...Array(30).keys()].reverse().map((k) => ({ k, d: daysAgo(k) }));
  const head = (d: Date, k: number) => ({ label: `${d.getDate()}`, title: `${DAYS[d.getDay()]} ${ddmm(d)}${k === 0 ? " (dziś)" : ""}`, now: k === 0 });

  let gasCard: TemplateResult | typeof nothing = nothing;
  const gas = gasIds(ctx);
  const gUnit = unitOf(ctx.hass, gas[0]).toLowerCase();
  const factorId = /^m[³3]$/.test(gUnit) ? o.gas_factor : null;
  if (gas.length && (TO_KWH[gUnit] || factorId)) {
    const rows = ctx.stats.get(ctx.hass, gas, "day", dayFrom(), ctx.refresh);
    const means = factorId ? ctx.stats.get(ctx.hass, [factorId], "day", dayFrom(), ctx.refresh, "mean")[factorId] : undefined;
    const now = factorId ? num(st(ctx, factorId)) : null;
    const mult = (start: number) => TO_KWH[gUnit] ?? means?.find((x) => x.start === start)?.mean ?? now ?? 0;
    const data: Bar[] = days.map(({ k, d }) => {
      const s = d.getTime(), m = mult(s);
      return { ...head(d, k), values: gas.map((id) => changeAt(rows[id], s) * m) };
    });
    const names = seriesLabels(ctx, gas).map(cap);
    const avg = average(data);
    gasCard = html`<div class="ocell"><span class="hlabel">Gaz na dobę <small>kWh${avg !== null ? ` · średnio ${Math.round(avg)} kWh` : ""}</small></span>
      ${bars(data, GAS_COLORS, { unit: "kWh", every: 3, names, valueLabels: "dense" })}${legend(names)}</div>`;
  }

  let runCard: TemplateResult | typeof nothing = nothing;
  const run = (o.boiler_runtime ?? []).filter(Boolean);
  if (run.length) {
    const rows = ctx.stats.get(ctx.hass, run, "day", dayFrom(), ctx.refresh);
    const k = run.map((id) => TO_MIN[unitOf(ctx.hass, id).toLowerCase()] ?? 1);
    const data: Bar[] = days.map(({ k: ago, d }) => {
      const values = run.map((id, i) => changeAt(rows[id], d.getTime()) * k[i]);
      const h = head(d, ago);
      const sum = values.reduce((a, v) => a + v, 0);
      return { ...h, title: sum > 0 ? `${h.title} · ${hoursMinutes(sum)}` : h.title, values };
    });
    const names = seriesLabels(ctx, run).map(cap);
    const avg = average(data);
    const first = data.findIndex((b) => total(b) > 0);
    runCard = html`<div class="ocell"><span class="hlabel">Czas pracy palnika <small>min${avg !== null ? ` · średnio ${hoursMinutes(avg)} na dobę` : ""}${first > 0 ? ` · dane od ${ddmm(days[first].d)}` : ""}</small></span>
      ${bars(data, GAS_COLORS, { unit: "min", every: 3, digits: 0, names })}${legend(names)}</div>`;
  }

  if (gasCard === nothing && runCard === nothing) return nothing;
  return html`<section class="sec"><h2>Ostatnie 30 dni</h2>
    ${gasCard !== nothing && runCard !== nothing ? html`<div class="cards two">${gasCard}${runCard}</div>` : html`${gasCard}${runCard}`}
  </section>`;
}
