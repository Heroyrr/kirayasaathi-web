/** card-shaped shimmer loaders (same as the preview) */
export function CardSkeleton() {
  return (
    <div className="sk" aria-hidden="true">
      <i className="im" />
      <div className="tx">
        <i style={{ height: 22, width: '45%' }} />
        <i style={{ height: 14, width: '60%' }} />
        <i style={{ height: 18, width: '80%' }} />
        <i style={{ height: 12, width: '55%' }} />
        <i style={{ height: 42 }} />
      </div>
    </div>
  )
}

export function CardsSkeleton({ n = 6 }: { n?: number }) {
  return (
    <div className="grid" role="status" aria-label="Loading properties">
      {Array.from({ length: n }, (_, i) => <CardSkeleton key={i} />)}
    </div>
  )
}

export function Spinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  return <span className={`spin ${size === 'md' ? '' : size}`} role="presentation" />
}
