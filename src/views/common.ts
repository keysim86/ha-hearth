// Wspólne kawałki widoków: kontekst, stan pokoju, urządzenia, oś dnia.

import { html, nothing, type TemplateResult } from "lit";
import { Directive, directive, type ElementPart } from "lit/directive.js";
import { clock, duration, f1, num } from "../format";
import { HistoryStore, sumPeriods } from "../history";
import type { StatsStore } from "../data/stats";
import { overrideUntil,
  climateTarget,
  hasProfiles,
  PROFILE_NAME,
  profileAt,
  profileNow,
  profileValue,
  roomTemp,
  type Profile,
  type ProfileNow,
  type Room,
} from "../model";
import { dryIcon, fanIcon, flame, icon, timeline, type Segment } from "../svg";
import type { Hass, Options } from "../types";

/** Automat konta lojalnościowego z encjami z autodiscovery MQTT: stack payback, lidl-plus albo biedronka. */
export type CouponKind = "payback" | "lidl" | "biedronka";
export type CouponView = "kupony" | "karta" | "paragony" | "historia";

export interface Actions {
  toggleRoom(areaId: string): void;
  /** Pokój otwarty w zakładce Klimat (z Żywego domu). */
  openRoom(areaId: string): void;
  setUi(key: string, value: string): void;
  /** „Wymaga uwagi” wspólne dla domu (gdy ctx.attn): schowaj do `until` (ms), zapomnij zniknięte, pokaż wszystkie. */
  attnHide(key: string, until: number): void;
  attnForget(keys: string[]): void;
  attnReset(): void;
  /** Okno z mapą lokalizacji osoby (albo innego lokalizatora, np. auta). */
  openPerson(entity: string): void;
  /** Okno konta automatu: lista kuponów (sensor.<automat>_<konto>_kupony), kod karty (…_karta) albo e-paragony (…_paragony). */
  openCoupons(kind: CouponKind, konto: string, view?: CouponView): void;
  /** Okno „więcej informacji” HA (np. kamera na żywo, historia encji). */
  moreInfo(entity: string): void;
  /** Dowolna usługa HA (bramy, termostaty kotła). */
  call(domain: string, service: string, data: Record<string, unknown>): void;
  /** Otwarcie bramy bez automatycznego zamykania: najpierw pomocnik `keep`, potem brama (bez pomocnika nie otwiera). */
  openGateKept(cover: string, keep: string): void;
  /** Suwak number / input_number z opóźnionym zapisem. */
  stepNumber(entity: string, delta: number): void;
  /** Nastawa dowolnego termostatu (climate / water_heater) z opóźnionym zapisem; ogrzewanie z ebusd — przez Veto. */
  stepTarget(entity: string, delta: number): void;
  /** Tryb pracy termostatu; przy ebusd zmiana trybu (poza „wyłączony”) kończy Veto. */
  setHvac(entity: string, mode: string): void;
  /** Koniec Quick Veto (ebusd: tryb specjalny z powrotem na auto). */
  endVeto(): void;
  schedOpen(c: import("../data/ebusd").Circuit, day: number, slots: import("../data/ebusd").Slot[]): void;
  schedEdit(slots: import("../data/ebusd").Slot[]): void;
  schedSave(days: number[]): void;
  schedClose(): void;
  /** Pokaż potwierdzenie w karcie (null = zamknij). */
  ask(a: Ask | null): void;
  stepProfile(room: Room, p: Profile, delta: number): void;
  stepClimate(room: Room, delta: number): void;
  /** − / + „teraz”: temperatura chwilowa na 2 h (gdy pokój ma pomocniki), inaczej jak dotąd profil albo termostat. */
  stepNow(room: Room, delta: number): void;
  /** Koniec temperatury chwilowej: keep = zapisz ją na stałe do bieżącego profilu. */
  endOverride(room: Room, keep: boolean): void;
  stepHumidity(entity: string, delta: number): void;
  toggleEntity(entity: string): void;
  /** Krótki komunikat na dole ekranu; z akcją (np. „Cofnij”) zostaje dłużej. */
  toast(text: string, action?: { label: string; run: () => void }): void;
  /** Przejście do zakładki (i strony), np. z kafelka na Teraz do Zakupy → Przesyłki. */
  goTo(tab: import("../types").Tab, page?: string): void;
  /** Przejście do innego panelu HA po adresie (np. pulpit integracji), bez przeładowania strony. */
  openPath(path: string): void;
  /** Zapis kilku pomocników input_number naraz (zakładka Zdrowie → Wprowadź dane). */
  saveNumbers(values: Array<[string, number]>, done: string): void;
  /** Pobiera do ctx.links adres strony DPD jednej paczki. */
  dpdPage(number: string): void;
}

export interface Ask {
  /** Miejsce, pod którym stoi potwierdzenie — to samo przekazuje się do askBar. */
  key: string;
  text: TemplateResult | string;
  /** Napis na przycisku potwierdzającym. */
  ok: string;
  run: () => void;
}

/** Potwierdzenie w karcie (zamiast okienka przeglądarki): rysuje się tylko w miejscu, o które chodzi. */
export function askBar(ctx: Ctx, key: string): TemplateResult | typeof nothing {
  const a = ctx.ask?.key === key ? ctx.ask : null;
  if (!a) return nothing;
  return html`<div class="askbar" role="alert"><span>${a.text}</span>
    <span class="askacts"><button class="btn" type="button" @click=${() => ctx.actions.ask(null)}>Anuluj</button>
      <button class="btn hot" type="button" @click=${() => { ctx.actions.ask(null); a.run(); }}>${a.ok}</button></span></div>`;
}

export interface Ctx {
  hass: Hass;
  opts: Options;
  hist: HistoryStore;
  stats: StatsStore;
  /** Przerysowanie po dociągnięciu danych w tle (statystyki, prognoza). */
  refresh: () => void;
  /** Drobny stan widoku (np. wybrany widok pogody), pamiętany na urządzeniu. */
  ui: Record<string, string>;
  /** Odłożone / zrobione sprawy „Wymaga uwagi” wspólne dla wszystkich przeglądarek i kont; brak = pamięć urządzenia (ui.attn). */
  attn?: Record<string, number>;
  /** Programy czasowe sterownika (ebusd) — gdy skonfigurowany temat strefy. */
  timers?: { week(c: import("../data/ebusd").Circuit): import("../data/ebusd").Slot[][] | null; value(name: string): string | undefined; dhwTarget(): string | undefined; connected: boolean };
  sched?: import("./boiler").SchedEdit | null;
  /** Potwierdzenie czekające w karcie (pod wierszem o tym samym kluczu). */
  ask?: Ask | null;
  /** Strony kurierów: numer przesyłki → adres z kodem dostępu ("" = pobieranie). Tylko w pamięci panelu. */
  links?: Record<string, string>;
  /** Statystyki średnia/min/max (zakładka Zdrowie). */
  rows?: import("../data/health").RowsStore;
  /** Osoby zakładki Zdrowie (podwpisy integracji). */
  health?: import("../types").HealthProfile[];
  clock: ReturnType<typeof clock>;
  nowMinute: number;
  pending: Map<string, number>;
  open: string | null;
  actions: Actions;
  /** Rola konta (/api/hearth/me); bez odpowiedzi serwera — administrator albo dorosły według konta HA. */
  role?: import("../types").Role;
  /** Obszary „mojego pokoju” (etykieta obszaru = imię osoby przypisanej do konta) — profil Dziecko. */
  myAreas?: string[];
  /** Zakładki dostępne dla tego konta (np. czy link do Zakupy → Przesyłki gdziekolwiek prowadzi). */
  tabs?: import("../types").Tab[];
  /** Osoba (person.*) zalogowanego konta — np. czy jest w domu (bramy poza domem z potwierdzeniem). */
  mePerson?: string;
}

/** Czy grać mikroanimacje: efekty Neonu włączone na tym urządzeniu i bez systemowego „ogranicz ruch”. */
export const motionOn = (panel: Element | null | undefined): boolean =>
  Boolean(panel?.hasAttribute("fx")) && !matchMedia("(prefers-reduced-motion: reduce)").matches;

// Pamięta ostatnią wartość elementu: rusza tylko przy faktycznej zmianie — nie przy wejściu na stronę ani po włączeniu
// efektów. „key” (np. nazwa komórki) chroni przed ruchem, gdy w tym miejscu zaczęło być pokazywane co innego.
class RollOnChange extends Directive {
  private key?: string;
  private value?: string;
  render(_key: string, _value: string) {
    return nothing;
  }
  override update(part: ElementPart, [key, value]: [string, string]) {
    const changed = this.key === key && this.value !== value;
    this.key = key;
    this.value = value;
    if (changed && motionOn((part.element.getRootNode() as ShadowRoot).host))
      part.element.animate([{ translate: "0 .45em", opacity: 0 }, { translate: "0 0", opacity: 1 }],
        { duration: 260, easing: "cubic-bezier(.23, 1, .32, 1)" });
    return nothing;
  }
}
const rollOnChange = directive(RollOnChange);

/** Liczba „przewijana” przy zmianie wartości (tylko z efektami Neon). */
export const roll = (v: string, key = "") => html`<span class="roll" ${rollOnChange(key, v)}>${v}</span>`;

/** Profil Dziecko (opcja „Dzieci” w integracji). */
export const isChild = (ctx: Ctx) => ctx.role === "child";

// ---- klasy ryzyka akcji ----
// od razu (światła, wentylatory), z cofnięciem (gniazdka: „Cofnij” po wyłączeniu), z potwierdzeniem przez
// przytrzymanie (sprzęty AGD, auto, kocioł; bramy dla dziecka i poza domem; otwarcie zamka auta),
// tylko administrator (infrastruktura: porty routera, PoE, serwer — innym kontom się nie pokazuje).
export type Risk = "now" | "undo" | "confirm" | "admin";
const INFRA = new Set(["tplink_omada", "omada", "unifi", "proxmoxve", "proxmox", "mikrotik", "fritz", "synology_dsm", "truenas", "openwrt", "luci",
  "adguard", "pi_hole", "netgear", "asuswrt", "tplink_router", "upnp"]);
const CONFIRM = new Set(["home_connect", "hon", "haier", "kia_uvo", "hyundai_kia_connect", "mypyllant", "vaillant", "ebusd", "tuya_local",
  "tesla_fleet", "teslemetry", "bmw_connected_drive", "renault", "volvo_on_call"]);

// Gniazdka zasilające coś, czego „Cofnij” po godzinach nie naprawi (po nazwie), i sprzęty w trakcie cyklu (po poborze).
const CRITICAL = /lod[oó]wk|zamra[zż]|fridge|freezer|vaillant|koci[oł]|boiler|studni|akwari/i;
const CYCLE = /pralk|zmywar|suszar|washer|dishwash|dryer/i;

/** Klasa ryzyka przełącznika; watts = pobór gniazdka (sprzęt w trakcie cyklu wyłączany z potwierdzeniem). */
export function riskOf(ctx: Ctx, id: string, watts?: number | null): Risk {
  const p = ctx.hass.entities[id]?.platform ?? "";
  if (INFRA.has(p)) return "admin";
  if (CONFIRM.has(p)) return "confirm";
  if (!id.startsWith("switch.")) return "now";
  const name = `${entityName(ctx.hass, id)} ${id}`;
  if (CRITICAL.test(name)) return "confirm";
  if (CYCLE.test(name) && (watts ?? 0) > 5 && ctx.hass.states[id]?.state === "on") return "confirm";
  return "undo";
}

/** Brama z potwierdzeniem: dziecko zawsze, dorosły — gdy jego osoba jest poza domem. */
export function gateHold(ctx: Ctx): boolean {
  if (isChild(ctx)) return true;
  const me = ctx.mePerson ? ctx.hass.states[ctx.mePerson] : undefined;
  return Boolean(me && me.state !== "home");
}

export const HOLD_MS = 900;
const held = new WeakMap<Element, { timer: number; t0: number }>();

/** Przytrzymanie: akcja po HOLD_MS (pasek postępu z klasy .holding, wibracja); puszczenie wcześniej anuluje,
 *  krótkie dotknięcie podpowiada. Stan trzymany przy elemencie — przerysowanie w trakcie nie gubi licznika. */
export function holdHandlers(ctx: Ctx, run: () => void, hint: string) {
  const start = (el: HTMLElement) => {
    if (held.has(el)) return;
    el.classList.add("holding");
    navigator.vibrate?.(10);
    const timer = window.setTimeout(() => {
      held.delete(el);
      el.classList.remove("holding");
      el.classList.add("held");
      window.setTimeout(() => el.classList.remove("held"), 600);
      navigator.vibrate?.([20, 40, 20]);
      run();
    }, HOLD_MS);
    held.set(el, { timer, t0: Date.now() });
  };
  const stop = (el: HTMLElement, tap: boolean) => {
    const h = held.get(el);
    if (!h) return;
    window.clearTimeout(h.timer);
    held.delete(el);
    el.classList.remove("holding");
    if (tap && Date.now() - h.t0 < 400) ctx.actions.toast(hint);
  };
  const el = (e: Event) => e.currentTarget as HTMLElement;
  return {
    down: (e: PointerEvent) => { if (e.button === 0) start(el(e)); },
    up: (e: PointerEvent) => stop(el(e), true),
    cancel: (e: Event) => stop(el(e), false),
    keydown: (e: KeyboardEvent) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      if (!e.repeat) start(el(e));
    },
    keyup: (e: KeyboardEvent) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      stop(el(e), true);
    },
    menu: (e: Event) => e.preventDefault(),
  };
}

const holdGlyph = html`<svg class="hold-ico" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="27 11"></circle><circle cx="8" cy="8" r="1.9" fill="currentColor"></circle></svg>`;

/** Przycisk z potwierdzeniem przez przytrzymanie (bramy, zamek auta). */
export function holdButton(ctx: Ctx, label: string, aria: string, run: () => void, cls = ""): TemplateResult {
  const h = holdHandlers(ctx, run, `Przytrzymaj „${label}”, żeby potwierdzić`);
  return html`<button class="btn holdable ${cls}" type="button" aria-label="${aria} — przytrzymaj" title="Przytrzymaj, żeby potwierdzić"
    @pointerdown=${h.down} @pointerup=${h.up} @pointercancel=${h.cancel} @pointerleave=${h.cancel}
    @keydown=${h.keydown} @keyup=${h.keyup} @contextmenu=${h.menu}><i class="hold-fill" aria-hidden="true"></i><span>${holdGlyph}${label}</span></button>`;
}

export const st = (ctx: Ctx, id?: string | null) => (id ? ctx.hass.states[id]?.state : undefined);

/** Bieżący cel pokoju: wartość profilu, który teraz działa, albo nastawa termostatu. */
export function targetNow(ctx: Ctx, r: Room): { z: number | null; p: ProfileNow; until?: number } {
  const p = profileNow(ctx.hass, r);
  // Temperatura chwilowa (− / + na karcie) ma pierwszeństwo, dopóki trwa; przy otwartym oknie i tak nie grzeje.
  const until = overrideUntil(ctx.hass, r);
  if (until !== null && p !== "okno" && r.helpers.chwilowa)
    return { z: ctx.pending.get(r.helpers.chwilowa) ?? num(ctx.hass.states[r.helpers.chwilowa]?.state), p, until };
  if (p && p !== "okno") return { z: profileValue(ctx.hass, r, p, ctx.pending), p };
  const pendingClimate = ctx.pending.get(`${r.climate}#t`);
  return { z: pendingClimate ?? climateTarget(ctx.hass, r), p };
}

export function nightNow(ctx: Ctx, r: Room): boolean {
  return hasProfiles(r) && profileAt(ctx.hass, r, ctx.nowMinute) === "e";
}

export const profileLabel = (ctx: Ctx, r: Room, p: ProfileNow): string =>
  p === null ? "termostat" : p === "e" ? (nightNow(ctx, r) ? "noc" : "poza domem") : PROFILE_NAME[p];

export function segments(ctx: Ctx, r: Room): Segment[] {
  const out: Segment[] = [];
  for (let m = 0; m < 1440; m += 10) {
    const k = profileAt(ctx.hass, r, m);
    if (out.length && out[out.length - 1].k === k) out[out.length - 1].minutes += 10;
    else out.push({ k, minutes: 10 });
  }
  return out;
}

export const dayline = (ctx: Ctx, r: Room, ticks = true) =>
  hasProfiles(r) ? timeline(segments(ctx, r), ctx.nowMinute, ticks) : nothing;

/** Czujnik „ostatnio widziany” (Zigbee2MQTT: sensor.<ieee>_last_seen) urządzenia termostatu — pamiętany na czas życia
 *  rejestru encji, żeby nie przeszukiwać go przy każdym przerysowaniu. */
let lastSeenCache: { key: unknown; map: Map<string, string | undefined> } | null = null;
function lastSeenOf(ctx: Ctx, climate: string): string | undefined {
  const h = ctx.hass;
  if (!lastSeenCache || lastSeenCache.key !== h.entities) lastSeenCache = { key: h.entities, map: new Map() };
  const m = lastSeenCache.map;
  if (!m.has(climate)) {
    const dev = h.entities[climate]?.device_id;
    m.set(climate, dev ? Object.values(h.entities).find((e) => e.device_id === dev && /^sensor\..+_last_seen$/.test(e.entity_id))?.entity_id : undefined);
  }
  return m.get(climate);
}

/** Termostat milczy ponad 2 h (głowica Zigbee bez kontaktu reguluje według starego pomiaru): godziny ciszy, inaczej null.
 *  Bez czujnika „ostatnio widziany” albo bez jego wartości — null (nic nie wiemy, nie alarmujemy). */
export function silentHours(ctx: Ctx, r: Room): number | null {
  const id = r.climate ? lastSeenOf(ctx, r.climate) : undefined;
  const t = id ? Date.parse(ctx.hass.states[id]?.state ?? "") : NaN;
  if (!Number.isFinite(t)) return null;
  const h = (Date.now() - t) / 3_600_000;
  return h > 2 ? h : null;
}

/** Kiedy pokój dojdzie do celu przy obecnym tempie (regresja z ~75 min czujnika pokoju; tylko gdy rośnie ≥ 0,1 °C/h
 *  i zostało ≤ 6 h). Bez czujnika pokoju (sam pomiar głowicy) — null. */
export function etaToTarget(ctx: Ctx, r: Room, t: number | null, z: number | null): number | null {
  if (!r.temp || t === null || z === null || z - t < 0.15) return null;
  const now = Date.now(), t0 = now - 75 * 60_000;
  const pts: Array<[number, number]> = [];
  for (const [ts, v] of ctx.hist.series(ctx.hass, r.temp)) {
    const n = num(v);
    if (n !== null) pts.push([ts, n]);
  }
  const before = pts.filter(([ts]) => ts < t0).pop();
  const series: Array<[number, number]> = [...(before ? [[t0, before[1]] as [number, number]] : []), ...pts.filter(([ts]) => ts >= t0), [now, t]];
  if (series.length < 3 || series[series.length - 1][0] - series[0][0] < 30 * 60_000) return null;
  const xs = series.map(([ts]) => (ts - t0) / 3_600_000), ys = series.map(([, v]) => v);
  const mx = xs.reduce((a, b) => a + b, 0) / xs.length, my = ys.reduce((a, b) => a + b, 0) / ys.length;
  let sxy = 0, sxx = 0;
  xs.forEach((x, i) => { sxy += (x - mx) * (ys[i] - my); sxx += (x - mx) ** 2; });
  const slope = sxx > 0 ? sxy / sxx : 0; // °C na godzinę
  if (slope < 0.1) return null;
  const hours = (z - t) / slope;
  return hours <= 6 ? now + hours * 3_600_000 : null;
}

/** Co zrobić, gdy głowica milczy: przy słabej baterii — wymiana, inaczej zasięg Zigbee. */
export function lostAdvice(ctx: Ctx, r: Room): string {
  const b = num(st(ctx, r.battery));
  if (b !== null && b < 20) return `bateria ${Math.round(b)}% — wymień baterie w głowicy`;
  return b !== null
    ? `bateria ${Math.round(b)}% — sprawdź zasięg Zigbee (router bliżej albo zdejmij i załóż głowicę)`
    : "sprawdź baterie i zasięg Zigbee";
}

export function chip(ctx: Ctx, r: Room): TemplateResult {
  const c = ctx.hass.states[r.climate];
  const cisza = silentHours(ctx, r);
  if (cisza !== null)
    return html`<span class="chip lost" title="Głowica nie odzywa się od ${cisza < 10 ? cisza.toFixed(1).replace(".", ",") : Math.round(cisza)} h — reguluje według starej temperatury. Sprawdź baterie i zasięg Zigbee.">⚠ głowica nie odpowiada</span>`;
  if (r.windows.some((w) => st(ctx, w) === "on")) return html`<span class="chip window">${icon("win")} okno otwarte</span>`;
  if (!c || c.state === "off") return html`<span class="chip off">wyłączona</span>`;
  if (c.attributes.hvac_action === "heating") return html`<span class="chip heat">${flame} grzeje</span>`;
  return html`<span class="chip idle">ciepło, czeka</span>`;
}

export function delta(t: number | null, z: number | null): TemplateResult | typeof nothing {
  if (t === null || z === null) return nothing;
  const d = t - z;
  return d >= 0
    ? html`<span class="delta" style="color:var(--muted)">${f1(d)}° ponad celem</span>`
    : html`<span class="delta" style="color:var(--ember)">brakuje ${f1(-d)}°</span>`;
}

export { roomTemp };

// ---- urządzenia: wentylatory i osuszacze ----

export interface Device {
  kind: "fan" | "dehumidifier";
  entity: string;
  name: string;
  on: boolean;
  sub: string;
  state: string;
  periods: Array<[number, number]>;
  power?: string;
  energy?: string;
}

export function devices(ctx: Ctx, r: Room): Device[] {
  const out: Device[] = [];
  const hm = (t: number) => ctx.clock.hm(t);
  for (const f of r.fans) {
    const on = st(ctx, f) === "on";
    const periods = ctx.hist.periods(ctx.hass, f, (v) => v === "on");
    const last = periods[periods.length - 1];
    const sub = on
      ? `pracuje od ${hm(last ? last[0] : Date.parse(ctx.hass.states[f].last_changed))}`
      : last
        ? `ostatnio ${hm(last[0])}–${hm(last[1])}`
        : "nie pracował od doby";
    out.push({ kind: "fan", entity: f, name: "Wentylator", on, sub, state: on ? "pracuje" : "wył.", periods });
  }
  for (const d of r.dehumidifiers) {
    const h = ctx.hass.states[d.entity];
    if (!h) continue;
    const power = num(st(ctx, d.power));
    const working = h.attributes.action === "drying" || (power !== null && power > 5);
    const target = ctx.pending.get(`${d.entity}#h`) ?? num(h.attributes.humidity);
    const cur = num(h.attributes.current_humidity);
    const periods = d.power
      ? ctx.hist.periods(ctx.hass, d.power, (v) => (num(v) ?? 0) > 5)
      : ctx.hist.periods(ctx.hass, d.entity, (v) => v === "on");
    const tariff = ctx.opts.tariff ? st(ctx, ctx.opts.tariff) : undefined;
    const sub =
      h.state === "off"
        ? `wyłączony${tariff ? ` · taryfa ${tariff.toLowerCase()}` : ""}`
        : working
          ? `osusza do ${target ?? "—"}%${power !== null ? ` · ${Math.round(power)} W` : ""}`
          : `${cur === null ? "—" : Math.round(cur)}% przy celu ${target ?? "—"}%, czeka`;
    out.push({
      kind: "dehumidifier",
      entity: d.entity,
      name: "Osuszacz",
      on: working,
      sub,
      state: h.state === "off" ? "wył." : working ? "osusza" : "czuwa",
      periods,
      power: d.power,
      energy: d.energy,
    });
  }
  return out;
}

export const deviceRow = (d: Device) => html`<div class="dev ${d.on ? "on" : ""}">
  <span class="dico">${d.kind === "fan" ? fanIcon : dryIcon}</span>
  <span class="dtxt"><b>${d.name}</b><small>${d.sub}</small></span>
  <span class="dstate">${d.state}</span>
</div>`;

export const deviceIcon = (d: Device) => (d.kind === "fan" ? fanIcon : dryIcon);

export const workTime = (d: Device) => duration(sumPeriods(d.periods));

// ---- nazwy i formatowanie dla zakładek ----

export function deviceName(hass: Hass, id: string): string | undefined {
  const d = hass.entities[id]?.device_id;
  const dev = d ? hass.devices[d] : undefined;
  return dev ? (dev.name_by_user || dev.name || undefined) : undefined;
}

/** Nazwa do pokazania: bez numerów seryjnych, PPE czy identyfikatorów licznika (dłuższe ciągi cyfr) i bez prefiksu
 *  węzła ESPHome („miresphome16 - Plug UPS” → „UPS”). */
export function cleanName(name: string): string {
  const out = name
    .replace(/^[\w-]*\d+\s+[-–]\s+/, "")
    .split(/\s+/)
    .filter((word) => (word.match(/\d/g)?.length ?? 0) < 6)
    .join(" ")
    .replace(/^Plug\s+/i, "")
    .replace(/\s+(ID|nr|no\.?)\s*$/i, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  return out || name;
}

/** Nazwa encji bez nazwy urządzenia na początku (jak w nowych kartach HA). */
export function entityName(hass: Hass, id: string): string {
  const friendly = String(hass.states[id]?.attributes.friendly_name ?? id);
  const dev = deviceName(hass, id);
  const strip = (n: string) =>
    dev && n.toLowerCase().startsWith(dev.toLowerCase()) && n.length > dev.length + 1 ? n.slice(dev.length).replace(/^[\s\-–:]+/, "") : n;
  const reg = hass.entities[id]?.name;
  return cleanName(strip(reg || friendly));
}

/** „od 14:05”, „od wczoraj 18:30”, „od 12.10” — kiedy zaczął się obecny stan. */
export function sinceLabel(ctx: Ctx, t: number | string): string {
  const ms = typeof t === "number" ? t : Date.parse(t);
  const d = new Date(ms), today = new Date();
  today.setHours(0, 0, 0, 0);
  if (ms >= today.getTime()) return `od ${ctx.clock.hm(ms)}`;
  if (ms >= today.getTime() - 864e5) return `od wczoraj ${ctx.clock.hm(ms)}`;
  return `od ${d.getDate()}.${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export const unitOf = (hass: Hass, id?: string | null): string => (id ? hass.states[id]?.attributes.unit_of_measurement ?? "" : "");

/** „5 min”, „2 h 10 min”, „3 dni” od chwili. */
export function since(t: number | string): string {
  const ms = Date.now() - (typeof t === "number" ? t : Date.parse(t));
  const m = Math.max(0, Math.round(ms / 60000));
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  if (h < 48) return `${h} h${m % 60 ? ` ${m % 60} min` : ""}`;
  return `${Math.floor(h / 24)} dni`;
}

/** Encje urządzenia (bez ukrytych), opcjonalnie tylko z wybranych domen. */
export function deviceEntities(hass: Hass, deviceId: string | null | undefined, domains?: string[]): string[] {
  if (!deviceId) return [];
  return Object.values(hass.entities)
    .filter((e) => e.device_id === deviceId && !e.hidden && hass.states[e.entity_id] && (!domains || domains.includes(e.entity_id.split(".")[0])))
    .map((e) => e.entity_id);
}

export const deviceOf = (hass: Hass, id: string) => hass.entities[id]?.device_id ?? undefined;

/** Wartość z jednostką do pokazania („73 %”, „12 340 km”, „—”). */
export function valueText(hass: Hass, id: string | undefined, digits = 1): string {
  if (!id) return "—";
  const s = hass.states[id];
  if (!s || s.state === "unavailable" || s.state === "unknown") return "—";
  const n = num(s.state);
  const u = s.attributes.unit_of_measurement ?? "";
  if (n === null) return s.state;
  return `${n.toLocaleString("pl-PL", { maximumFractionDigits: Math.abs(n) >= 100 ? 0 : digits })}${u ? ` ${u}` : ""}`;
}

/**
 * Godzina jako dwie listy (00–23 i minuty co `step`) — format 24 h niezależnie od języka systemu.
 * Minuta spoza kroku (np. ustawiona w HA) też jest na liście, żeby nie zniknęła.
 */
export function timeSel(value: string, label: string, set: (v: string) => void, step = 10): TemplateResult {
  const [h = "00", m = "00"] = (value ?? "").split(":");
  const hours = [...Array(24).keys()].map((x) => String(x).padStart(2, "0"));
  const mins = [...new Set([...Array(60 / step).keys()].map((x) => String(x * step).padStart(2, "0")).concat(m))].sort();
  return html`<span class="tsel" role="group" aria-label=${label}>
    <select aria-label="${label}: godzina" @change=${(ev: Event) => set(`${(ev.target as HTMLSelectElement).value}:${m}`)}>
      ${hours.map((x) => html`<option value=${x} ?selected=${x === h}>${x}</option>`)}</select>:<select aria-label="${label}: minuty"
      @change=${(ev: Event) => set(`${h}:${(ev.target as HTMLSelectElement).value}`)}>
      ${mins.map((x) => html`<option value=${x} ?selected=${x === m}>${x}</option>`)}</select>
  </span>`;
}
