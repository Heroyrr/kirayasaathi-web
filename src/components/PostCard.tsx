import Link from 'next/link'
import type { PostMeta } from '@/lib/posts'

const fd = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

/** blog card, same markup as the preview */
export default function PostCard({ p }: { p: PostMeta }) {
  return (
    <Link className={`bc ${p.a}`} href={`/blog/${p.slug}`}>
      <div className="em">{p.emoji}</div>
      <small>{p.a === 't' ? 'For tenants' : 'For owners'} · {p.category}</small>
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <span className="meta">{fd(p.date)} · {p.m} min read</span>
    </Link>
  )
}
