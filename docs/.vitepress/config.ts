import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '我的随笔',
  description: '记录生活、思考与成长',
  lang: 'zh-CN',
  lastUpdated: true,

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '文章', link: '/posts/' },
      { text: '关于', link: '/about' }
    ],

    footer: {
      message: '用心记录每一天',
      copyright: 'Copyright © 2026'
    }
  },

  vite: {
    css: {
      preprocessorOptions: {
        css: {
          additionalData: ''
        }
      }
    }
  }
})
