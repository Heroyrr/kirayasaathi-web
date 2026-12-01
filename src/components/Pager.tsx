import Link from 'next/link'
import { pagePath } from '@/lib/format'

/**
 * Plain numbered-page links (/page/2). The list itself loads more by scrolling,
 * but these links let Google crawl every page of properties. Hidden visually, read by search engines and screen readers.
 */
export default function Pager({ base, page, total, size }: { base: string; page: number; total: number; size: number }) {
  const pages = Math.ceil(total / size)
  if (pages <= 1) return null
  const href = (n: number) => pagePath(base, n)
  const nums = Array.from({ length: Math.min(pages, 20) }, (_, i) => i + 1)
  return (
    <nav className="sr-only" aria-label="Pagination">
      {page > 1 && <Link href={href(page - 1)} rel="prev">Previous page</Link>}
      {nums.map((n) => <Link key={n} href={href(n)} aria-current={n === page ? 'page' : undefined}>Page {n}</Link>)}
      {page < pages && <Link href={href(page + 1)} rel="next">Next page</Link>}
    </nav>
  )
}
