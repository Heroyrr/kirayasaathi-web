import Link from 'next/link'
import JsonLd from './JsonLd'
import { SITE } from '@/lib/config'

export type Crumb = { name: string; href?: string }

/** visible breadcrumb + BreadcrumbList structured data */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <>
      <nav className="bc2" aria-label="Breadcrumb">
        {items.map((c, i) => (
          <span key={c.name}>
            {c.href ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
            {i < items.length - 1 && ' › '}
          </span>
        ))}
      </nav>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((c, i) => ({
          '@type': 'ListItem', position: i + 1, name: c.name,
          ...(c.href ? { item: SITE.url + c.href } : {}),
        })),
      }} />
    </>
  )
}
