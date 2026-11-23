export function RouteFallback() {
  return (
    <div className="grid min-h-dvh place-items-center bg-canvas" role="status">
      <span className="size-8 animate-spin rounded-full border-2 border-brand-100 border-t-brand-500" />
      <span className="sr-only">Loading Collabspace</span>
    </div>
  )
}
