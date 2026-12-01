// Fotky produktů z public/produkty/webp-pruhledne. Zatím testovací sada 12 ilustrací.
// Dokud nejsou fotky ke všemu, dostane zboží bez vlastní fotky náhodnou (ale stálou) fotku
// ze stejné kategorie, aby mléko neukazovalo salám. Kategorie bez fotek mají dál ikonu.
// ?foto=presne ukáže fotky jen tam, kde sedí.
import type { Product } from './catalog.ts'
import { hashString } from './text.ts'

const DIR = `${import.meta.env.BASE_URL}produkty/webp-pruhledne/`

const FILES = [
  '01_kureci_rizky',
  '02_mlete_hovezi',
  '03_veprova_krkovice',
  '04_kureci_parky',
  '05_sunka',
  '06_salam',
  '07_eidam',
  '08_maslo',
  '09_vejce',
  '10_rohliky',
  '11_jablka',
  '12_brambory',
] as const

type PhotoFile = (typeof FILES)[number]

/** ID produktu -> fotka, jen kde ilustrace opravdu sedí. */
const PHOTO_BY_ID: Record<string, PhotoFile> = {
  'kureci-prsa': '01_kureci_rizky',
  'hovezi-mlete': '02_mlete_hovezi',
  'veprova-krkovice': '03_veprova_krkovice',
  'parky-jemne': '04_kureci_parky',
  'sunka-vyberova': '05_sunka',
  'sunka-dusena': '05_sunka',
  'salam-vysocina': '06_salam',
  'eidam-30-platky': '07_eidam',
  'maslo': '08_maslo',
  'vejce-m': '09_vejce',
  'rohliky': '10_rohliky',
  'jablka-gala': '11_jablka',
  'brambory-konzumni': '12_brambory',
}

const randomMode = new URLSearchParams(window.location.search).get('foto') !== 'presne'

/** Kategorie -> fotky, které do ní patří. */
const FILES_BY_CATEGORY: Record<string, PhotoFile[]> = {
  maso: ['01_kureci_rizky', '02_mlete_hovezi', '03_veprova_krkovice', '04_kureci_parky', '05_sunka', '06_salam'],
  mlecne: ['07_eidam', '08_maslo', '09_vejce'],
  pecivo: ['10_rohliky'],
  ovoce: ['11_jablka'],
  zelenina: ['12_brambory'],
}

function randomFromCategory(product: Product): PhotoFile | undefined {
  const files = FILES_BY_CATEGORY[product.categoryId]
  return files?.[hashString(product.id) % files.length]
}

export function photoFor(product: Product): string | undefined {
  const file = PHOTO_BY_ID[product.id] ?? (randomMode ? randomFromCategory(product) : undefined)
  return file && `${DIR}${file}.webp`
}
