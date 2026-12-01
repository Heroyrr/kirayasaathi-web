import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import AndroidIcon from '@/components/AndroidIcon'
import JsonLd from '@/components/JsonLd'
import PostCard from '@/components/PostCard'
import { SITE } from '@/lib/config'
import { getPost, getPosts, relatedPosts } from '@/lib/posts'

type P = { params: Promise<{ slug: string }> }

// every blog page is built once at deploy time (static, fastest for SEO)
export const dynamicParams = false
export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getPost((await params).slug)
  if (!p) return {}
  const url = `/blog/${p.slug}`
  return {
    title: p.title,
    description: p.description,
    keywords: p.keywords,
    alternates: { canonical: url },
    openGraph: { type: 'article', title: p.title, description: p.description, url: SITE.url + url, publishedTime: p.date },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description },
  }
}

export default async function Post({ params }: P) {
  const p = getPost((await params).slug)
  if (!p) notFound()
  const tenant = p.a === 't'
  const fd = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  return (
    <div className="wrap" style={{ paddingTop: 22 }} id="art">
      <Link className="back" href="/blog">← All guides</Link>
      <article className="art" id="artb">
        <span className="meta">{tenant ? '🔍 For tenants' : '🏢 For owners'} · {p.category}</span>
        <h1>{p.title}</h1>
        <p className="meta"><time dateTime={p.date}>{fd(p.date)}</time> · {p.m} min read</p>
        <div dangerouslySetInnerHTML={{ __html: p.html }} />
        <div className="ac">
          {tenant ? (
            <>
              <b>Looking for a room?</b>
              <p>Search PGs, rooms and flats with rent, deposit and map location. Send an enquiry and the owner calls you back.</p>
              <Link className="go" href="/">Search rooms</Link>
            </>
          ) : (
            <>
              <b>Manage your property with {SITE.ownerApp}</b>
              <p>Track rent, tenants, invoices and complaints. 30-day free trial, English and Hindi.</p>
              <Link className="go" href="/free-trial">Start free trial</Link>
              <Link className="dlp" href="/download"><AndroidIcon size={20} />Download app</Link>
            </>
          )}
        </div>
      </article>
      <section className="sec">
        <h2>More guides</h2>
        <div className="bg" id="rel">{relatedPosts(p).map((x) => <PostCard key={x.slug} p={x} />)}</div>
      </section>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE.url}/blog` },
          { '@type': 'ListItem', position: 3, name: p.title },
        ],
      }} />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: p.title,
        description: p.description,
        datePublished: p.date,
        dateModified: p.date,
        inLanguage: /[\u0900-\u097F]/.test(p.title) ? 'hi' : 'en',
        keywords: p.keywords.join(', '),
        mainEntityOfPage: `${SITE.url}/blog/${p.slug}`,
        author: { '@type': 'Organization', name: SITE.name },
        publisher: { '@type': 'Organization', name: SITE.name, logo: { '@type': 'ImageObject', url: `${SITE.url}/logo.png` } },
      }} />
    </div>
  )
}
