// Údaje o provozovateli na jednom místě: patička, kontakt i podmínky je berou odsud.
// null = zatím neznámé. Nic z toho nevymýšlet.
// Chybějící údaje a poznámky [v hranatých závorkách] jsou vidět jen při vývoji nebo s ?todo,
// na eshop.mynuta.cz se ukázka obejde bez nich, ať nepůsobí rozbitě.
export const BUSINESS = {
  brand: 'Mynuta',
  operator: 'Miroslav Němec',
  ico: null as string | null,
  seat: null as string | null,
  pickupAddress: null as string | null,
  email: 'info@mynuta.cz',
  phone: null as string | null,
  hours: [['Po–Pá', '8–20'], ['So', '9–12'], ['Ne', 'zavřeno']] as const,
}

export const MISSING = 'doplním před spuštěním'

export const SHOW_TODOS = import.meta.env.DEV || new URLSearchParams(window.location.search).has('todo')

/** Adresa výdejny. Dokud ji neznám: při vývoji „doplním“, v ukázce slib registrovaným. */
export const pickupAddressText = () => BUSINESS.pickupAddress ?? (SHOW_TODOS ? MISSING : 'Adresu pošlu registrovaným')

/** „IČO 123“, při vývoji „IČO doplním před spuštěním“, v ukázce null (údaj se vynechá). */
export function knownField(label: string, value: string | null): string | null {
  if (value) return `${label} ${value}`
  return SHOW_TODOS ? `${label} ${MISSING}` : null
}

/** Odstavce bez vynechaných (false) a bez poznámek [v závorkách], když se poznámky neukazují. */
export function paragraphs(...items: (string | false | null)[]): string[] {
  return items.filter((item): item is string => typeof item === 'string' && (SHOW_TODOS || !item.includes('[')))
}
