import type { Metadata } from 'next'
import BlogList from '@/components/BlogList'
import { getPostMetas } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'Blog: guides for tenants and property owners',
  description: 'Plain-language guides on finding a room, renting safely, paying a deposit, and running a PG or flat: rent collection, agreements, electricity and tenant management.',
  alternates: { canonical: '/blog' },
}

export default function Blog() {
  return (
    <div id="blogp">
      <div className="wrap">
        <section className="sec" style={{ marginTop: 28 }}>
          <h1 style={{ font: '800 clamp(24px,3.4vw,34px) var(--hd)' }}>Blog: guides for tenants and property owners</h1>
          <p>Plain-language guides on finding a room, renting safely, and running a PG or flat.</p>
          <BlogList posts={getPostMetas()} />
        </section>
      </div>
    </div>
  )
}
