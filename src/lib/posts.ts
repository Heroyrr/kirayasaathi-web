import raw from '@/content/posts.json'

export type Post = {
  slug: string
  title: string
  description: string
  category: string
  date: string
  emoji: string
  /** t = tenants, o = owners */
  a: 't' | 'o'
  keywords: string[]
  html: string
  m: number
}

/** the posts were written with in-page links; turn them into real URLs */
const fixLinks = (html: string) =>
  html
    .replace(/href="#b-([a-z0-9-]+)"/g, 'href="/blog/$1"')
    .replace(/href="#owners"/g, 'href="/for-owners"')
    .replace(/href="#o-pricing"/g, 'href="/for-owners#pricing"')
    .replace(/href="#o-contact"/g, 'href="/for-owners#start"')
    .replace(/href="#get-app"/g, 'href="/download"')
    .replace(/href="#list"/g, 'href="/"')

export type PostMeta = Omit<Post, 'html'>

const all: Post[] = (raw as unknown as Post[])
  .map((p) => ({ ...p, html: fixLinks(p.html) }))
  .sort((a, b) => (a.date < b.date ? 1 : -1))

export const getPosts = (a?: 't' | 'o') => (a ? all.filter((p) => p.a === a) : all)
export const getPost = (slug: string) => all.find((p) => p.slug === slug) ?? null
export const relatedPosts = (p: Post, n = 3) => all.filter((x) => x.a === p.a && x.slug !== p.slug).slice(0, n)

/** list data without the article HTML (the blog list sends this to the browser, so it stays small) */
export const getPostMetas = (a?: 't' | 'o'): PostMeta[] =>
  getPosts(a).map(({ html: _html, ...meta }) => meta)
