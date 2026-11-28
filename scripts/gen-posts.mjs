// Reads every content/blog/*.md and saves them into src/lib/posts-data.json.
// Needed because Cloudflare Workers has no file system at runtime, so the site cannot read the .md files live.
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const dir = path.join(process.cwd(), 'content', 'blog')
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')) : []
const posts = files.map((file) => {
  const { data, content } = matter(fs.readFileSync(path.join(dir, file), 'utf8'))
  return {
    slug: file.replace(/\.md$/, ''),
    title: String(data.title ?? file),
    description: String(data.description ?? ''),
    category: String(data.category ?? 'General'),
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? '2026-01-01'),
    emoji: String(data.emoji ?? '📝'),
    keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
    content,
  }
})
fs.writeFileSync(path.join(process.cwd(), 'src', 'lib', 'posts-data.json'), JSON.stringify(posts, null, 1))
console.log(`gen-posts: ${posts.length} blog posts saved`)
