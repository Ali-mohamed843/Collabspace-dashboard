export const normalizeQuery = (query) =>
  String(query ?? '')
    .trim()
    .toLowerCase()

export const filterByText = (items, query, toText) => {
  const needle = normalizeQuery(query)
  if (!needle) return items
  return items.filter((item) => toText(item).toLowerCase().includes(needle))
}
