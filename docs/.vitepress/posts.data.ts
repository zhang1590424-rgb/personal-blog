import { createContentLoader } from 'vitepress'

export default createContentLoader('posts/*.md', {
  excerpt: true,
  transform(data) {
    return data
      .filter((post) => !post.url.endsWith('/posts/'))
      .sort((a, b) => {
        const dateA = new Date(a.frontmatter.date || 0)
        const dateB = new Date(b.frontmatter.date || 0)
        return dateB.getTime() - dateA.getTime()
      })
      .map((post) => ({
        title: post.frontmatter.title || '无标题',
        date: post.frontmatter.date || '',
        excerpt: post.excerpt || '',
        url: post.url
      }))
  }
})
