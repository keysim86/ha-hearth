// Aktualizacje serwera (węzeł Proxmox i maszyny). Kontrakt z usługą po stronie serwera (np. przez MQTT):
// button.<nazwa>_aktualizacje_sprawdz / _instaluj / _instaluj_restart i sensor.<nazwa>_aktualizacje z atrybutami
// praca („sprawdzanie” / „instalacja”), sprawdzono, komunikat, restart[] i maszyny[{nazwa, liczba, pakiety, blad}].

import { html, nothing, type TemplateResult } from "lit";
import { odmiana } from "../format";
import { askBar, since, type Ctx } from "./common";

interface Machine {
  nazwa: string;
  liczba: number | null;
  pakiety?: string[];
  blad?: string | null;
}

const packages = (n: number) => `${n} ${odmiana(n, "pakiet", "pakiety", "pakietów")}`;

function card(ctx: Ctx, base: string): TemplateResult {
  const s = ctx.hass.states[`sensor.${base}`];
  const a = s?.attributes ?? {};
  const gone = !s || ctx.hass.states[`button.${base}_sprawdz`]?.state === "unavailable";
  const machines: Machine[] = Array.isArray(a.maszyny) ? a.maszyny : [];
  const restart: string[] = Array.isArray(a.restart) ? a.restart : [];
  const work: string = a.praca || "";
  const count = machines.reduce((sum, m) => sum + (m.liczba ?? 0), 0);
  const failed = machines.some((m) => m.blad);
  const head = gone ? "Usługa na serwerze nie odpowiada"
    : work === "sprawdzanie" ? "Sprawdzam…"
    : work ? "Instaluję…"
    : !machines.length ? "Jeszcze nie sprawdzane"
    : count ? `Do instalacji: ${packages(count)}`
    : failed ? "Nie wszystko udało się sprawdzić"
    : "Wszystko aktualne";
  const press = (what: string) => ctx.actions.call("button", "press", { entity_id: `button.${base}_${what}` });
  const key = `srvupd:${base}`;
  const idle = !gone && !work;
  const install = () => ctx.actions.ask({ key, ok: "Aktualizuj", run: () => press("instaluj"),
    text: `Zainstalować ${packages(count)} bez restartu maszyn?` });
  const installRestart = () => ctx.actions.ask({ key, ok: "Aktualizuj z restartem", run: () => press("instaluj_restart"),
    text: `${count ? `Zainstalować ${packages(count)} i, jeśli trzeba, zrestartować` : "Zrestartować"} cały serwer ze wszystkimi maszynami? Restart to kilka minut przerwy, także w Home Assistant.` });

  return html`<section class="sec srvupd"><h2>Aktualizacje ${a.sprawdzono ? html`<small>sprawdzone ${since(a.sprawdzono)} temu</small>` : nothing}</h2>
    <div class="ocell list">
      <div class="row upd"><span><b>${head}</b>${a.komunikat && !gone ? html`<small class="sub">${a.komunikat}</small>` : nothing}</span>
        <button class="btn" type="button" ?disabled=${!idle} @click=${() => press("sprawdz")}>Sprawdź</button></div>
      ${gone ? nothing : machines.map((m) => html`<div class="row upd"><span><b>${m.nazwa}</b>
          <small class="sub">${m.blad ?? (m.liczba ? (m.pakiety ?? []).join(", ") : "aktualne")}${restart.includes(m.nazwa) ? " · czeka na restart" : ""}</small></span>
        ${m.blad ? html`<b style="color:var(--crit)">błąd</b>` : m.liczba ? html`<b style="color:var(--warn)">${m.liczba}</b>` : html`<span class="hsub">—</span>`}</div>`)}
      ${idle && (count || restart.length) ? html`<div class="acts">
        ${count ? html`<button class="btn" type="button" @click=${install}>Aktualizuj bez restartu</button>` : nothing}
        <button class="btn hot" type="button" @click=${installRestart}>Aktualizuj z restartem</button></div>` : nothing}
      ${idle ? askBar(ctx, key) : nothing}
    </div></section>`;
}

/** Karta na każdy komplet encji aktualizacji; bez nich nic. */
export function serverUpdates(ctx: Ctx): TemplateResult[] {
  return Object.keys(ctx.hass.states)
    .map((id) => /^button\.(.+_aktualizacje)_sprawdz$/.exec(id)?.[1])
    .filter((base): base is string => Boolean(base))
    .map((base) => card(ctx, base));
}
