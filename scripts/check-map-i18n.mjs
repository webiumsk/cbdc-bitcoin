/**
 * Report map texts in public/cbdc-data.json that have no translation in
 * src/locales/map/<lang>.json. Untranslated texts are shown in English on the site,
 * so this only warns; pass --strict to fail instead (exit code 1).
 *
 * The translation files are flat dictionaries: "English text from the data" -> "translation".
 * When an English text changes in the data, its old translation stops matching and shows up here.
 */
import { readdirSync, readFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const strict = process.argv.includes('--strict')

const data = JSON.parse(readFileSync(join(root, 'public/cbdc-data.json'), 'utf-8'))
const dictDir = join(root, 'src/locales/map')

// Texts that must be translated. CBDC names are mostly proper names (eNaira, Bakong),
// so only the generic "Digital ..." ones are required.
const required = new Set()
// Every text the map can show, to spot dictionary entries that are no longer used.
const used = new Set()
for (const c of data.countries) {
  for (const text of [c.name, c.description, ...c.features, ...c.threats]) {
    required.add(text)
    used.add(text)
  }
  used.add(c.cbdcName)
  if (/^Digital /.test(c.cbdcName)) required.add(c.cbdcName)
}

let missingTotal = 0
for (const file of readdirSync(dictDir).filter((f) => f.endsWith('.json')).sort()) {
  const lang = file.replace(/\.json$/, '')
  const dict = JSON.parse(readFileSync(join(dictDir, file), 'utf-8'))
  const missing = [...required].filter((text) => !dict[text])
  const unused = Object.keys(dict).filter((text) => !used.has(text))
  missingTotal += missing.length

  if (missing.length === 0 && unused.length === 0) {
    console.log(`map i18n [${lang}]: OK (${Object.keys(dict).length} entries)`)
    continue
  }
  if (missing.length) {
    console.warn(`map i18n [${lang}]: ${missing.length} text(s) without translation (shown in English):`)
    missing.forEach((text) => console.warn(`  - ${text}`))
  }
  if (unused.length) {
    console.warn(`map i18n [${lang}]: ${unused.length} entry(ies) no longer in the data (safe to delete):`)
    unused.forEach((text) => console.warn(`  - ${text}`))
  }
}

if (strict && missingTotal > 0) process.exit(1)
