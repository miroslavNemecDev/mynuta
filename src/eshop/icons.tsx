// Ikony Mynuty ze src/assets/icons. Barvy se nahradí proměnnými, aby šly použít na světlém i zeleném podkladu.
const rawIcons = import.meta.glob<string>('../assets/icons/svg-svetle/*.svg', { query: '?raw', import: 'default', eager: true })

// Ikony, které v sadě zatím chybí (mražené, recepty a jídla k receptům). Kreslené stejným stylem, než vzniknou oficiální.
const extraIcons: Record<string, string> = {
  mrazene: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#14532D" stroke-width="2"><path d="M12 3v18"/><path d="M4.2 7.5l15.6 9"/><path d="M4.2 16.5l15.6-9"/></g><g stroke="#F28C0F" stroke-width="2"><path d="M9.6 4.6L12 7l2.4-2.4"/><path d="M9.6 19.4L12 17l2.4 2.4"/></g></svg>',
  recepty: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#14532D" stroke-width="2"><path d="M4.5 11h15v5.5a3.5 3.5 0 0 1-3.5 3.5H8a3.5 3.5 0 0 1-3.5-3.5z"/><path d="M3 11h18"/></g><g stroke="#F28C0F" stroke-width="2"><path d="M9 8c-1-1 1-2 0-3"/><path d="M12 8c-1-1 1-2 0-3"/><path d="M15 8c-1-1 1-2 0-3"/></g></svg>',
  'recept-gulas': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#14532D" stroke-width="2"><path d="M3 12h18a9 8 0 0 1-18 0z"/><path d="M9 21h6"/><path d="M9 8c-1-1 1-2 0-3"/><path d="M15 8c-1-1 1-2 0-3"/></g><g stroke="#F28C0F" stroke-width="2"><path d="M7 15.5h.01"/><path d="M11 17h.01"/><path d="M15 15.5h.01"/><path d="M13 14h.01"/></g></svg>',
  'recept-spagety': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#14532D" stroke-width="2"><circle cx="9" cy="13" r="7"/><path d="M18 3v4.5a2 2 0 0 0 4 0V3"/><path d="M20 3v18"/></g><g stroke="#F28C0F" stroke-width="2"><path d="M9 10.5a2.5 2.5 0 1 1-2.5 2.5 1.5 1.5 0 1 1 1.5 1.5"/></g></svg>',
  'recept-bramboraky': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#14532D" stroke-width="2"><circle cx="9" cy="10" r="6"/><path d="M8.2 20.6a6 6 0 1 0 6.3-13.1"/></g><g stroke="#F28C0F" stroke-width="2"><path d="M7 8.5l1.5 1"/><path d="M10.5 12l1-.5"/><path d="M17 15.5l1 .5"/></g></svg>',
  'recept-vejce': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#14532D" stroke-width="2"><circle cx="10" cy="12" r="7"/><path d="M17 12h5"/></g><g stroke="#F28C0F" stroke-width="2"><path d="M7.2 11.5c.6-1.8 2.3-1.6 3-.9.9-1 2.6-.6 2.8.9.3 1.7-1.4 2.6-3 2.4-1.7.2-3.4-.6-2.8-2.4z"/></g></svg>',
}

function recolor(svg: string): string {
  return svg
    .replace(/<title>[^<]*<\/title>/, '')
    .replace(/ width="24" height="24"/, '')
    .replace(/#14532D/gi, 'currentColor')
    .replace(/#F28C0F/gi, 'var(--es-icon-accent)')
}

const icons: Record<string, string> = {}
for (const [path, svg] of Object.entries(rawIcons)) {
  const name = path.split('/').pop()?.replace('.svg', '')
  if (name) icons[name] = recolor(svg)
}
for (const [name, svg] of Object.entries(extraIcons)) icons[name] = recolor(svg)

export function BrandIcon({ name, size = 24, className = '' }: { name: string; size?: number; className?: string }) {
  const svg = icons[name]
  if (!svg) return null
  return <span className={`es-icon ${className}`} style={{ width: size, height: size }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
}
