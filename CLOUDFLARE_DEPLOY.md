# Cloudflare 部署（纯静态）

纯静态站点用 **Cloudflare Pages** 托管最简单：把整个仓库直接扔进去即可，零构建命令。

## Cloudflare Pages（推荐）

1. 打开 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **创建** → **Pages** → 连接 Git 仓库。
2. 构建配置填：
   - **构建命令**：`# 留空，纯静态无需构建`
   - **构建输出目录**：`/` （即仓库根目录，index.html 所在处）
3. 设好 Custom Domain `yksit.com`（当前生产以根域名为准；www 是否另接由运营决定）。

> 若 Pages 需要明确目录，也可以把 `index.html`、`css/`、`js/`、`assets/`、`robots.txt`、`sitemap.xml` 放到一个 `site/` 目录，再让 Pages 输出该目录。当前结构在根目录，直接部署即可。

## 或 Cloudflare Workers 静态资源

用 Workers 直接托管静态文件，同样无需 opennextjs / 构建：

```bash
# wrangler.jsonc 大致：
# {
#   "name": "yksit",
#   "compatibility_date": "2025-01-01",
#   "assets": { "directory": "./", "binding": "ASSETS" }
# }

npx wrangler deploy
```

这样就替换掉了原来的 Next.js + opennextjs-cloudflare 部署，不再需要 Node 构建、不再有 `.open-next` 中间产物。

## 关键点

- **无环境变量**：原 Next 版本需要 `DATABASE_URL`、`NEXT_PUBLIC_SITE_URL`；静态版全部去掉。
- **SEO 在线**：`index.html` 内联了完整的 meta/OG/JSON-LD；另有 `robots.txt` 与 `sitemap.xml`。
- **邮件**：联系表单走 Formspree（见 README），无需数据库。
