import { CardsSkeleton } from '@/components/Skeletons'

export default function Loading() {
  return (
    <div className="wrap" style={{ paddingTop: 28 }}>
      <div className="skb" style={{ height: 34, width: '55%', marginBottom: 18 }} />
      <CardsSkeleton n={6} />
    </div>
  )
}
