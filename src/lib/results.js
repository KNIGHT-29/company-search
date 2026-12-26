export function sortResults(results, sortBy = 'relevance') {
  if (sortBy === 'relevance') {
    return results
  }

  return [...results].sort((a, b) => {
    const first = a.company
    const second = b.company

    let comparison = 0

    switch (sortBy) {
      case 'name-asc':
        comparison = first.name.localeCompare(second.name)
        break

      case 'name-desc':
        comparison = second.name.localeCompare(first.name)
        break

      case 'newest':
        comparison = second.incorporated.localeCompare(
          first.incorporated
        )
        break

      case 'oldest':
        comparison = first.incorporated.localeCompare(
          second.incorporated
        )
        break

      case 'capital-high':
        comparison =
          second.paid_up_capital_inr -
          first.paid_up_capital_inr
        break

      case 'capital-low':
        comparison =
          first.paid_up_capital_inr -
          second.paid_up_capital_inr
        break
    }

    return (
      comparison ||
      first.name.localeCompare(second.name) ||
      first.company_number.localeCompare(second.company_number)
    )
  })
}

export function paginateResults(
  results,
  requestedPage = 1,
  pageSize = 12
) {
  if (!Number.isInteger(pageSize) || pageSize <= 0) {
    throw new Error('Page size must be a positive integer')
  }

  const total = results.length
  const pageCount = Math.max(1, Math.ceil(total / pageSize))

  const page = Math.max(
    1,
    Math.min(
      Math.trunc(Number(requestedPage) || 1),
      pageCount
    )
  )

  const offset = (page - 1) * pageSize

  const items = results.slice(offset, offset + pageSize)

  return {
    items,
    page,
    pageCount,
    total,
    start: total === 0 ? 0 : offset + 1,
    end: Math.min(offset + pageSize, total),
  }
}