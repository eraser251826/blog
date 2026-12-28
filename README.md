# 随手记 / little notes

一个轻松的双语开发笔记、论文笔记和碎碎念小站。文章放在 `src/content/posts/zh/` 与 `src/content/posts/en/`，每篇 Markdown 用 frontmatter 写标题、简介、日期和语言。配对译文通过 `translation` 字段互相链接。

## 本地查看

```powershell
npm install
npm run dev
```

带 `draft: true` 的文章只在本地开发预览中显示，正式构建会隐藏草稿；删除 `draft` 字段或设为 `false` 即可发布。

## 发布到 GitHub Pages

1. 把此目录作为 GitHub 仓库根目录；个人站仓库建议命名为 `用户名.github.io`。
2. 推送到 `main` 分支。
3. 在仓库 **Settings → Pages → Build and deployment** 中把 Source 设为 **GitHub Actions**。
4. 工作流会构建 `dist/` 并部署。

仓库名不是 `用户名.github.io` 时，构建会自动加上项目路径前缀。此目录不会自动上传或公开发布。

## 可选：Giscus 评论

评论已预留为文章页底部的可选组件。没有完整配置时不会加载第三方评论脚本。要启用它，需要一个公开且开启 Discussions 的 GitHub 仓库（可以与博客源码仓库分开），并在 Giscus 配置页授权对应仓库；然后把生成的 `repo`、`repoId`、`category`、`categoryId` 填入本地 `.env`。具体字段见 `.env.example`。Giscus 组件按文章路径关联讨论，评论保存在 GitHub Discussions。


