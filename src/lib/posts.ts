import { marked } from 'marked'
import type { Post } from './post-types'
import data from './posts-data.json'

// keeps old imports like `import { formatDate } from '@/lib/posts'` working in server files
export { formatDate } from './post-types'
export type { Post } from './post-types'

// posts-data.json is made from content/blog/*.md by scripts/gen-posts.mjs (runs before dev and build).
// No file reading at runtime, so it also works on Cloudflare Workers.
type Raw = Omit<Post, 'readingMinutes'> & { content: string }
const raw = data as Raw[]

function toPost(r: Raw): Post {
  const words = r.content.trim().split(/\s+/).length
  const { content: _c, ...rest } = r
  return { ...rest, readingMinutes: Math.max(1, Math.ceil(words / 200)) }
}

/** Every article in content/blog, newest first */
export function getAllPosts(): Post[] {
  return raw.map(toPost).sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getPost(slug: string): (Post & { html: string }) | null {
  const r = raw.find((p) => p.slug === slug)
  if (!r) return null
  return { ...toPost(r), html: marked.parse(r.content, { async: false }) as string }
}
