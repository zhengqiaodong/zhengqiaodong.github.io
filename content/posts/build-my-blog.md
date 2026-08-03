---
title: 如何用 Vue 3 + Vite 搭建一个个人博客
date: 2026-08-02
category: 技术
tags: [Vue, Vite, GitHub Pages]
summary: 记录这个博客从零搭建的完整过程，包括技术选型、项目结构和部署到 GitHub Pages。
---

## 为什么自己搭一个博客？

现成的博客平台很多，但自己搭一个的好处是：**完全掌控**。想怎么设计就怎么设计，想加什么功能就加什么功能。

## 技术选型

| 用途 | 技术 |
| --- | --- |
| 框架 | Vue 3 |
| 构建工具 | Vite |
| 路由 | vue-router（hash 模式） |
| Markdown 解析 | markdown-it + gray-matter |
| 托管 | GitHub Pages |

## 核心思路

博客没有后端，文章以 Markdown 文件的形式存在 `content/posts/` 里，构建时用 `import.meta.glob` 全部加载进来：

```js
const modules = import.meta.glob('../../content/posts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})
```

然后用 `gray-matter` 解析每篇文章开头的 frontmatter，用 `markdown-it` 把正文渲染成 HTML。

## 部署到 GitHub Pages

写一个 GitHub Actions 工作流，每次推送代码后自动构建并发布：

```yaml
on:
  push:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run build
```

## 小结

整个博客没有一行后端代码，却能完成文章的发布、分类、搜索等功能，这就是静态博客的魅力。
