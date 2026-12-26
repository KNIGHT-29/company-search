export const MAX_QUERY_LENGTH = 256

export function isQueryTooLong(value) {
  return String(value ?? '').trim().length > MAX_QUERY_LENGTH
}