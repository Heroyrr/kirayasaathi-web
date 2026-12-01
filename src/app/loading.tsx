import { Spinner } from '@/components/Skeletons'

export default function Loading() {
  return <div className="pgload" role="status" aria-label="Loading"><Spinner size="lg" /><span>Loading…</span></div>
}
