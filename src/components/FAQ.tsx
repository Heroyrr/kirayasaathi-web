import JsonLd from './JsonLd'

export type FaqItem = { q: string; a: string }

/** visible FAQ + FAQPage structured data (Google can show these answers in search) */
export default function Faq({ items, title = "Frequently asked questions", sub, id = "faq" }: { items: FaqItem[]; title?: string; sub?: string; id?: string }) {
  return (
    <section className="sec" id={id} aria-labelledby="faq-h">
      <h2 id="faq-h">{title}</h2>
      {sub && <p>{sub}</p>}
      {items.map((f) => (
        <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
      ))}
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }} />
    </section>
  )
}
