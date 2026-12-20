// Kafelek „Szambo” na zakładce Dom (pod odpadami): napełnienie zbiornika w % i termin zamówienia wywozu.
// Administrator: kliknięcie otwiera pulpit integracji (zamawianie, faktury, historia); pozostali dorośli widzą sam stan.

import { html, nothing, type TemplateResult } from "lit";
import { SEPTIC_PANEL, septic, septicState } from "../data/septic";
import { isChild, type Ctx } from "./common";

export const septicIcon = html`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5c0-1.7 3.8-3 8.5-3s8.5 1.3 8.5 3v7c0 1.7-3.8 3-8.5 3s-8.5-1.3-8.5-3z"></path><path d="M3.5 8.5c0 1.7 3.8 3 8.5 3s8.5-1.3 8.5-3"></path><path d="M3.5 14c1.6 1 3.2 1 4.8 0s3.2-1 4.8 0 3.2 1 4.8 0"></path></svg>`;

export function septicBox(ctx: Ctx): TemplateResult | typeof nothing {
  if (isChild(ctx)) return nothing;
  const s = septic(ctx.hass);
  if (!s) return nothing;
  const v = septicState(s);
  const pct = s.pct === null ? null : Math.round(s.pct);
  const body = html`<span class="gico">${septicIcon}</span>
    <span class="gtxt"><b>${v.title}</b>${v.sub ? html`<small>${v.sub}</small>` : nothing}
      ${pct !== null ? html`<span class="sbar" role="img" aria-label="Napełnienie ${pct} procent"><i style="width:${Math.min(100, Math.max(0, pct))}%"></i></span>` : nothing}</span>
    ${pct !== null ? html`<b class="spct">${pct}%</b>` : nothing}`;
  return ctx.hass.user?.is_admin
    ? html`<button class="box2 septic ${v.tone}" type="button" title="Otwórz panel Szambo" @click=${() => ctx.actions.openPath(SEPTIC_PANEL)}>${body}</button>`
    : html`<div class="box2 septic ro ${v.tone}">${body}</div>`;
}
