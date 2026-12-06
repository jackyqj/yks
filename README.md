# 源筠昇智慧科技 · YKS Intelligence Technology

官网 —— 纯静态单页站点（无框架、无构建、无依赖）。

## 结构

```
.
├── index.html        # 整站页面（含 SEO metadata + JSON-LD）
├── css/style.css     # 品牌主题样式（水墨极简）
├── js/main.js        # 导航、移动菜单、滚动动画、联系表单、AI 落地交互
├── assets/           # 图片与自托管字体子集（fonts/*.woff2）
├── robots.txt
├── sitemap.xml
└── wrangler.jsonc    # Cloudflare 部署配置
```

## 本地预览

任意静态服务器即可，无需安装任何依赖：

```bash
python3 -m http.server 8080
# 或
npx serve .
```

打开 http://localhost:8080

## 联系表单（Formspree）

表单通过 Formspree 投递邮件，**无需后端**。当前站点使用原生 JS `fetch` 提交到 Formspree（保留现有中文校验与成功/失败 UI）。

1. 到 [formspree.io](https://formspree.io) 注册并创建表单，拿到 Form ID（形如 `xxxxxzyy`）。
2. 将 `index.html` 中 `<body data-formspree="...">` 设为你的 Form ID（当前已配置）。
3. 本地或部署后测试一次提交；首次使用时 Formspree 可能要求确认收件邮箱。

> 原 Next.js 的 `/api/contact` 只是打日志、没真发信；现在改为 Formspree 直接投递。

本地快速自测：

```bash
python3 -m http.server 8080
# 打开 http://localhost:8080/#contact ，填写姓名/邮箱/咨询内容并提交
# 成功应看到「已收到您的咨询」；失败会在表单内显示错误文案
```

## 品牌自定义

颜色主题集中在 `css/style.css` 顶部的 `:root`。
文案全部在 `index.html` 内，按 section 可直接编辑。
