export function normalizeName(value = '') {
  return String(value ?? '')
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\bpvt\b/g, 'private')
    .replace(/\bltd\b/g, 'limited')
    .replace(/\s+/g, ' ')
    .trim()
}

export function getCoreName(value = '') {
  return normalizeName(value)
    .replace(/\b(?:private limited|limited)$/, '')
    .trim()
}

export function normalizeCIN(value = '') {
  return String(value ?? '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
}
