// Sloupce pro počítač (od 1024 px): vlevo kategorie, vpravo taška. Na mobilu je CSS schová.
import { categories, type Category } from './catalog.ts'
import { BrandIcon } from './icons.tsx'
import { BagContents } from './overlays.tsx'
import { useShop } from './ShopContext.ts'
import { formatPrice, itemCount } from './text.ts'

export function DesktopNav({ category, subId, page }: { category?: Category; subId?: string; page: string }) {
  const shop = useShop()

  return (
    <aside className="es-side" aria-label="Kategorie">
      <nav className="es-side-nav">
        <button type="button" className="es-side-link" aria-current={page === '' ? 'page' : undefined} onClick={() => shop.go([])}>
          <span className="es-side-icon"><BrandIcon name="taska" size={20} /></span>Nákup
        </button>
        {categories.map((candidate) => {
          const open = candidate.id === category?.id
          return (
            <div key={candidate.id} className="es-side-group">
              <button
                type="button"
                className="es-side-link"
                aria-current={open && !subId ? 'page' : undefined}
                aria-expanded={open}
                onClick={() => shop.go(['k', candidate.id])}
              >
                <span className="es-side-icon" style={{ background: candidate.tone }}><BrandIcon name={candidate.icon} size={20} /></span>
                {candidate.name}
              </button>
              {open && (
                <div className="es-side-subs">
                  {candidate.subs.map((sub) => (
                    <button
                      type="button"
                      key={sub.id}
                      className="es-side-sub"
                      aria-current={sub.id === subId ? 'page' : undefined}
                      onClick={() => shop.go(['k', candidate.id, sub.id], { replace: Boolean(subId) })}
                    >
                      {sub.name}<small>{sub.productIds.length}</small>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
        <button type="button" className="es-side-link" aria-current={page === 'recepty' || page === 'recept' ? 'page' : undefined} onClick={() => shop.go(['recepty'])}>
          <span className="es-side-icon es-side-icon-soft"><BrandIcon name="recepty" size={20} /></span>Recepty
        </button>
      </nav>
    </aside>
  )
}

export function DesktopBag({ checkout }: { checkout: boolean }) {
  const shop = useShop()
  const count = shop.lines.length
  return (
    <aside className="es-bagcol" aria-label="Tvoje taška">
      <div className="es-bagcol-head">
        <h2>Tvoje taška</h2>
        {count > 0 && <span>{itemCount(count)}</span>}
      </div>
      <div className="es-bagcol-body"><BagContents /></div>
      {count > 0 && !checkout && (
        <div className="es-bagcol-foot">
          <button type="button" className="es-cta" onClick={() => shop.go(['objednavka'])}>K objednávce · {formatPrice(shop.total)}</button>
        </div>
      )}
    </aside>
  )
}
