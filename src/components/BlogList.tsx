'use client'
import { useState } from 'react'
import type { PostMeta } from '@/lib/posts'
import PostCard from './PostCard'

/** All / For tenants / For owners tabs. All posts are in the HTML, so Google reads every link. */
export default function BlogList({ posts }: { posts: PostMeta[] }) {
  const [f, setF] = useState<'all' | 't' | 'o'>('all')
  return (
    <>
      <div className="bt" id="bt">
        <button className={f === 'all' ? 'on' : ''} onClick={() => setF('all')}>All</button>
        <button className={f === 't' ? 'on' : ''} onClick={() => setF('t')}>🔍 For tenants</button>
        <button className={f === 'o' ? 'on' : ''} onClick={() => setF('o')}>🏢 For owners</button>
      </div>
      <div className="bg" id="bgl">
        {posts.map((p) => <div key={p.slug} style={{ display: f === 'all' || f === p.a ? 'contents' : 'none' }}><PostCard p={p} /></div>)}
      </div>
    </>
  )
}
