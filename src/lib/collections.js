export function groupBy(items, keysOf) {
  const groups = new Map()
  for (const item of items) {
    const keys = [keysOf(item)].flat()
    for (const key of keys) {
      const group = groups.get(key)
      if (group) group.push(item)
      else groups.set(key, [item])
    }
  }
  return groups
}

export const countWhere = (items, predicate) =>
  items.reduce((total, item) => total + (predicate(item) ? 1 : 0), 0)
