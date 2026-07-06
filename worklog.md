---
Task ID: 1
Agent: main (Z.ai Code)
Task: 设计源筠昇智慧科技（YKS Intelligence Technology）公司页面，使用 three.js 实现动态效果，纯语义 HTML/CSS 利于 SEO。

Work Log:
- 分析项目结构（Next.js 16 + Tailwind v4 + shadcn/ui），读取已上传 logo（upload/YKS.webp，1276×1280 RGBA WebP）
- 使用 VLM 技能分析 logo 配色与符号：深海军蓝 #0A2A4A、竹绿 #2E8B57、金 #D4AF37、天蓝波纹 #87CEEB；含太极、竹、波、昇字、朝阳
- 将 logo 复制到 public/YKS.webp；安装 three@0.185 + @types/three
- 设计品牌色板对应公司愿景「以水木之火」：水(cyan #5ec8f0)、木(green #4fd49a)、火(gold #fbbf24)，深底 navy #04101c
- 编写 Prisma schema 新增 ContactMessage 模型并 db:push
- 创建 three.js 动态背景组件 src/components/yks/elemental-scene.tsx：
  · 水：1700 颗青色粒子做正弦流场
  · 木：14 条竹节状翠绿粒子上升循环
  · 火：680 颗金色火星上升闪烁
  · 微光核心：脉动金球 + 光晕精灵
  · 鼠标视差、雾化、加法混合发光、prefers-reduced-motion 适配、完整 dispose 清理
- 创建 Reveal（framer-motion 滚动入场）、Header（粘性导航+移动菜单）、ContactForm（表单+API 提交+成功态）客户端组件
- 创建 src/app/api/contact/route.ts：校验+Prisma 入库
- 重写 src/app/layout.tsx：引入 Noto Serif SC / Noto Sans SC 字体；完善 SEO metadata（title/description/keywords/OG/Twitter/icons/robots/canonical）；注入 JSON-LD Organization 结构化数据
- 重写 src/app/page.tsx：语义化 HTML（header/main/section/article/footer/nav/h1-h3），包含 Hero、关于、愿景(水·木·火)、核心服务(电子化/AI/咨询)、Slogan 横幅、联系(邮箱+表单)、页脚
- 新增 src/app/sitemap.ts 与 src/app/manifest.ts；更新 robots.txt 加入 sitemap
- 关键 Bug 修复：Tailwind v4 不识别自定义 .bg-yks-deep 等类，导致 About/Services 区透明白底。改为在 @theme 中注册 --color-water/--color-yks-deep/--font-serif-cn 等令牌，使 bg-yks-deep/text-water/font-serif-cn 等工具类正确生成
- 用 performance.now() 替换已弃用的 THREE.Clock，清空控制台告警

Stage Summary:
- 产出物：elemental-scene.tsx、reveal.tsx、header.tsx、contact-form.tsx、api/contact/route.ts、layout.tsx、page.tsx、globals.css、sitemap.ts、manifest.ts、schema.prisma(ContactMessage)
- 验证（agent-browser + VLM + 像素采样）：
  · Hero：logo、公司名、slogan、粒子背景（768 青 + 299 金 + 14 绿粒子）均渲染 ✓
  · About/Vision/Services/Slogan/Contact/Footer 各区块均正确渲染，无白屏 ✓
  · 联系表单端到端：提交→成功态「已收到您的咨询」→SQLite 入库（共 3 条记录）✓
  · 移动端 390×844 响应式正常，无横向溢出 ✓
  · 页脚贴底 ✓；ESLint 0 错误；控制台无错误/告警；dev server 200
- 设计基调：深海军底 + 水木火三色渐变，太极/竹/波/昇的品牌意象贯穿，中英双语，传统与现代融合
