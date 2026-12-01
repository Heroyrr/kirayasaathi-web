import { SITE } from '@/lib/config'
import { propertyPath } from '@/lib/format'
import type { Property } from '@/lib/types'
import JsonLd from './JsonLd'

export default function ItemListLd({ items, name }: { items: Property[]; name: string }) {
  return (
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name,
      itemListElement: items.map((p, i) => ({
        '@type': 'ListItem', position: i + 1, url: SITE.url + propertyPath(p), name: p.name,
      })),
    }} />
  )
}
