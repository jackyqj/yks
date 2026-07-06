# Cloudflare 部署说明

## 1. 安裝依赖

```bash
npm install
```

## 2. 本地预览

```bash
npm run build:cf
npm run preview:cf
```

## 3. 部署

```bash
npm run deploy:cf
```

## 4. 环境变量

在 Cloudflare Pages / Workers 的环境变量中配置：

- DATABASE_URL
- NEXT_PUBLIC_SITE_URL

> 目前示例接口已改为 edge runtime 预览模式；如要接入真实数据库，建议将联系表单提交改为外部通知服务或数据库服务。 
