---
title: 所有文章
---

# 📚 所有的文章

<script setup>
import { data as posts } from '../.vitepress/posts.data.ts'
</script>

<div class="masonry-post-list" style="margin-top: 40px;">
  <a v-for="post in posts" :key="post.url" :href="post.url" class="clay-card">
    <div class="post-date">{{ post.date }}</div>
    <h2 class="post-title">{{ post.title }}</h2>
    <div class="post-excerpt" v-html="post.excerpt"></div>
  </a>
</div>
