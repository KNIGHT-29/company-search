import {
  normalizeName,
  getCoreName,
  normalizeCIN,
} from './normalize.js'

export function buildCompanyIndex(companies) {
  return companies.map((company) => ({
    ...company,
    normalizedName: normalizeName(company.name),
    coreName: getCoreName(company.name),
    normalizedOldName: normalizeName(company.old_name),
    coreOldName: getCoreName(company.old_name),
    normalizedCIN: normalizeCIN(company.company_number),
  }))
}