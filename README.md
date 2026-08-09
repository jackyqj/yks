# 源筠昇智慧科技 · YKS Intelligence Technology

官网 —— 纯静态单页站点（无框架、无构建、无依赖）。

## 结构

```
.
├── index.html        # 整站页面（含 SEO metadata + JSON-LD）
├── css/style.css     # 品牌主题样式（水木火）
├── js/main.js        # 导航、移动菜单、滚动动画、联系表单
├── js/particles.js   # canvas 粒子背景（替代原 three.js）
├── assets/           # 静态图片（YKS.webp / logo.svg）
├── robots.txt
└── sitemap.xml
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

表单通过 Formspree 投递邮件，**无需后端**。

1. 到 [formspree.io](https://formspree.io) 注册，创建一个新表单，拿到 Form ID（形如 `xxxxxzyy`）。
2. 将 `index.html` 中 `<body data-formspree="YOUR_FORMSPREE_ID">` 的占位符替换为你的 Form ID。
3. 部署后测试一次提交，Formspree 会发确认邮件到你的收件箱。

> 原 Next.js 的 `/api/contact` 只是打日志、没真发信；现在改为 Formspree 直接投递。

## 品牌自定义

颜色主题集中在 `css/style.css` 顶部的 `:root`：
- `--water` / `--wood` / `--fire` 三元素色
- `--deep` / `--navy` 背景色

文案全部在 `index.html` 内，按 section 可直接编辑。
