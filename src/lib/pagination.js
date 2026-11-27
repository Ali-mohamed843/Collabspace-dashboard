const range = (from, to) => Array.from({ length: to - from + 1 }, (_, index) => from + index)

export function getPageList(page, lastPage, siblings = 1) {
  const slots = siblings * 2 + 5
  if (lastPage <= slots) return range(1, lastPage)

  const start = Math.max(page - siblings, 2)
  const end = Math.min(page + siblings, lastPage - 1)
  const showStartGap = start > 3
  const showEndGap = end < lastPage - 2

  if (!showStartGap) return [...range(1, slots - 2), 'gap-end', lastPage]
  if (!showEndGap) return [1, 'gap-start', ...range(lastPage - (slots - 3), lastPage)]
  return [1, 'gap-start', ...range(start, end), 'gap-end', lastPage]
}
