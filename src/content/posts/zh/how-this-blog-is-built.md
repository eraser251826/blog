---
title: 这个博客是怎么搭起来的
tabTitle: How This Blog Is Built
description: 从 Markdown 内容到静态页面：记录博客的技术结构和发布方式。
date: 2026-12-28
lang: zh
draft: false
---

## 整体结构

这个博客用 **Astro** 构建。文章和页面都在构建阶段转换成 HTML、CSS 和 JavaScript 静态文件，输出到 `dist/`。网站运行时不需要应用服务器或数据库：浏览器拿到生成好的页面就能阅读，少量交互由浏览器里的 JavaScript 处理。

项目主要分成三部分：`src/content/posts/` 保存文章，`src/pages/` 定义首页和文章网址，`src/layouts/` 与 `src/styles.css` 管共享页面结构和样式。评论组件单独放在 `src/components/Comments.astro`。

## 文章如何变成页面

文章使用 Markdown 编写，按语言放在 `src/content/posts/zh/` 和 `src/content/posts/en/`。每篇文章开头的 YAML frontmatter 提供标题、浏览器标签标题、简介、日期、语言和草稿状态等元数据。正文只写内容，不需要手动维护 HTML 页面。

`src/content.config.ts` 通过 Astro 的 `glob` loader 扫描这些 Markdown 文件，并用 schema 校验元数据：标题、简介、日期和语言都有明确类型，语言只接受 `zh` 或 `en`。草稿字段默认是 `false`。首页与文章路由在开发预览时包含草稿，生产构建时则过滤掉草稿。

首页从文章集合读取内容，按日期倒序排列，并为每篇文章生成链接。文章页由 `src/pages/[...slug].astro` 根据文章 ID 生成静态路由，再通过 `render()` 把 Markdown 转成页面内容。因此，新增文章通常只要新增一个 Markdown 文件；路径也自然形成对应网址，例如 `zh/how-this-blog-is-built.md` 对应 `/zh/how-this-blog-is-built/`。

## 双语与页面交互

中文和英文文章是独立文件，分别放在 `zh/`、`en/` 目录。`translation` 元数据可选，用来填写另一种语言文章的 ID；文章页据此显示对应语言的跳转链接。翻译不是强制的，单篇文章也可以只用一种语言发布。

页面上的中英切换用于切换界面文案和首页文章列表语言；文章正文按独立网址显示，不会在同一页面里自动翻译。界面语言和配色偏好保存在浏览器 `localStorage` 中，不需要账号或服务端存储。

布局由 `Base.astro` 统一提供站点页头、语言按钮、配色按钮和页脚，文章布局在此基础上加上返回首页的链接。薄荷、雾蓝、奶杏三套配色由 CSS 变量实现，切换时修改根元素的 `data-theme`，所以不必为每种配色重复生成页面。

## 构建与发布

本地运行 `npm run dev` 可以预览和修改页面；`npm run check` 检查 Astro 与 TypeScript 诊断；`npm run build` 生成可部署文件到 `dist/`。

仓库中已有 GitHub Actions 工作流：推送到 `main` 或手动触发时，安装依赖、执行生产构建，再把 `dist/` 作为 GitHub Pages artifact 部署。构建配置会根据仓库名设置站点根路径：用户名的 `用户名.github.io` 仓库使用 `/`，普通项目仓库使用 `/<仓库名>/`。

目前页面仍在本地预览，没有连接 GitHub 仓库，也没有实际部署到 GitHub Pages。

## 评论组件

文章页预留了 **Giscus** 组件。仓库、仓库 ID、Discussion 分类和分类 ID 四项配置齐全时，组件才会加载 Giscus 客户端脚本；它根据文章路径匹配 GitHub Discussions，并把讨论区嵌入文章页。没有配置时，评论区不会显示，也不会加载第三方脚本。

当前尚未配置 Giscus，因此博客暂时没有在线评论。
