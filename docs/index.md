---
layout: home
---

<script setup>
import { data as posts } from './.vitepress/posts.data.ts'
</script>

<div class="hero-block-container">
  <div class="clay-title-block">
    <h1>我的随笔</h1>
    <p>记录生活、思考与成长</p>
  </div>
</div>

<div class="masonry-post-list">
  <a v-for="post in posts" :key="post.url" :href="post.url" class="clay-card">
    <div class="post-date">{{ post.date }}</div>
    <h2 class="post-title">{{ post.title }}</h2>
    <div class="post-excerpt" v-html="post.excerpt"></div>
  </a>
</div>
