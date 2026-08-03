import matter from 'gray-matter'
import MarkdownIt from 'markdown-it'

// 构建时把所有 Markdown 文章加载进来（打包进静态资源）
const modules = import.meta.glob('../../content/posts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const md = new MarkdownIt({ html: true, linkify: true })

/** 把正文渲染成 HTML */
export function markdownToHtml(body) {
  return md.render(body)
}

/** 读取全部文章，按日期倒序返回 */
export function getAllPosts() {
  const posts = Object.entries(modules).map(([path, raw]) => {
    const { data, content } = matter(raw)
    const slug = path.split('/').pop().replace(/\.md$/, '')
    return {
      slug,
      title: data.title || slug,
      date: data.date || '',
      category: data.category || '未分类',
      tags: Array.isArray(data.tags) ? data.tags : [],
      summary: data.summary || '',
      body: content,
      html: markdownToHtml(content),
    }
  })
  // 按日期倒序（无日期排最后）
  return posts.sort((a, b) => {
    const da = a.date ? new Date(a.date) : 0
    const db = b.date ? new Date(b.date) : 0
    return db - da
  })
}

/** 根据 slug 取单篇文章 */
export function getPost(slug) {
  return getAllPosts().find((p) => p.slug === slug) || null
}

/** 格式化日期：2026-08-03 */
export function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
