// Panel Hearth — zakładka Klimat. Pokoje z obszarów HA, trzy style kart, ustawienia na urządzeniu.

import { LitElement, html, nothing, type PropertyValues } from "lit";
import { property, query, state } from "lit/decorators.js";
import { clock, num } from "./format";
import { StatsStore } from "./data/stats";
import { RowsStore } from "./data/health";
import { AttentionSync } from "./data/attention";
import { DAYS, EbusdTimers, circuits, validate, writes, type Circuit, type Slot } from "./data/ebusd";
import type { SchedEdit } from "./views/boiler";
import { HistoryStore } from "./history";
import { climateTarget, discoverRooms, hasProfiles, overrideUntil, profileNow, profileValue, PROFILE_HELPER, tempSeries, type Profile, type Room } from "./model";
import { skyPhase, skyWeather } from "./sky";
import { styles } from "./styles";
import { gearIcon, menuIcon } from "./svg";
import type { Hass, HealthProfile, Look, Me, Options, PanelInfo, Role, Route, Style, Tab } from "./types";
import type { Actions, CouponKind, CouponView, Ask, Ctx } from "./views/common";
import { devices, motionOn } from "./views/common";
import { detail } from "./views/detail";
import { dial } from "./views/dials";
import { house } from "./views/house";
import { listHeader, row } from "./views/list";
import { outdoor } from "./views/outdoor";
import { tile } from "./views/tiles";
import { boilerView } from "./views/boiler";
import { gasIds, gasView } from "./views/gas";
import { SHIP_DOMAIN, hasShipments } from "./data/shipments";
import { shipmentsView } from "./views/shipments";
import { loyaltyPage } from "./views/loyalty";
import { energyView } from "./views/energy";
import { homeView, lidlCoupons, loyaltyCard, loyaltySources, paybackCoupons, paybackHistory, personInfo, receiptsView, tileMap, toggleFor, wasteToggles } from "./views/home";
import { houseHumidityIds, liveHouse } from "./views/livehouse";
import { attentionView, visibleAttention } from "./views/attention";
import { ADMIN_TABS, CHILD_TABS, NAV_ICONS, PHONE_BAR, SECTIONS, sectionsFor, subLinks, type Page, type Section } from "./nav";
import { neonRoom } from "./views/neonroom";
import { metersView } from "./views/meters";
import { activeAlerts, alertsView } from "./views/alerts";
import { bringLists, hasShopping, shoppingView, toBuy } from "./views/shopping";
import { camerasView } from "./views/cameras";
import { networkView, speedIds } from "./views/network";
import { proxmoxView } from "./views/proxmox";
import { switchesView } from "./views/switches";
import { carsView, robotsView } from "./views/vehicles";
import { healthView } from "./views/health";
import { appliancesView, cycleSources } from "./views/appliances";

const STYLES: Style[] = ["tiles", "list", "dials", "rings"];
const TABS: Tab[] = ["home", "shopping", "climate", "switches", "energy", "boiler", "meters", "network", "cameras", "cars", "robots", "proxmox", "health", "appliances", "agent", "alerts"];
const TAB_INFO: Record<Tab, [slug: string, label: string]> = {
  home: ["dom", "Dom"],
  shopping: ["zakupy", "Zakupy"],
  climate: ["klimat", "Klimat"],
  switches: ["przelaczniki", "Przełączniki"],
  energy: ["energia", "Energia"],
  boiler: ["kociol", "Kocioł"],
  meters: ["liczniki", "Liczniki"],
  network: ["siec", "Sieć"],
  cameras: ["kamery", "Kamery"],
  cars: ["auta", "Auta"],
  robots: ["roboty", "Roboty"],
  proxmox: ["proxmox", "Proxmox"],
  health: ["zdrowie", "Zdrowie"],
  appliances: ["agd", "AGD"],
  agent: ["agent", "Agent"],
  alerts: ["alerty", "Alerty"],
};
const STYLE_INFO: Record<Style, [string, string]> = {
  tiles: ["Kafelki", "Łuk, wykres 24 h, oś dnia i urządzenia; ustawienia po kliknięciu."],
  list: ["Lista", "Wiersz na pokój, skala 16–28 °C. Najgęstszy, dobry na komputer."],
  dials: ["Pokrętła", "Kolorowe karty jak termostat, − / + na karcie. Dobry na telefon i tablet."],
  rings: ["Pierścienie", "Pierścień temperatury na pokój, szklana karta. W wyglądzie klasycznym — jak pokrętła."],
};
const FOOT: Record<Style, string> = {
  tiles: "Kolor liczby to temperatura: im cieplej, tym bardziej pomarańczowo. Łuk pokazuje 16–28 °C, kreska na łuku to cel. Wykres to ostatnie 24 godziny. Turkusowe urządzenie właśnie pracuje.",
  list: "Na skali kreska to cel, kropka to pomiar; pomarańczowy odcinek to brakujące stopnie. Wykres to ostatnie 24 godziny, pod nim plan dnia z kreską „teraz”.",
  dials: "Pierścień pokazuje 14–30 °C, białe kółko to cel. Tło karty ma kolor temperatury w pokoju. − / + zmienia cel profilu, który teraz działa.",
  rings: "Pierścień pokazuje temperaturę w skali 14–28 °C, kropka to cel, kolor zmienia się od chłodnego cyjanu do ciepłego żaru. Kliknij pokój, żeby zobaczyć ustawienia.",
};
const STYLE_KEY = "hearth.style";
const ACCENT_KEY = "hearth.accent";
const LOOK_KEY = "hearth.look";
const FX_KEY = "hearth.fx";
const noop = () => {};
// Karty, które wjeżdżają przy zmianie strony (Neon z efektami).
const ENTER_CARDS = ".lh, .attn, .house, .shop, .outdoor > *, .grid > *, .cards > *, .cams > *, .sec > .ocell, .hpeople > *";
const LOOKS: Look[] = ["classic", "neon"];
const FXS = ["on", "off"] as const;
type Fx = (typeof FXS)[number];
/** Wybór zapisany na tym urządzeniu, o ile to jedna z dozwolonych wartości. */
function readChoice<T extends string>(key: string, allowed: readonly T[]): T | null {
  try {
    const v = localStorage.getItem(key) as T | null;
    return v && allowed.includes(v) ? v : null;
  } catch {
    return null;
  }
}
/** Kolory wiodące: [nazwa, jasny motyw, ciemny motyw]. Własny = „#rrggbb” (ten sam w obu motywach). */
export const ACCENTS: Record<string, [string, string, string]> = {
  ember: ["Żar (domyślny)", "#cf5a1e", "#ff8a4c"],
  frost: ["Niebieski", "#2f6fb3", "#74aef0"],
  air: ["Morski", "#0e7c84", "#55d0d8"],
  ok: ["Zielony", "#2f8a4f", "#5cc982"],
  bath: ["Fioletowy", "#8a4fb8", "#c393ec"],
  rose: ["Malinowy", "#c2185b", "#f06292"],
  slate: ["Grafitowy", "#475569", "#a3b1c2"],
  neon: ["Neon (cyjan)", "#0e7490", "#26e0ff"],
  theme: ["Kolor motywu HA", "var(--primary-color, #03a9f4)", "var(--primary-color, #03a9f4)"],
};
const isHex = (v: unknown): v is string => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v);
const accentName = (v: string) => (ACCENTS[v]?.[0] ?? (isHex(v) ? `własny ${v}` : ACCENTS.ember[0]));

/** Kolor tekstu na tle akcentu: biały albo ciemny, zależnie od jasności (WCAG). */
function onAccent(color: string): string {
  const m = color.trim().match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i) ?? color.match(/rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/i);
  if (!m) return "#fff";
  const hex = color.trim().startsWith("#");
  const [r, g, b] = m.slice(1, 4).map((x) => (hex ? parseInt(x, 16) : Number(x)));
  const lin = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  // Kontrast z bielą vs z ciemnym tekstem (#16202b, luminancja ≈ 0,014).
  return 1.05 / (L + 0.05) >= (L + 0.05) / 0.064 ? "#fff" : "#16202b";
}

function readAccent(): string | null {
  try {
    const v = localStorage.getItem(ACCENT_KEY);
    return v && (ACCENTS[v] || isHex(v)) ? v : null;
  } catch {
    return null;
  }
}
const UI_KEY = "hearth.ui";
const cardIcon = html`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"></rect><path d="M3 10h18M7 15h4"></path></svg>`;
/** Identyfikator etykiety HA z nazwy (jak w HA: małe litery, bez polskich znaków, „_” zamiast reszty). */
const labelSlug = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l").replace(/Ł/g, "L").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
const FONTS_ID = "hearth-fonts";
/** Czcionki z integracji (www/fonts obok panelu, ten sam parametr wersji) — bez zapytań do Google Fonts. */
const FONTS_URL = (() => {
  const u = new URL("fonts/fonts.css", import.meta.url);
  u.search = new URL(import.meta.url).search;
  return u.href;
})();

function readUi(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(UI_KEY) ?? "{}") ?? {};
  } catch {
    return {};
  }
}

function readStyle(): Style | null {
  try {
    const s = localStorage.getItem(STYLE_KEY) as Style | null;
    return s && STYLES.includes(s) ? s : null;
  } catch {
    return null;
  }
}

let announced = false;

const roundStep = (v: number, step: number) => Math.round(v / step) * step;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export class HearthPanel extends LitElement {
  static styles = styles;

  @property({ attribute: false }) hass?: Hass;
  @property({ type: Boolean, reflect: true }) narrow = false;
  @property({ attribute: false }) panel?: PanelInfo;
  @property({ attribute: false }) route?: Route;

  @state() private open: string | null = null;
  /** Kim jest to konto (/api/hearth/me): undefined = jeszcze nie wiadomo, null = brak odpowiedzi (starsza integracja). */
  @state() private me?: Me | null;
  private meFor?: PanelInfo;
  @state() private labelNames = new Map<string, string>();
  @state() private cols = 1;
  @state() private localStyle: Style | null = readStyle();
  @state() private localAccent: string | null = readAccent();
  @state() private localLook: Look | null = readChoice(LOOK_KEY, LOOKS);
  @state() private localFx: Fx | null = readChoice(FX_KEY, FXS);
  @state() private toastText = "";
  @state() private toastAction?: { label: string; run: () => void };
  @state() private ui: Record<string, string> = readUi();
  @state() private person: string | null = null;
  /** Automat i konto, których lista kuponów albo karta jest otwarta w oknie. */
  @state() private coupons: { kind: CouponKind; konto: string; view: CouponView } | null = null;
  @state() private sched: SchedEdit | null = null;
  @state() private asking: Ask | null = null;
  /** Adresy stron kurierów (z kodem dostępu) — tylko w pamięci, bez localStorage. */
  @state() private links: Record<string, string> = {};
  private ebusd = new EbusdTimers();
  private attn = new AttentionSync();

  @query("dialog.set:not(.more)") private dialog?: HTMLDialogElement;
  @query("dialog.more") private moreDialog?: HTMLDialogElement;
  @query("dialog.pdlg") private personDialog?: HTMLDialogElement;
  @query("dialog.pbdlg") private couponsDialog?: HTMLDialogElement;
  private mapCard?: HTMLElement & { hass?: Hass };
  private mapFor: string | null = null;

  private hist = new HistoryStore();
  private stats = new StatsStore();
  private rows = new RowsStore();
  private pending = new Map<string, number>();
  private timers = new Map<string, number>();
  private roomsCache?: { key: unknown[]; rooms: Room[] };
  private tick?: number;
  private lastTick = 0;
  private lastDark?: boolean;
  private lastAccent?: string;
  private lastLook?: Look;
  private toastTimer?: number;
  private resize?: ResizeObserver;

  private get options(): Options {
    return { style: "tiles", ...(this.panel?.config?.options ?? {}) } as Options;
  }

  /** Adres Asystenta dla tego konta: z /api/hearth/me (serwer sprawdza konto); starsza integracja — z opcji. */
  private get agentUrl(): string | null {
    return this.me === undefined ? null : this.me ? this.me.agent_url : (this.options.agent_url ?? null);
  }

  /** Osoby Zdrowia widoczne dla tego konta (administrator — wszystkie, dorosły — swoja i dzieci, dziecko — swoja). */
  private get healthList(): HealthProfile[] {
    return this.me?.health ?? (this.me === null ? (this.panel?.config?.health ?? []) : []);
  }

  /** Osoba (person.*) przypisana do zalogowanego konta. */
  private get mePerson(): string | undefined {
    const uid = this.hass?.user?.id;
    if (!this.hass || !uid) return undefined;
    const states = this.hass.states;
    return Object.keys(states).find((id) => id.startsWith("person.") && states[id]?.attributes.user_id === uid);
  }

  /** Rola konta: z /api/hearth/me; zanim przyjdzie albo gdy zawiedzie — ta sama reguła z konfiguracji panelu
   *  (bez dostępu > administrator > dziecko z opcji „Dzieci” > dorosły), żeby dziecko nie widziało przez chwilę panelu dorosłego. */
  private get accountRole(): Role {
    if (this.me) return this.me.role;
    const u = this.hass?.user;
    const deny = (this.options.deny_users ?? []).map((x) => String(x).trim().toLowerCase());
    if (u?.name && deny.includes(u.name.trim().toLowerCase())) return "denied";
    if (u?.is_admin) return "admin";
    const p = this.mePerson;
    return p && (this.options.children ?? []).includes(p) ? "child" : "adult";
  }

  /** Obszary „mojego pokoju”: etykieta obszaru = osoba przypisana do konta (identyfikator encji, imię albo nazwa etykiety). */
  private get myAreas(): string[] {
    const h = this.hass, p = this.mePerson;
    if (!h || !p) return [];
    const name = String(h.states[p]?.attributes.friendly_name ?? "");
    const keys = new Set([p.slice(7), labelSlug(name), labelSlug(name.split(/\s+/)[0] ?? "")].filter(Boolean));
    const match = (l: string) => keys.has(l) || keys.has(labelSlug(this.labelNames.get(l) ?? ""));
    return Object.values(h.areas).filter((a) => (a.labels ?? []).some(match)).map((a) => a.area_id);
  }

  private get tabs(): Tab[] {
    // Kolejność z opcji (kolejność wyboru); nieznane pomijamy. Bez wyboru: wszystkie, poza Zakupami bez list.
    // Zawsze bez Asystenta, gdy konto go nie dostało, i bez Zdrowia, gdy nie widzi żadnej osoby (administrator widzi
    // pustą zakładkę z podpowiedzią). Technika (serwer, sieć) tylko dla administratora HA — także pod starym adresem.
    const isAdmin = Boolean(this.hass?.user?.is_admin);
    const allowed = (t: Tab) => (isAdmin || !ADMIN_TABS.includes(t)) && (t !== "agent" || Boolean(this.agentUrl))
      && (t !== "health" || this.healthList.length > 0 || (isAdmin && this.me !== undefined));
    const chosen = (this.options.tabs ?? []).filter((t, i, a) => TABS.includes(t) && a.indexOf(t) === i);
    // Zakupy bez wyboru zakładek: lista Bring!, karty lojalnościowe albo (dla dorosłych) przesyłki kurierów.
    const shop = (h: Hass) => hasShopping(h) || (this.accountRole !== "child" && hasShipments(h));
    const list = (chosen.length ? chosen : TABS.filter((t) => t !== "shopping" || (this.hass ? shop(this.hass) : false))).filter(allowed);
    // Profil Dziecko: Teraz, Zakupy, Mój pokój, Światła, Moje zdrowie.
    if (this.accountRole !== "child") return list;
    // Dziecko: Zakupy tylko z listą Bring! (karty lojalnościowe ma dorosły — sama karta to pusta zakładka).
    return list.filter((t) => CHILD_TABS.includes(t) && (t !== "shopping" || (this.hass ? bringLists(this.hass).length > 0 : false)));
  }

  private get tab(): Tab {
    const slug = (this.route?.path ?? "").split("/").filter(Boolean)[0];
    const found = this.tabs.find((t) => TAB_INFO[t][0] === slug);
    return found ?? this.tabs[0];
  }

  /** Strona zakładki (/hearth/<zakładka>/<strona>): tylko znana, dostępna dla tego konta i z danymi — inaczej strona główna. */
  private get page(): string | undefined {
    const slug = (this.route?.path ?? "").split("/").filter(Boolean)[1];
    if (!slug) return undefined;
    const tab = this.tab;
    const p = SECTIONS.flatMap((s) => s.pages?.[tab] ?? []).find((x) => x.id === slug);
    return p && this.pageOk(p) ? p.id : undefined;
  }

  private pageOk(p: Page): boolean {
    if (p.admin && !this.hass?.user?.is_admin) return false;
    if (p.adult && this.accountRole === "child") return false;
    if (p.needs === "shipments") return this.hass ? hasShipments(this.hass) : false;
    if (p.needs === "coupons") return this.hass ? loyaltySources(this.hass, "kupony").length > 0 : false;
    if (p.needs === "receipts") return this.hass ? loyaltySources(this.hass, "paragony").length > 0 : false;
    if (p.needs === "ebusd") return Boolean(this.options.ebusd_zone_topic);
    if (p.needs === "gas") return this.hass ? gasIds({ hass: this.hass, opts: this.options, refresh: () => this.requestUpdate() } as Ctx).length > 0 : false;
    return true;
  }

  private get cardStyle(): Style {
    const s = this.localStyle ?? this.options.style;
    return STYLES.includes(s) ? s : "tiles";
  }

  /** Styl kart pokoi faktycznie rysowany: pierścienie są kartą neonu — w wyglądzie klasycznym zastępują je pokrętła. */
  private get roomStyle(): Style {
    const s = this.cardStyle;
    return s === "rings" && this.look !== "neon" ? "dials" : s;
  }

  /** Wygląd: urządzenie > opcje integracji > klasyczny. */
  private get look(): Look {
    const l = this.localLook ?? this.options.look;
    return l && LOOKS.includes(l) ? l : "classic";
  }

  /** Efekty ruchu neonu: wybór urządzenia, a bez niego pełne na dużym ekranie i spokojnie na telefonie. */
  private get fx(): boolean {
    return this.localFx ? this.localFx === "on" : !this.narrow;
  }

  /** Neon jest zawsze ciemny; klasyczny idzie za motywem HA. */
  private get dark(): boolean {
    return this.look === "neon" || Boolean(this.hass?.themes?.darkMode);
  }

  connectedCallback() {
    super.connectedCallback();
    // Safari na iOS stosuje :active (reakcję na dotyk) tylko, gdy ktoś nasłuchuje dotyku.
    this.addEventListener("touchstart", noop, { passive: true });
    window.addEventListener("popstate", this.onPop);
    // Odświeżenie strony z otwartym arkuszem: wpis w historii został, więc arkusz też wraca.
    if (history.state?.hearthSheet) this.open = history.state.hearthSheet;
    if (!announced) {
      announced = true;
      // Wersja z manifest.json (przychodzi w konfiguracji panelu) — jak baner w naszych kartach.
      console.info(
        `%c HEARTH %c v${this.panel?.config?.version ?? "?"} `,
        "color:#fff;background:#cf5a1e;font-weight:700;border-radius:3px 0 0 3px",
        "color:#cf5a1e;background:#fff3ea;font-weight:700;border-radius:0 3px 3px 0",
      );
    }
    if (!document.getElementById(FONTS_ID)) {
      const link = Object.assign(document.createElement("link"), { id: FONTS_ID, rel: "stylesheet", href: FONTS_URL });
      document.head.append(link);
    }
    // Co minutę przerysowanie (czas, oś dnia); na zakładkach z obrazem z kamer co 5 s (nowy podgląd).
    this.tick = window.setInterval(() => {
      if (["cameras", "robots"].includes(this.tab) || Date.now() - this.lastTick > 60e3) {
        this.lastTick = Date.now();
        this.requestUpdate();
      }
    }, 5000);
    this.resize = new ResizeObserver(() => this.measure());
    this.resize.observe(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("popstate", this.onPop);
    this.sheetShown = this.sheetLeaving = false;
    this.sheetDrag = null;
    this.ebusd.disconnect();
    this.attn.disconnect();
    window.clearInterval(this.tick);
    this.resize?.disconnect();
  }

  private rooms(): Room[] {
    const h = this.hass!;
    const key = [h.entities, h.devices, h.areas, this.panel];
    if (this.roomsCache && this.roomsCache.key.every((k, i) => k === key[i])) return this.roomsCache.rooms;
    const rooms = discoverRooms(h, this.options);
    this.roomsCache = { key, rooms };
    return rooms;
  }

  protected willUpdate(changed: PropertyValues<this>) {
    // Niepotwierdzona zmiana nie przechodzi na inną stronę.
    if (changed.has("route")) this.asking = null;
    if (changed.has("hass") && this.hass) {
      // Zmiana zapisana w HA = koniec wartości „w locie”.
      for (const [key, value] of this.pending) {
        const [id, kind] = key.split("#");
        const s = this.hass.states[id];
        const actual = kind === "t" ? num(s?.attributes.temperature) : kind === "h" ? num(s?.attributes.humidity) : num(s?.state);
        if (actual !== null && Math.abs(actual - value) < 1e-6) this.pending.delete(key);
      }
    }
    this.toggleAttribute("dark", this.dark);
    this.toggleAttribute("neon", this.look === "neon");
    this.toggleAttribute("fx", this.look === "neon" && this.fx);
  }

  /** Strona, której karty już wjechały (zakładka/strona). */
  private entered = "";

  /** Karty wjeżdżają kolejno, raz na zmianę strony. WAAPI zamiast klasy w CSS: karty tworzone później (otwarcie pokoju,
   *  nowe dane) nie wjeżdżają, a włączenie efektów niczego nie odgrywa hurtem. */
  private enterCards() {
    const view = `${this.tab}/${this.page ?? ""}`;
    if (!this.hass || view === this.entered) return;
    const all = [...(this.renderRoot.querySelector(".col")?.querySelectorAll<HTMLElement>(ENTER_CARDS) ?? [])];
    const cards = all.filter((c) => !c.closest(".sheet") && !all.some((o) => o !== c && o.contains(c)));
    this.entered = cards.length ? view : ""; // bez kart (np. ramka Asystenta) — następna strona z kartami wjedzie
    if (!motionOn(this)) return;
    cards.forEach((card, i) => {
      // Rysunek domu tylko się rozjaśnia — jest duży i przewija się w bok.
      const from = card.classList.contains("lh") ? { opacity: 0 } : { opacity: 0, translate: "0 8px" };
      card.animate([from, { opacity: 1, translate: "0 0" }],
        { duration: 260, delay: Math.min(i, 5) * 40, easing: "cubic-bezier(.23, 1, .32, 1)", fill: "backwards" });
    });
  }

  // ——— Arkusz pokoju (telefon): własny wpis w historii („Wstecz” zamyka arkusz) i przeciąganie w dół ———

  /** Czy arkusz był na ekranie po ostatnim rysowaniu. */
  private sheetShown = false;
  /** Trwa zamykanie przez history.back() — drugie puknięcie nie może cofnąć jeszcze dalej. */
  private sheetLeaving = false;
  /** Przeciąganie poza stanem Lit: nowe dane z HA w trakcie gestu go nie przerywają. */
  private sheetDrag: { id: number; y0: number; t0: number; dy: number } | null = null;

  /** Arkusz właśnie się pojawił: fokus do środka (Escape zamyka) i wpis w historii. Sprawdzany po każdym rysowaniu,
   *  bo po openRoom() arkusz jest dopiero, gdy HA poda nową trasę. */
  private syncSheet() {
    const sheet = this.renderRoot.querySelector<HTMLElement>(".sheet");
    const appeared = Boolean(sheet) && !this.sheetShown;
    this.sheetShown = Boolean(sheet);
    if (!appeared) return;
    this.sheetDrag = null; // gest przerwany zniknięciem arkusza (Escape, „Wstecz”) nie blokuje następnych
    sheet!.focus();
    if (!history.state?.hearthSheet) history.pushState({ hearthSheet: this.open }, "");
  }

  private readonly onPop = () => {
    if (history.state?.dialog) return; // krok wewnątrz okna HA — arkusz pod nim zostaje
    const room = history.state?.hearthSheet as string | undefined;
    // Zamknięcie okna HA otwartego nad arkuszem też cofa historię — wtedy wracamy na wpis arkusza i on zostaje.
    if (room) {
      if (this.narrow && !this.open) this.open = room;
    } else if (this.narrow || this.sheetLeaving) this.open = null;
    this.sheetLeaving = false;
  };

  /** Jedno zamknięcie pokoju (przycisk, tło, Escape, przeciągnięcie) — zdejmuje też wpis arkusza z historii. */
  private closeRoom() {
    if (this.sheetLeaving) return;
    if (history.state?.hearthSheet) {
      this.sheetLeaving = true;
      history.back();
    } else this.open = null;
  }

  private sheetDown(e: PointerEvent) {
    const sheet = e.currentTarget as HTMLElement;
    const target = e.target as Element;
    // Uchwyt i nagłówek z nazwą pokoju (z nagłówka arkusz i tak się nie przewija — touch-action: none).
    const handle = target.closest(".sheet-top, .dhead");
    if (this.sheetDrag || this.sheetLeaving || !e.isPrimary || e.button !== 0 || !handle || target.closest("button, a, input, select")) return;
    sheet.setPointerCapture(e.pointerId);
    this.sheetDrag = { id: e.pointerId, y0: e.clientY, t0: e.timeStamp, dy: 0 };
    this.sheetEase(sheet, false);
  }

  private sheetMove(e: PointerEvent) {
    const d = this.sheetDrag;
    if (d?.id !== e.pointerId) return;
    const raw = e.clientY - d.y0;
    d.dy = raw > 0 ? raw : -Math.sqrt(-raw); // w górę arkusz stawia coraz większy opór
    this.sheetAt(e.currentTarget as HTMLElement, d.dy);
  }

  /** Koniec gestu: daleko (ćwierć wysokości) albo szybkie machnięcie w dół zamyka, reszta wraca na miejsce. */
  private sheetUp(e: PointerEvent) {
    const sheet = e.currentTarget as HTMLElement;
    const d = this.sheetDrag;
    // Przechwycenie wskaźnika zabiera je najpierw dziecku — to „utracone” nie kończy gestu.
    if (d?.id !== e.pointerId || (e.type === "lostpointercapture" && e.target !== sheet)) return;
    this.sheetDrag = null;
    const flick = d.dy > 24 && d.dy / Math.max(e.timeStamp - d.t0, 1) > 0.4; // px na milisekundę
    if (e.type !== "pointerup" || !(flick || d.dy > sheet.offsetHeight / 4)) {
      this.sheetEase(sheet, true);
      this.sheetAt(sheet, 0);
    } else if (matchMedia("(prefers-reduced-motion: reduce)").matches) this.closeRoom();
    else {
      const out = { duration: 200, easing: "cubic-bezier(.32, .72, 0, 1)", fill: "forwards" as const };
      this.renderRoot.querySelector(".sheet-bg")?.animate([{ opacity: 0 }], out);
      sheet.animate([{ translate: "0 100%" }], out).finished.then(() => this.closeRoom(), () => {});
    }
  }

  /** Przesunięcie przez `translate`, nie `transform` — ten drugi nadpisuje animacja wejścia arkusza. */
  private sheetAt(sheet: HTMLElement, dy: number) {
    sheet.style.translate = dy ? `0 ${dy}px` : "";
    const bg = this.renderRoot.querySelector<HTMLElement>(".sheet-bg");
    if (bg) bg.style.opacity = dy > 0 ? String(1 - Math.min(dy / sheet.offsetHeight, 1)) : "";
  }

  /** Płynny powrót po puszczeniu; w trakcie ciągnięcia arkusz idzie za palcem bez opóźnienia. */
  private sheetEase(sheet: HTMLElement, on: boolean) {
    const ease = on && !matchMedia("(prefers-reduced-motion: reduce)").matches ? ".25s cubic-bezier(.32, .72, 0, 1)" : "";
    sheet.style.transition = ease && `translate ${ease}`;
    const bg = this.renderRoot.querySelector<HTMLElement>(".sheet-bg");
    if (bg) bg.style.transition = ease && `opacity ${ease}`;
  }

  protected updated(changed: PropertyValues<this>) {
    this.enterCards();
    this.syncSheet();
    // Rola, Asystent i osoby Zdrowia — po wczytaniu i po każdej nowej konfiguracji panelu (np. zmiana opcji).
    if (this.hass && this.panel && this.meFor !== this.panel) {
      this.meFor = this.panel;
      const ask = this.hass.callApi?.<Me>("GET", "hearth/me");
      if (ask)
        ask.then((m) => (this.me = m)).catch(() => {
          // Bez odpowiedzi: rola z konfiguracji panelu (accountRole), ponowienie za 30 s.
          this.me = null;
          window.setTimeout(() => { this.meFor = undefined; this.requestUpdate(); }, 30_000);
        });
      else this.me = null;
      // Nazwy etykiet (etykieta przemianowana na imię dziecka ma stary identyfikator) — raz na konfigurację.
      this.hass.callWS<Array<{ label_id: string; name: string }>>({ type: "config/label_registry/list" })
        .then((list) => { this.labelNames = new Map(list.map((l) => [l.label_id, l.name])); })
        .catch(() => undefined);
    }
    if ((changed as Map<string, unknown>).has("person") && this.person && !this.personDialog?.open) this.personDialog?.showModal();
    if ((changed as Map<string, unknown>).has("coupons") && this.coupons && !this.couponsDialog?.open) this.couponsDialog?.showModal();
    const dark = this.dark;
    const accent = this.applyAccent(dark);
    if (dark !== this.lastDark || accent !== this.lastAccent || this.look !== this.lastLook) {
      this.lastDark = dark;
      this.lastAccent = accent;
      this.lastLook = this.look;
      this.postTheme();
    }
    this.syncPersonMap();
    this.measure();
    if (!this.hass) return;
    const o = this.options;
    const tab = this.tab;
    const byTab: Record<Tab, Array<string | null | undefined>> = {
      climate: [
        ...this.rooms().flatMap((r) => [tempSeries(r), ...r.fans, ...r.dehumidifiers.flatMap((d) => [d.entity, d.power, d.energy])]),
        o.outdoor_temperature, o.outdoor_pressure, o.outdoor_illuminance, o.outdoor_pm25,
      ],
      // Teraz: historia sprzętów z cyklem (koniec prania / zmywania w „Wymaga uwagi”) i — w Neon — czujników wilgotności
      // Żywego domu (kropla „za wilgotno / za sucho od ponad 2 h”).
      home: [...cycleSources(this.hass, o).map((c) => c.id), ...(this.look === "neon" ? houseHumidityIds(this.hass, this.rooms(), [o.outdoor_humidity]) : [])], shopping: [],
      energy: [o.power_total, ...(o.phase_power ?? [])],
      boiler: [o.boiler_flow_temperature, o.boiler_flow_target, o.boiler_return_temperature, o.boiler_outdoor, o.dhw_temperature, o.boiler_modulation],
      network: [...(this.hass ? speedIds({ hass: this.hass, opts: o } as Ctx) : []), ...(o.net_status ?? [])],
      switches: [], cameras: [], cars: [], robots: [], proxmox: [], health: [], agent: [], alerts: [],
      appliances: (o.appliance_plugs ?? []).map((p) => p.power),
      meters: (o.meters ?? []).filter((id) => this.hass!.states[id]?.attributes.state_class === "measurement"),
    };
    const ids = byTab[tab].filter((x): x is string => Boolean(x));
    this.hist
      .ensure(this.hass, ids)
      .then((fresh) => fresh && this.requestUpdate())
      .catch(() => undefined);
  }

  /** Wybrany kolor wiodący (urządzenie > opcje integracji > domyślny) jako `--accent` na elemencie panelu. */
  private applyAccent(dark: boolean): string {
    const key = this.localAccent ?? (this.look === "neon" ? "neon" : (this.options.accent_color ?? "ember"));
    const preset = ACCENTS[key];
    const value = preset ? preset[dark ? 2 : 1] : isHex(key) ? key : ACCENTS.ember[dark ? 2 : 1];
    if (this.style.getPropertyValue("--accent") !== value) this.style.setProperty("--accent", value);
    const resolved = getComputedStyle(this).getPropertyValue("--accent").trim() || value;
    const on = onAccent(resolved);
    if (this.style.getPropertyValue("--on-accent") !== on) this.style.setProperty("--on-accent", on);
    return `${value}|${resolved}`;
  }

  private setAccent(v: string | null) {
    this.localAccent = v;
    try {
      if (v) localStorage.setItem(ACCENT_KEY, v);
      else localStorage.removeItem(ACCENT_KEY);
    } catch {
      /* pamięć przeglądarki niedostępna — wybór działa do odświeżenia */
    }
  }

  /** Motyw panelu (jasny / ciemny i kolory z motywu HA) do strony agenta w ramce — wygląda wtedy jak reszta panelu.
   *  Same kolory, nic poufnego, więc dowolny odbiorca. */
  private postTheme(frame?: HTMLIFrameElement | null) {
    const target = frame ?? this.renderRoot.querySelector<HTMLIFrameElement>("iframe.agent");
    if (!target?.contentWindow) return;
    const cs = getComputedStyle(this.renderRoot.querySelector(".wrap") ?? this);
    const vars = Object.fromEntries(
      ["--bg", "--surface", "--surface-2", "--line", "--fg", "--muted", "--faint", "--ember", "--ember-soft", "--accent", "--accent-soft", "--on-accent", "--ok", "--crit", "--shadow"]
        .map((v) => [v, cs.getPropertyValue(v).trim()]),
    );
    target.contentWindow.postMessage({ type: "hearth-theme", dark: this.dark, vars }, "*");
  }

  /** Pasek zakładek szerszy niż ekran: klasy `more` / `less` = wygaszona krawędź tam, gdzie zostały schowane zakładki. */
  private tabsEdge() {
    const nav = this.renderRoot.querySelector<HTMLElement>("nav.tabs");
    if (!nav) return;
    nav.classList.toggle("less", nav.scrollLeft > 2);
    nav.classList.toggle("more", nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 2);
  }

  private measure() {
    this.tabsEdge();
    const grid = this.renderRoot.querySelector<HTMLElement>(".grid");
    if (!grid) return;
    const n = getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length || 1;
    if (n !== this.cols) this.cols = n;
  }

  /** Komunikat na dole; z akcją (np. „Cofnij”) zostaje 6 s zamiast 4. */
  private toast(text: string, action?: { label: string; run: () => void }) {
    this.toastText = text;
    this.toastAction = action;
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => { this.toastText = ""; this.toastAction = undefined; }, action ? 6000 : 4000);
  }

  /** Wartość od razu na ekranie, zapis do HA po chwili (seria kliknięć = jedno wywołanie). */
  private setPending(key: string, value: number, send: () => Promise<unknown>) {
    this.pending.set(key, value);
    this.requestUpdate();
    window.clearTimeout(this.timers.get(key));
    this.timers.set(
      key,
      window.setTimeout(async () => {
        try {
          await send();
        } catch (err) {
          this.pending.delete(key);
          this.toast(`Nie udało się zapisać: ${(err as Error)?.message ?? err}`);
        }
        window.setTimeout(() => {
          if (this.pending.get(key) === value) {
            this.pending.delete(key);
            this.requestUpdate();
          }
        }, 15000);
      }, 700),
    );
  }

  private actions: Actions = {
    toggleRoom: (areaId) => {
      if (this.open === areaId) this.closeRoom();
      else this.open = areaId;
    },
    openRoom: (areaId) => {
      // Dziecko: tylko swój pokój („Mój pokój” i tak pokazuje wyłącznie jego obszary).
      if (this.accountRole === "child" && !this.myAreas.includes(areaId)) return;
      this.open = areaId;
      if (this.tabs.includes("climate")) this.navigate(`${this.route?.prefix ?? "/hearth"}/${TAB_INFO.climate[0]}`);
    },
    attnHide: (key, until) => {
      this.attn.hide(key, until);
      this.requestUpdate();
    },
    attnForget: (keys) => {
      this.attn.forget(keys);
      this.requestUpdate();
    },
    attnReset: () => {
      this.attn.reset();
      this.requestUpdate();
    },
    setUi: (key: string, value: string) => {
      this.ui = { ...this.ui, [key]: value };
      try {
        localStorage.setItem(UI_KEY, JSON.stringify(this.ui));
      } catch {
        /* bez pamięci przeglądarki */
      }
    },
    openPerson: (entity: string) => {
      this.person = entity;
    },
    openCoupons: (kind: CouponKind, konto: string, view: CouponView = "kupony") => {
      // Kupony i paragony mają strony w Zakupach — tam, z wybranym kontem; kod karty i historia punktów zostają w oknie.
      const page = view === "kupony" || view === "paragony" ? view : null;
      const p = page ? SECTIONS.find((s) => s.id === "zakupy")?.pages?.shopping?.find((x) => x.id === page) : undefined;
      if (page && p && this.tabs.includes("shopping") && this.pageOk(p)) {
        this.ui = { ...this.ui, [`zakupy.${page}`]: `${kind}:${konto}` };
        try { localStorage.setItem(UI_KEY, JSON.stringify(this.ui)); } catch { /* bez pamięci urządzenia */ }
        this.navigate(`${this.route?.prefix ?? "/hearth"}/${TAB_INFO.shopping[0]}/${page}`);
        return;
      }
      this.coupons = { kind, konto, view };
    },
    moreInfo: (entity: string) => {
      this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: entity }, bubbles: true, composed: true }));
    },
    stepProfile: (r: Room, p: Profile, delta: number) => {
      const id = r.helpers[PROFILE_HELPER[p]];
      const cur = profileValue(this.hass!, r, p, this.pending);
      if (!id || cur === null) return;
      const a = this.hass!.states[id].attributes;
      const v = clamp(roundStep(cur + delta, num(a.step) ?? 0.5), num(a.min) ?? 5, num(a.max) ?? 30);
      this.setPending(id, v, () => this.hass!.callService("input_number", "set_value", { entity_id: id, value: v }));
    },
    stepClimate: (r: Room, delta: number) => {
      const key = `${r.climate}#t`;
      const cur = this.pending.get(key) ?? climateTarget(this.hass!, r);
      if (cur === null) return;
      const a = this.hass!.states[r.climate].attributes;
      const v = clamp(roundStep(cur + delta, num(a.target_temp_step) ?? 0.5), num(a.min_temp) ?? 5, num(a.max_temp) ?? 30);
      this.setPending(key, v, () => this.hass!.callService("climate", "set_temperature", { entity_id: r.climate, temperature: v }));
    },
    stepNow: (r: Room, delta: number) => {
      const h = this.hass!, cw = r.helpers.chwilowa, cwd = r.helpers.chwilowaDo;
      const p = profileNow(h, r);
      if (!cw || !cwd) {
        if (p && p !== "okno") this.actions.stepProfile(r, p, delta);
        else this.actions.stepClimate(r, delta);
        return;
      }
      if (p === "okno") return;
      const until = overrideUntil(h, r);
      const prog = p ? profileValue(h, r, p, this.pending) : (this.pending.get(`${r.climate}#t`) ?? climateTarget(h, r));
      const base = until !== null ? (this.pending.get(cw) ?? num(h.states[cw]?.state) ?? prog) : prog;
      if (base === null) return;
      const v = clamp(roundStep(base + delta, 0.5), 5, 30);
      const two = (n: number) => String(n).padStart(2, "0");
      const d = new Date(until ?? Date.now() + 2 * 3_600_000);
      const end = `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}:00`;
      // Najpierw wartość, potem koniec — sterowanie pokoju przestawia głowicę dopiero, gdy chwilowa zaczyna działać.
      this.setPending(cw, v, async () => {
        await h.callService("input_number", "set_value", { entity_id: cw, value: v });
        if (until === null) await h.callService("input_datetime", "set_datetime", { entity_id: cwd, datetime: end });
      });
    },
    endOverride: (r: Room, keep: boolean) => {
      const h = this.hass!, cw = r.helpers.chwilowa, cwd = r.helpers.chwilowaDo;
      if (!cw || !cwd) return;
      const p = profileNow(h, r), v = num(h.states[cw]?.state);
      const save = keep && p && p !== "okno" && v !== null ? r.helpers[PROFILE_HELPER[p]] : undefined;
      (save ? h.callService("input_number", "set_value", { entity_id: save, value: v }) : Promise.resolve())
        .then(() => h.callService("input_datetime", "set_datetime", { entity_id: cwd, datetime: "2000-01-01 00:00:00" }))
        .then(() => this.toast(keep ? "Zapisane na stałe" : "Wraca program"))
        .catch((err) => this.toast(`Nie udało się: ${(err as Error)?.message ?? err}`));
    },
    stepHumidity: (entity: string, delta: number) => {
      const key = `${entity}#h`;
      const a = this.hass!.states[entity]?.attributes ?? {};
      const cur = this.pending.get(key) ?? num(a.humidity);
      if (cur === null) return;
      const v = clamp(cur + delta, Math.max(30, num(a.min_humidity) ?? 0), Math.min(90, num(a.max_humidity) ?? 100));
      this.setPending(key, v, () => this.hass!.callService("humidifier", "set_humidity", { entity_id: entity, humidity: v }));
    },
    openGateKept: (cover: string, keep: string) => {
      const h = this.hass!;
      h.callService("input_boolean", "turn_on", { entity_id: keep })
        .then(() => h.callService("cover", "open_cover", { entity_id: cover }))
        .catch((err) => this.toast(`Nie udało się: ${(err as Error)?.message ?? err}`));
    },
    call: (domain: string, service: string, data: Record<string, unknown>) => {
      this.hass!.callService(domain, service, data).catch((err) => this.toast(`Nie udało się: ${(err as Error)?.message ?? err}`));
    },
    stepNumber: (entity: string, delta: number) => {
      const a = this.hass!.states[entity]?.attributes ?? {};
      const cur = this.pending.get(entity) ?? num(this.hass!.states[entity]?.state);
      if (cur === null) return;
      const step = num(a.step) ?? Math.abs(delta);
      const v = clamp(Number((roundStep(cur + delta, step)).toFixed(6)), num(a.min) ?? -Infinity, num(a.max) ?? Infinity);
      const domain = entity.split(".")[0];
      this.setPending(entity, v, () => this.hass!.callService(domain, "set_value", { entity_id: entity, value: v }));
    },
    stepTarget: (entity: string, delta: number) => {
      const key = `${entity}#t`;
      const a = this.hass!.states[entity]?.attributes ?? {};
      const cur = this.pending.get(key) ?? num(a.temperature);
      if (cur === null) return;
      const v = clamp(roundStep(cur + delta, Math.abs(delta) || 0.5), num(a.min_temp) ?? 5, num(a.max_temp) ?? 80);
      const domain = entity.split(".")[0];
      const zone = this.options.ebusd_zone_topic?.replace(/\/+$/, "");
      if (zone && entity === this.options.climate_heating) {
        // Jak w starej karcie: w trybie ręcznym (heat_cool) zmiana temperatury dziennej, w Auto — Quick Veto,
        // bo zwykła nastawa wraca do harmonogramu przy najbliższym kroku sterownika.
        const pub = (topic: string, payload: string) => this.hass!.callService("mqtt", "publish", { topic: `${zone}${topic}/set`, payload });
        this.setPending(key, v, async () => {
          const t = String(v);
          if (this.hass!.states[entity]?.state === "heat_cool") return pub("ActualRoomTempDesired", t);
          // Kolejność jak w ebusd dla VRC720: najpierw temperatura Veto, potem włączenie trybu. Bez zapisu
          // ActualRoomTempDesired — sterownik ustawia go sam, a zapis z zewnątrz potrafi zakończyć Veto.
          await pub("QuickVetoTemp", t);
          return pub("SFMode", "veto");
        });
        return;
      }
      this.setPending(key, v, () => this.hass!.callService(domain, "set_temperature", { entity_id: entity, temperature: v }));
    },
    setHvac: (entity: string, mode: string) => {
      const domain = entity.split(".")[0];
      const water = domain === "water_heater";
      this.actions.call(domain, water ? "set_operation_mode" : "set_hvac_mode", water ? { entity_id: entity, operation_mode: mode } : { entity_id: entity, hvac_mode: mode });
      const zone = this.options.ebusd_zone_topic?.replace(/\/+$/, "");
      if (zone && entity === this.options.climate_heating && mode !== "off") this.actions.endVeto();
    },
    schedOpen: (c: Circuit, day: number, slots: Slot[]) => {
      const list = slots.length ? slots.map((s) => ({ ...s })) : [{ from: "06:00", to: "22:00", temp: c === "hwc" ? 45 : c === "zone" ? 21 : null }];
      if (c === "hwc") {
        // Jedna temperatura dla całego programu: bieżąca ze sterownika (zachowane wartości przedziałów bywają stare).
        const cfg = circuits(this.options.ebusd_zone_topic ?? "");
        const temp = parseFloat((cfg && this.ebusd.values.get(`${cfg.base}HwcTempDesired`)) || "") || list[0].temp;
        for (const s of list) s.temp = temp;
      }
      this.sched = { circuit: c, day, slots: list };
    },
    schedEdit: (slots: Slot[]) => {
      if (this.sched) this.sched = { ...this.sched, slots, error: undefined };
    },
    ask: (a: Ask | null) => {
      this.asking = a;
    },
    schedClose: () => {
      this.sched = null;
    },
    schedSave: async (days: number[]) => {
      const e = this.sched, cfg = circuits(this.options.ebusd_zone_topic ?? "");
      if (!e || !cfg) return;
      const withTemp = e.circuit !== "cc";
      const slots = [...e.slots].sort((a, b) => a.from.localeCompare(b.from));
      const err = validate(slots, withTemp);
      if (err) {
        this.sched = { ...e, slots, error: err };
        return;
      }
      const prefix = cfg.prefix[e.circuit];
      try {
        for (const d of days)
          for (const w of writes(cfg.base, prefix, DAYS[d], slots, withTemp))
            await this.hass!.callService("mqtt", "publish", { topic: w.topic, payload: w.payload });
        // Odczyt kontrolny: ebusd odpowie bieżącymi wartościami ze sterownika (zachowane tematy się zaktualizują).
        await this.hass!.callService("mqtt", "publish", { topic: `${cfg.base}${prefix}Timer_Timeframes/get`, payload: "" });
        for (const d of days)
          for (let i = 0; i < slots.length; i++)
            await this.hass!.callService("mqtt", "publish", { topic: `${cfg.base}${prefix}Timer_${DAYS[d]}${i}/get`, payload: "" });
        if (e.circuit === "hwc") await this.hass!.callService("mqtt", "publish", { topic: `${cfg.base}HwcTempDesired/get`, payload: "" });
        this.sched = null;
        this.toast(`Zapisano harmonogram (${days.length === 1 ? "1 dzień" : `${days.length} dni`}) — sterownik potwierdzi za kilka sekund.`);
      } catch (err) {
        this.sched = { ...e, error: `Nie udało się zapisać: ${(err as Error)?.message ?? err}` };
      }
    },
    endVeto: () => {
      const zone = this.options.ebusd_zone_topic?.replace(/\/+$/, "");
      if (zone) this.actions.call("mqtt", "publish", { topic: `${zone}SFMode/set`, payload: "auto" });
    },
    toast: (text: string, action?: { label: string; run: () => void }) => this.toast(text, action),
    dpdPage: async (number: string) => {
      this.links = { ...this.links, [number]: "" };
      try {
        const r = await this.hass!.callWS<{ response?: { url?: string } }>({
          type: "call_service",
          domain: SHIP_DOMAIN,
          service: "get_dpd_management_url",
          service_data: { tracking_number: number },
          return_response: true,
        });
        const url = r.response?.url ?? "";
        if (!url.startsWith("https://")) throw new Error("brak adresu");
        this.links = { ...this.links, [number]: url };
      } catch (err) {
        const { [number]: _, ...rest } = this.links;
        this.links = rest;
        this.toast(`Nie udało się pobrać strony DPD: ${(err as { message?: string })?.message ?? err}`);
      }
    },
    goTo: (tab: Tab, page?: string) => {
      if (this.tabs.includes(tab)) this.navigate(`${this.route?.prefix ?? "/hearth"}/${TAB_INFO[tab][0]}${page ? `/${page}` : ""}`);
      else this.toast(`Zakładka ${TAB_INFO[tab][1]} jest wyłączona w opcjach Hearth`);
    },
    openPath: (path: string) => this.navigate(path),
    saveNumbers: (values: Array<[string, number]>, done: string) => {
      Promise.all(values.map(([entity_id, value]) => this.hass!.callService(entity_id.split(".")[0], "set_value", { entity_id, value })))
        .then(() => this.toast(done))
        .catch((err) => this.toast(`Nie udało się zapisać: ${(err as Error)?.message ?? err}`));
    },
    toggleEntity: (entity: string) => {
      this.hass!.callService(entity.split(".")[0], "toggle", { entity_id: entity }).catch((err) =>
        this.toast(`Nie udało się przełączyć: ${(err as Error)?.message ?? err}`),
      );
    },
  };

  private setChoice(kind: "look" | "fx", v: string | null) {
    if (kind === "look") this.localLook = v as Look | null;
    else this.localFx = v as Fx | null;
    try {
      const key = kind === "look" ? LOOK_KEY : FX_KEY;
      if (v) localStorage.setItem(key, v);
      else localStorage.removeItem(key);
    } catch {
      /* pamięć przeglądarki niedostępna — wybór działa do odświeżenia */
    }
  }

  private setStyle(s: Style | null) {
    this.localStyle = s;
    try {
      if (s) localStorage.setItem(STYLE_KEY, s);
      else localStorage.removeItem(STYLE_KEY);
    } catch {
      /* pamięć przeglądarki niedostępna — wybór działa do odświeżenia */
    }
  }

  private navigate(path: string) {
    history.pushState(null, "", path);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }

  private couponsDialogTpl(ctx: Ctx) {
    const c = this.coupons;
    return html`<dialog class="set pdlg pbdlg" aria-labelledby="pb-tytul" @close=${() => (this.coupons = null)}
        @click=${(e: Event) => e.target === this.couponsDialog && this.couponsDialog?.close()}>
      ${c
        ? html`<div class="set-in">
            <div class="dhead"><h2 id="pb-tytul">${c.view === "karta" ? "Karta" : c.view === "paragony" ? "E-paragony" : c.view === "historia" ? "Historia punktów" : "Kupony"} ${{ lidl: "Lidl Plus", payback: "PAYBACK", biedronka: "Moja Biedronka" }[c.kind]}</h2>
              <button class="btn" type="button" @click=${() => this.couponsDialog?.close()}>Zamknij</button></div>
            ${c.view === "karta" ? this.cardSwitch(ctx, c) : nothing}
            ${c.view === "karta" ? loyaltyCard(ctx, c.kind, c.konto) : c.view === "paragony" ? receiptsView(ctx, c.kind, c.konto)
              : c.view === "historia" ? paybackHistory(ctx, c.konto)
              : c.kind === "lidl" ? lidlCoupons(ctx, c.konto) : paybackCoupons(ctx, c.konto)}
          </div>`
        : nothing}
    </dialog>`;
  }

  /** Okno karty: przełącznik między kartami (gdy jest ich kilka); wybór pamiętany na urządzeniu. */
  private cardSwitch(ctx: Ctx, c: { kind: CouponKind; konto: string; view: CouponView }) {
    const cards = loyaltySources(ctx.hass, "karta");
    if (cards.length < 2) return nothing;
    return html`<div class="seg2 cardsw" role="tablist" aria-label="Karta">${cards.map((k) => {
      const on = k.kind === c.kind && k.konto === c.konto;
      return html`<button type="button" role="tab" aria-selected=${on ? "true" : "false"} class=${on ? "on" : ""}
        @click=${() => { this.coupons = { ...c, kind: k.kind, konto: k.konto }; ctx.actions.setUi("zakupy.karta", `${k.kind}:${k.konto}`); }}>${k.label}</button>`;
    })}</div>`;
  }

  private personDialogTpl(ctx: Ctx) {
    const id = this.person;
    const p = id ? ctx.hass.states[id] : undefined;
    const lat = num(p?.attributes.latitude), lon = num(p?.attributes.longitude);
    const helpers = typeof (window as unknown as { loadCardHelpers?: unknown }).loadCardHelpers === "function";
    return html`<dialog class="set pdlg" aria-labelledby="osoba-tytul" @close=${() => (this.person = null)}
        @click=${(e: Event) => e.target === this.personDialog && this.personDialog?.close()}>
      ${id && p
        ? html`<div class="set-in">
            <div class="dhead"><h2 id="osoba-tytul">${p.attributes.friendly_name ?? id}</h2>
              <button class="btn" type="button" @click=${() => this.personDialog?.close()}>Zamknij</button></div>
            ${personInfo(ctx, id)}
            ${lat === null || lon === null
              ? nothing
              : helpers
                ? html`<div class="pmap" id="pmap"></div>`
                : tileMap(lat, lon, 15, ctx.ui.dark === "1")}
          </div>`
        : nothing}
    </dialog>`;
  }

  /** Mapa HA (ta sama co karta „Mapa”) w oknie osoby; tworzona raz na otwarcie, potem dostaje świeży `hass`. */
  private syncPersonMap() {
    const host = this.renderRoot.querySelector<HTMLElement>("#pmap");
    if (!this.person || !host) {
      this.mapFor = null;
      this.mapCard = undefined;
      return;
    }
    if (this.mapCard && this.mapFor === this.person) {
      this.mapCard.hass = this.hass;
      return;
    }
    const person = this.person;
    this.mapFor = person;
    const loader = (window as unknown as { loadCardHelpers?: () => Promise<{ createCardElement(c: object): HTMLElement & { hass?: Hass } }> }).loadCardHelpers;
    loader?.().then((h) => {
      if (this.person !== person) return;
      const card = h.createCardElement({ type: "map", entities: [{ entity: person }], default_zoom: 15, auto_fit: true, theme_mode: "auto" });
      card.hass = this.hass;
      card.style.cssText = "display:block;height:100%";
      host.replaceChildren(card);
      this.mapCard = card;
    });
  }

  private settings(ctx: Ctx) {
    const def = STYLES.includes(this.options.style) ? this.options.style : "tiles";
    const opt = (value: Style | null, title: string, sub: string) => html`<label class="opt">
      <input type="radio" name="styl" .checked=${this.localStyle === value} @change=${() => this.setStyle(value)} />
      <span><b>${title}</b><small>${sub}</small></span>
    </label>`;
    return html`<dialog class="set" aria-labelledby="ust-tytul" @click=${(e: Event) => e.target === this.dialog && this.dialog?.close()}>
      <div class="set-in">
        <h2 id="ust-tytul">Ustawienia panelu</h2>
        ${this.lookChooser()}
        <h3>Wygląd kart pokoi na tym urządzeniu</h3>
        <div role="radiogroup" style="display:grid;gap:8px">
          ${opt(null, "Jak w ustawieniach integracji", `teraz: ${STYLE_INFO[def][0]}`)}
          ${STYLES.map((s) => opt(s, STYLE_INFO[s][0], STYLE_INFO[s][1]))}
        </div>
        <div class="rule">Wybór zapamiętuje tylko to urządzenie (przeglądarka albo aplikacja). Styl domyślny dla wszystkich, czujniki na zewnątrz, kocioł i pomocniki ogrzewania ustawisz w ustawieniach integracji.</div>
        ${this.accentChooser()}
        ${ctx.role === "child" ? nothing : this.wasteSwitches(ctx)}
        <div class="set-foot">
          ${this.hass?.user?.is_admin
            ? html`<button class="btn" type="button" @click=${() => { this.dialog?.close(); this.navigate("/config/integrations/integration/hearth"); }}>Ustawienia integracji</button>`
            : nothing}
          <button class="btn hot" type="button" @click=${() => this.dialog?.close()}>Gotowe</button>
        </div>
      </div>
    </dialog>`;
  }

  /** Wygląd na tym urządzeniu (klasyczny albo neon) i — przy neonie — efekty ruchu. */
  private lookChooser() {
    const def = this.options.look === "neon" ? "Neon" : "Klasyczny";
    const opt = (name: string, checked: boolean, pick: () => void, title: string, sub: string) => html`<label class="opt">
      <input type="radio" name=${name} .checked=${checked} @change=${pick} />
      <span><b>${title}</b><small>${sub}</small></span>
    </label>`;
    const look = (v: Look | null, title: string, sub: string) => opt("wyglad", this.localLook === v, () => this.setChoice("look", v), title, sub);
    const fx = (v: Fx | null, title: string, sub: string) => opt("efekty", this.localFx === v, () => this.setChoice("fx", v), title, sub);
    return html`<h3>Wygląd na tym urządzeniu</h3>
      <div role="radiogroup" aria-label="Wygląd" style="display:grid;gap:8px">
        ${look(null, "Jak w ustawieniach integracji", `teraz: ${def}`)}
        ${look("classic", "Klasyczny", "jasny albo ciemny, jak motyw Home Assistant")}
        ${look("neon", "Neon", "ciemne szkło, świecące kolory, nocne niebo w tle")}
      </div>
      ${this.look === "neon"
        ? html`<h3>Efekty ruchu</h3>
          <div role="radiogroup" aria-label="Efekty ruchu" style="display:grid;gap:8px">
            ${fx(null, "Automatycznie", this.narrow ? "teraz: spokojnie (mały ekran)" : "teraz: pełne (duży ekran)")}
            ${fx("on", "Pełne", "migoczące gwiazdy, płynąca zorza, pulsujące znaczniki")}
            ${fx("off", "Spokojnie", "bez animacji w tle i na kartach; przy systemowym „ogranicz ruch” zawsze spokojnie")}
          </div>`
        : nothing}`;
  }

  /** Kolor wiodący na tym urządzeniu: jak w integracji, gotowe kolory albo własny (próbnik). */
  private accentChooser() {
    const dark = this.dark;
    const def = this.look === "neon" ? "neon" : (this.options.accent_color ?? "ember");
    const swatch = (key: string) => (ACCENTS[key] ? ACCENTS[key][dark ? 2 : 1] : isHex(key) ? key : ACCENTS.ember[dark ? 2 : 1]);
    const custom = this.localAccent && isHex(this.localAccent) ? this.localAccent : null;
    const item = (value: string | null, title: string, color: string) => html`<label class="acc">
      <input type="radio" name="akcent" .checked=${this.localAccent === value} @change=${() => this.setAccent(value)} />
      <i style="background:${color}"></i><span>${title}</span>
    </label>`;
    return html`<h3>Kolor wiodący na tym urządzeniu</h3>
      <div class="accs" role="radiogroup" aria-label="Kolor wiodący">
        ${item(null, `${this.look === "neon" ? "Domyślny dla neonu" : "Jak w integracji"}: ${accentName(def)}`, swatch(def))}
        ${Object.keys(ACCENTS).map((k) => item(k, ACCENTS[k][0], swatch(k)))}
        <label class="acc">
          <input type="radio" name="akcent" .checked=${Boolean(custom)} @change=${() => this.setAccent(custom ?? "#cf5a1e")} />
          <input type="color" aria-label="Własny kolor" .value=${custom ?? "#cf5a1e"} @input=${(e: Event) => this.setAccent((e.target as HTMLInputElement).value)} />
          <span>Własny</span>
        </label>
      </div>
      <div class="rule">Kolor przycisków, zaznaczeń, zakładek i strony Agenta. Kolory stanów (grzanie, otwarta brama, alarmy) zostają bez zmian. Domyślny dla wszystkich urządzeń: opcje integracji → Wygląd.</div>`;
  }

  /** Przełączniki frakcji odpadów (pomocniki input_boolean) — wspólne dla wszystkich, działają też w automatyzacjach. */
  private wasteSwitches(ctx: Ctx) {
    const toggles = wasteToggles(ctx);
    if (!toggles.length) return nothing;
    const label = (e: string) => {
      const name = String(ctx.hass.states[e].attributes.friendly_name ?? e);
      for (const cat of ["Biodegradowalne", "Szkło", "Papier i tektura", "Metale i tworzywa sztuczne", "Zmieszane", "Wielkogabarytowe"])
        if (toggleFor(ctx, cat) === e) return cat;
      return name;
    };
    return html`<h3>Odpady</h3>
      ${toggles.map((e) => html`<div class="row">
        <span>${label(e)}<small class="sub">${e} — wyłączony ukrywa frakcję w zakładce Dom i w automatyzacjach, które go sprawdzają</small></span>
        <button class="switch" type="button" role="switch" aria-checked=${ctx.hass.states[e].state === "on" ? "true" : "false"} aria-label="Pokazuj: ${label(e)}"
          @click=${() => ctx.actions.call("input_boolean", "toggle", { entity_id: e })}></button>
      </div>`)}`;
  }

  render() {
    if (!this.hass) return nothing;
    const hass = this.hass;
    const deny = (this.options.deny_users ?? []).map((u) => String(u).toLowerCase());
    if ((hass.user?.name && deny.includes(hass.user.name.toLowerCase())) || this.me?.role === "denied") {
      return html`<div class="noaccess" style="max-width:40rem;margin:0 auto;padding:6rem 2rem 2rem;text-align:center;line-height:1.6">
        <h2>Brak dostępu</h2><p>Panel Hearth jest niedostępny dla Twojego konta.</p></div>`;
    }
    // Np. profil Dziecko przy zakładkach z opcji bez żadnej z jego sekcji — zamiast pustego panelu z błędem.
    if (!this.tabs.length)
      return html`<div class="noaccess" style="max-width:40rem;margin:0 auto;padding:6rem 2rem 2rem;text-align:center;line-height:1.6">
        <h2>Nic tu dla Ciebie</h2><p>Żadna sekcja Hearth nie jest włączona dla Twojego konta. Poproś administratora o zmianę zakładek w opcjach Hearth.</p></div>`;
    // „Wymaga uwagi” wspólne dla domu; wpisy z pamięci urządzenia (sprzed wersji ze wspólnym stanem) przenosi raz do HA.
    this.attn.connect(hass as never, () => this.requestUpdate(), () => {
      let local: Record<string, number> = {};
      try {
        local = JSON.parse(this.ui.attn ?? "{}") ?? {};
      } catch {
        /* uszkodzony wpis */
      }
      if (this.ui.attn) this.actions.setUi("attn", "{}");
      return local;
    });
    const c = clock(hass.config?.time_zone);
    const ctx: Ctx = {
      hass,
      opts: this.options,
      hist: this.hist,
      clock: c,
      nowMinute: c.minuteOfDay(Date.now()),
      pending: this.pending,
      open: this.open,
      actions: this.actions,
      stats: this.stats,
      refresh: () => this.requestUpdate(),
      ui: { ...this.ui, dark: this.dark ? "1" : "0" },
      attn: this.attn.hidden ?? undefined,
      sched: this.sched,
      ask: this.asking,
      links: this.links,
      rows: this.rows,
      health: this.healthList,
      role: this.accountRole,
      myAreas: this.myAreas,
      tabs: this.tabs,
      mePerson: this.mePerson,
    };
    const cfg = circuits(this.options.ebusd_zone_topic ?? "");
    if (cfg && this.tab === "boiler") {
      this.ebusd.connect(hass as never, cfg.base, () => this.requestUpdate());
      ctx.timers = {
        week: (c) => this.ebusd.week(cfg.base, cfg.prefix[c]),
        value: (name) => this.ebusd.values.get(`${cfg.base}${cfg.prefix.zone}${name}`),
        dhwTarget: () => this.ebusd.values.get(`${cfg.base}HwcTempDesired`),
        connected: this.ebusd.connected,
      };
    }
    const tab = this.tab;
    const alertCount = this.tabs.includes("alerts") ? activeAlerts(ctx).length : 0;
    const homeCount = this.tabs.includes("home") ? visibleAttention(ctx, this.rooms()).length : 0;
    const shopCount = this.tabs.includes("shopping") ? toBuy(hass) : 0;
    // Sekcje: kolumna po lewej (desktop) albo dolny pasek + „Więcej” (telefon); podzakładki pod tytułem.
    const prefix = this.route?.prefix ?? "/hearth";
    const href = (t: Tab, page?: string) => `${prefix}/${TAB_INFO[t][0]}${page ? `/${page}` : ""}`;
    const go = (t: Tab, page?: string) => (e: MouseEvent) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      this.moreDialog?.close();
      this.navigate(href(t, page));
    };
    const page = this.page;
    const secs = sectionsFor(this.tabs, this.accountRole === "child");
    const cur = secs.find((s) => s.tabs.includes(tab));
    const showNav = secs.length > 1;
    const hasAgent = this.tabs.includes("agent");
    const secBadge = (s: Section) =>
      s.id === "teraz" && homeCount ? html`<span class="tbadge">${homeCount}</span>`
        : s.id === "zakupy" && shopCount ? html`<span class="tbadge info">${shopCount}</span>` : nothing;
    const secLink = (s: Section, cls = "") => html`<a href=${href(s.tabs[0])} class="${cls} ${s === cur ? "on" : ""}" aria-current=${s === cur ? "page" : "false"}
      @click=${go(s.tabs[0])}><span class="si">${s.icon}${secBadge(s)}</span><span class="sl">${s.label}</span></a>`;
    const side = showNav && !this.narrow ? html`<nav class="secs" aria-label="Sekcje">${secs.map((s) => secLink(s))}</nav>` : nothing;
    // Do 5 sekcji (np. profil Dziecko) wszystkie w pasku — „Więcej” z jedną pozycją tylko by przeszkadzało.
    const barSecs = secs.length <= 5 && !hasAgent ? secs : secs.filter((s) => PHONE_BAR.includes(s.id)).slice(0, 4);
    const moreSecs = secs.filter((s) => !barSecs.includes(s));
    const moreOn = Boolean(cur && moreSecs.includes(cur)) || tab === "agent";
    const bar = showNav && this.narrow
      ? html`<nav class="secbar" aria-label="Sekcje">${barSecs.map((s) => secLink(s))}
          ${moreSecs.length || hasAgent
            ? html`<button type="button" class=${moreOn ? "on" : ""} aria-haspopup="dialog" @click=${() => this.moreDialog?.showModal()}><span class="si">${NAV_ICONS.more}</span><span class="sl">Więcej</span></button>`
            : nothing}</nav>`
      : nothing;
    const more = showNav && this.narrow
      ? html`<dialog class="more" aria-label="Więcej sekcji" @click=${(e: Event) => e.target === this.moreDialog && this.moreDialog?.close()}>
          <div class="set-in"><h2>Więcej</h2>
            <div class="more-list">${moreSecs.map((s) => secLink(s, "mitem"))}
              ${hasAgent ? html`<a href=${href("agent")} class="mitem ${tab === "agent" ? "on" : ""}" @click=${go("agent")}><span class="si">${NAV_ICONS.chat}</span><span class="sl">Asystent</span></a>` : nothing}</div>
            <div class="set-foot"><button class="btn" type="button" @click=${() => this.moreDialog?.close()}>Zamknij</button></div></div></dialog>`
      : nothing;
    const links = cur ? subLinks(cur, (_t, p) => this.pageOk(p)) : [];
    const subs = cur && links.length > 1
      ? html`<nav class="tabs" aria-label=${cur.label} @scroll=${() => this.tabsEdge()}
          @wheel=${(e: WheelEvent) => {
            // Kółko myszy przewija pasek w bok, gdy podzakładki się nie mieszczą.
            const el = e.currentTarget as HTMLElement;
            if (el.scrollWidth <= el.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
            el.scrollLeft += e.deltaY;
            e.preventDefault();
          }}>${links.map(({ tab: t, page: p }) => {
            const on = t === tab && p?.id === page;
            return html`<a href=${href(t, p?.id)} class=${on ? "on" : ""} aria-current=${on ? "page" : "false"} @click=${go(t, p?.id)}>${p ? p.label : cur.sub[t] ?? TAB_INFO[t][1]}${
              t === "alerts" && alertCount ? html`<span class="tbadge">${alertCount}</span>` : nothing}</a>`;
          })}</nav>`
      : nothing;
    const title = tab === "agent" ? "Asystent" : (cur?.label ?? TAB_INFO[tab][1]);
    const camTick = Math.floor(Date.now() / 5000);
    const views: Record<Tab, () => unknown> = {
      climate: () => this.climate(ctx),
      home: () => html`${this.look === "neon" ? liveHouse(ctx, this.rooms(), this.narrow) : nothing}${attentionView(ctx, this.rooms())}${homeView(ctx)}`,
      shopping: () => (page === "przesylki" ? shipmentsView(ctx) : page === "kupony" || page === "paragony" ? loyaltyPage(ctx, page) : shoppingView(ctx)),
      switches: () => switchesView(ctx),
      energy: () => (page === "gaz" ? gasView(ctx) : energyView(ctx)),
      boiler: () => {
        // Gaz ma stronę w Zużyciu — na Kotle wtedy tylko zdanie z linkiem.
        const gasPage = this.tabs.includes("energy") && SECTIONS.some((s) => s.pages?.energy?.some((p) => p.id === "gaz" && this.pageOk(p)));
        return boilerView(ctx, page, gasPage ? { href: href("energy", "gaz"), go: go("energy", "gaz") } : undefined);
      },
      meters: () => metersView(ctx),
      network: () => networkView(ctx),
      cameras: () => camerasView(ctx, camTick),
      cars: () => carsView(ctx),
      robots: () => robotsView(ctx, camTick),
      proxmox: () => proxmoxView(ctx),
      health: () => healthView(ctx),
      appliances: () => appliancesView(ctx),
      agent: () => this.agentUrl
        ? html`<iframe class="agent" title="Agent" src=${this.agentUrl} @load=${(e: Event) => this.postTheme(e.target as HTMLIFrameElement)}></iframe>`
        : html`<div class="empty">Podaj adres strony w opcjach Hearth (sekcja Alerty i Agent).</div>`,
      alerts: () => alertsView(ctx),
    };
    const body = views[tab]();

    // Żywe niebo: pora dnia i pogoda (sky.ts) — tylko w wyglądzie Neon.
    const sky = this.look === "neon"
      ? html`<div class="sky" data-phase=${skyPhase(hass)} data-wx=${skyWeather(hass, this.options, () => this.requestUpdate())} aria-hidden="true"><i></i><span class="wx"><b></b><b></b><b></b></span></div>`
      : nothing;
    return html`${sky}<div class="wrap s-${this.roomStyle} ${showNav && !this.narrow ? "with-side" : ""} ${showNav && this.narrow ? "with-bar" : ""}">
        ${side}
        <div class="col">
        <header class="top">
          <div class="top-l">
            ${this.narrow
              ? html`<button class="menu" type="button" aria-label="Menu" @click=${() => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: true, composed: true }))}>${menuIcon}</button>`
              : nothing}
            <h1>${title} <small>${this.options.sidebar_title || "Hearth"}</small></h1>
          </div>
          <div class="top-r">
            ${hasAgent && !this.narrow ? html`<a class="gear" href=${href("agent")} @click=${go("agent")}>${NAV_ICONS.chat}<span>Asystent</span></a>` : nothing}
            ${(() => {
              // Zakupy: „Pokaż kartę” zawsze pod ręką przy kasie (ostatnio wybrana karta albo pierwsza).
              const cards = cur?.id === "zakupy" && this.accountRole !== "child" ? loyaltySources(hass, "karta") : [];
              if (!cards.length) return nothing;
              const pick = cards.find((k) => `${k.kind}:${k.konto}` === this.ui["zakupy.karta"]) ?? cards[0];
              return html`<button class="gear" type="button" @click=${() => (this.coupons = { kind: pick.kind, konto: pick.konto, view: "karta" })}>${cardIcon}<span>Pokaż kartę</span></button>`;
            })()}
            <button class="gear" type="button" @click=${() => this.dialog?.showModal()}>${gearIcon}<span>Ustawienia panelu</span></button>
          </div>
        </header>
        ${subs}
        ${body}
        </div>
      </div>
      ${bar}${more}
      ${this.settings(ctx)}
      ${this.personDialogTpl(ctx)}
      ${this.couponsDialogTpl(ctx)}
      <div class="toast ${showNav && this.narrow ? "above-bar" : ""}" role="status" ?hidden=${!this.toastText}>${this.toastText}${this.toastAction
        ? html`<button class="tact" type="button" @click=${() => {
            const a = this.toastAction;
            this.toastText = "";
            this.toastAction = undefined;
            a?.run();
          }}>${this.toastAction.label}</button>`
        : nothing}</div>`;
  }

  private climate(ctx: Ctx) {
    // Dziecko: tylko swój pokój (obszary z etykietą jego imienia), bez paska domu i kotła.
    const child = this.accountRole === "child";
    const rooms = child ? this.rooms().filter((r) => ctx.myAreas?.includes(r.areaId)) : this.rooms();
    if (child && !rooms.length)
      return ctx.myAreas?.length
        ? html`<div class="empty">W Twoim pokoju (${ctx.myAreas.map((a) => this.hass!.areas[a]?.name ?? a).join(", ")}) Hearth nie widzi termostatu —
            poproś administratora, żeby przypisał do pokoju głowicę albo dodał pokój w opcjach Hearth (Pokoje → obszary).</div>`
        : html`<div class="empty">Twój pokój nie jest jeszcze oznaczony. Poproś administratora, żeby w Home Assistant (Ustawienia → Obszary)
            dodał pokojowi etykietę z Twoim imieniem — wtedy zobaczysz tu jego temperaturę i ustawienia.</div>`;
    // Styl kart pokoi (ustawienie urządzenia albo integracji) działa w obu wyglądach: kafelki, lista, pokrętła
    // albo pierścienie (karta neonu; w wyglądzie klasycznym rysowana jak pokrętła).
    const style = this.roomStyle;
    const card = style === "rings" ? neonRoom : style === "list" ? row : style === "dials" ? dial : tile;
    const cols = style === "list" ? 1 : Math.max(1, this.cols);
    // Telefon: szczegóły pokoju w arkuszu od dołu (nie w siatce, gdzie odsuwały resztę pokoi poza ekran).
    const sheet = this.narrow;
    const grid = (list: Room[]) => {
      const openIdx = sheet ? -1 : list.findIndex((r) => r.areaId === this.open);
      const items: unknown[] = style === "list" ? [listHeader] : [];
      list.forEach((r, i) => {
        items.push(card(ctx, r));
        const endOfRow = (i + 1) % cols === 0 || i === list.length - 1;
        if (openIdx >= 0 && endOfRow && Math.floor(openIdx / cols) === Math.floor(i / cols)) items.push(detail(ctx, list[openIdx]));
      });
      return html`<main class="grid ${style === "rings" ? "nring" : ""}">${items}</main>`;
    };
    // Grupy według pięter HA (od najwyższego), gdy pokoje są na co najmniej dwóch; bez piętra — „Pozostałe” na końcu.
    const floors = this.hass!.floors ?? {};
    const floorOf = (r: Room) => this.hass!.areas[r.areaId]?.floor_id ?? "";
    const ids = [...new Set(rooms.map(floorOf))];
    const groups: Array<[string, Room[]]> = ids.length > 1
      ? ids.sort((a, b) => (floors[b]?.level ?? -99) - (floors[a]?.level ?? -99)).map((f) => [floors[f]?.name ?? "Pozostałe", rooms.filter((r) => floorOf(r) === f)])
      : [["", rooms]];
    const openRoom = sheet ? rooms.find((r) => r.areaId === this.open) : undefined;
    const many = (n: number) => (n === 1 ? "pokój" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "pokoje" : "pokoi");
    const profiles = rooms.some(hasProfiles);
    const anyDevices = rooms.some((r) => devices(ctx, r).length);
    return html`${child ? nothing : html`${outdoor(ctx)} ${house(ctx, rooms)}`}
        ${profiles || anyDevices
          ? html`<div class="legend" aria-label="Legenda">
              ${profiles
                ? html`<span><i style="background:color-mix(in srgb, var(--ember) 55%, transparent)"></i>w domu</span>
                    <span><i style="background:color-mix(in srgb, var(--frost) 45%, transparent)"></i>noc / poza domem</span>
                    <span><i style="background:color-mix(in srgb, var(--bath) 65%, transparent)"></i>wieczór</span>`
                : nothing}
              ${anyDevices ? html`<span><i style="background:var(--air)"></i>praca wentylatora / osuszacza</span>` : nothing}
              <span>Kliknij pokój, żeby zobaczyć ustawienia.</span>
            </div>`
          : nothing}
        ${rooms.length
          ? groups.map(([name, list]) => html`${name ? html`<h3 class="rgrp">${name} <small>${list.length} ${many(list.length)}</small></h3>` : nothing}${grid(list)}`)
          : html`<div class="empty">Nie znalazłem pokoi. Pokój to obszar Home Assistant z termostatem (encja climate.*) — przypisz głowice do obszarów w ustawieniach urządzeń.</div>`}
        <p class="foot">${FOOT[style]}</p>
        ${openRoom
          ? html`<div class="sheet-bg" @click=${() => ctx.actions.toggleRoom(openRoom.areaId)}></div>
              <div class="sheet" role="dialog" aria-modal="true" aria-label="Ustawienia: ${openRoom.name}" tabindex="-1"
                @keydown=${(e: KeyboardEvent) => e.key === "Escape" && ctx.actions.toggleRoom(openRoom.areaId)}
                @pointerdown=${this.sheetDown} @pointermove=${this.sheetMove} @pointerup=${this.sheetUp}
                @pointercancel=${this.sheetUp} @lostpointercapture=${this.sheetUp}><div class="sheet-top" aria-hidden="true"><span class="sheet-grip"></span></div>${detail(ctx, openRoom)}</div>`
          : nothing}
    `;
  }
}

// Po aktualizacji HA podaje nowy adres pliku, a w otwartej karcie stara klasa już jest zarejestrowana —
// drugie define() rzuciłoby błąd. Nowa wersja zadziała po odświeżeniu strony.
if (!customElements.get("hearth-panel")) customElements.define("hearth-panel", HearthPanel);

declare global {
  interface HTMLElementTagNameMap {
    "hearth-panel": HearthPanel;
  }
}
