import { readFileSync, writeFileSync } from 'node:fs'
import { parse } from 'csv-parse/sync'

const input = new URL('../data/companies.csv', import.meta.url)
const output = new URL('../src/data/companies.json', import.meta.url)

const csv = readFileSync(input, 'utf-8')

const records = parse(csv, {
  columns: true,
  skip_empty_lines: true,
  trim: true,
  bom: true,
})

const companies = records.map((row) => ({
  company_number: row.company_number,
  name: row.name,
  old_name: row.old_name || null,
  state: row.state,
  incorporated: row.incorporated,
  status: row.status,
  paid_up_capital_inr: Number(row.paid_up_capital_inr),
}))

const seen = new Set()

for (const company of companies) {
  if (!/^U\d{5}[A-Z]{2}\d{4}(PTC|PLC)\d{6}$/.test(company.company_number)) {
    throw new Error(`Invalid CIN: ${company.company_number}`)
  }

  if (seen.has(company.company_number)) {
    throw new Error(`Duplicate CIN: ${company.company_number}`)
  }

  if (!company.name || !company.state || !company.incorporated || !company.status) {
    throw new Error(`Missing required fields: ${company.company_number}`)
  }

  if (
    !Number.isSafeInteger(company.paid_up_capital_inr) ||
    company.paid_up_capital_inr <= 0
  ) {
    throw new Error(`Invalid capital: ${company.company_number}`)
  }

  seen.add(company.company_number)
}

writeFileSync(output, JSON.stringify(companies, null, 2))

console.log(`Converted ${companies.length} companies successfully.`)
console.log(`Unique CINs: ${seen.size}`)
console.log(`Unique names: ${new Set(companies.map(c => c.name)).size}`)
console.log(`States: ${new Set(companies.map(c => c.state)).size}`)
console.log(`Companies with old names: ${companies.filter(c => c.old_name).length}`)