# 部署指南

本指南将帮助您将 MugVerse 项目部署到各种平台。

## 部署选项

### 1. Vercel 部署（推荐）

Vercel 是 Next.js 的官方部署平台，提供最佳的性能和开发体验。

#### 步骤

1. **创建 Vercel 账户**
   - 访问 [vercel.com](https://vercel.com)
   - 使用 GitHub 账户登录

2. **连接 GitHub 仓库**
   - 点击 "New Project"
   - 选择您的 MugVerse 仓库
   - 点击 "Import"

3. **配置环境变量**
   在项目设置中添加以下环境变量：
   ```env
   NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
   STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
   GOOGLE_SHEETS_JSON_URL=your_google_sheets_json_url
   ```

4. **部署**
   - 点击 "Deploy"
   - 等待部署完成
   - 访问提供的 URL

#### Vercel CLI 部署

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel

# 生产部署
vercel --prod
```

### 2. Netlify 部署

#### 步骤

1. **构建项目**
   ```bash
   npm run build
   npm run export
   ```

2. **上传到 Netlify**
   - 访问 [netlify.com](https://netlify.com)
   - 拖拽 `out` 文件夹到部署区域
   - 或连接 GitHub 仓库自动部署

3. **配置环境变量**
   在 Netlify 项目设置中添加环境变量

### 3. GitHub Pages 部署

#### 步骤

1. **安装 gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **配置 package.json**
   ```json
   {
     "scripts": {
       "deploy": "gh-pages -d out"
     },
     "homepage": "https://your-username.github.io/mugverse"
   }
   ```

3. **部署**
   ```bash
   npm run build
   npm run export
   npm run deploy
   ```

### 4. 自托管部署

#### 使用 Docker

1. **创建 Dockerfile**
   ```dockerfile
   FROM node:18-alpine AS deps
   RUN apk add --no-cache libc6-compat
   WORKDIR /app
   COPY package.json package-lock.json ./
   RUN npm ci --only=production

   FROM node:18-alpine AS builder
   WORKDIR /app
   COPY . .
   COPY --from=deps /app/node_modules ./node_modules
   RUN npm run build

   FROM node:18-alpine AS runner
   WORKDIR /app
   ENV NODE_ENV production
   RUN addgroup --system --gid 1001 nodejs
   RUN adduser --system --uid 1001 nextjs
   COPY --from=builder /app/public ./public
   COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
   COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
   USER nextjs
   EXPOSE 3000
   ENV PORT 3000
   CMD ["node", "server.js"]
   ```

2. **构建和运行**
   ```bash
   docker build -t mugverse .
   docker run -p 3000:3000 mugverse
   ```

#### 传统服务器部署

1. **准备服务器**
   ```bash
   # 安装 Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs

   # 安装 PM2
   npm install -g pm2
   ```

2. **部署应用**
   ```bash
   # 克隆仓库
   git clone https://github.com/your-username/mugverse.git
   cd mugverse

   # 安装依赖
   npm install

   # 构建应用
   npm run build

   # 使用 PM2 启动
   pm2 start npm --name "mugverse" -- start
   pm2 save
   pm2 startup
   ```

## 环境配置

### 生产环境变量

创建 `.env.production` 文件：

```env
# 网站配置
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NODE_ENV=production

# 支付配置
STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# 数据源配置
GOOGLE_SHEETS_JSON_URL=https://sheets.googleapis.com/...

# 数据库配置（如果使用）
DATABASE_URL=postgresql://...
```

### 域名配置

#### 自定义域名

1. **Vercel**
   - 在项目设置中添加自定义域名
   - 配置 DNS 记录指向 Vercel

2. **Netlify**
   - 在域名设置中添加自定义域名
   - 配置 DNS 记录

3. **自托管**
   - 配置 Nginx 反向代理
   - 设置 SSL 证书

#### SSL 证书

使用 Let's Encrypt 免费 SSL 证书：

```bash
# 安装 Certbot
sudo apt install certbot python3-certbot-nginx

# 获取证书
sudo certbot --nginx -d your-domain.com
```

## 性能优化

### 1. 图片优化

```typescript
// 使用 Next.js Image 组件
import Image from 'next/image';

<Image
  src="/product-image.jpg"
  alt="Product"
  width={400}
  height={400}
  priority={true}
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>
```

### 2. 代码分割

```typescript
// 动态导入组件
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
});
```

### 3. 缓存策略

```typescript
// API 路由缓存
export async function GET() {
  const data = await fetchData();
  
  return NextResponse.json(data, {
    headers: {
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
    },
  });
}
```

## 监控和分析

### 1. 错误监控

使用 Sentry 进行错误监控：

```bash
npm install @sentry/nextjs
```

```typescript
// sentry.client.config.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
});
```

### 2. 性能监控

使用 Vercel Analytics：

```bash
npm install @vercel/analytics
```

```typescript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### 3. 用户分析

集成 Google Analytics：

```typescript
// lib/gtag.ts
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID;

export const pageview = (url: string) => {
  window.gtag('config', GA_TRACKING_ID, {
    page_path: url,
  });
};
```

## 备份和恢复

### 1. 数据备份

```bash
# 备份产品数据
cp data/products.json backup/products-$(date +%Y%m%d).json

# 备份环境变量
cp .env.local backup/env-$(date +%Y%m%d).env
```

### 2. 数据库备份

```bash
# PostgreSQL 备份
pg_dump -h localhost -U username -d mugverse > backup/mugverse-$(date +%Y%m%d).sql

# 恢复
psql -h localhost -U username -d mugverse < backup/mugverse-20240101.sql
```

## 故障排除

### 常见问题

1. **构建失败**
   - 检查 Node.js 版本
   - 清除 node_modules 重新安装
   - 检查环境变量配置

2. **部署失败**
   - 检查构建日志
   - 验证环境变量
   - 检查文件权限

3. **性能问题**
   - 启用图片优化
   - 使用 CDN
   - 优化数据库查询

### 日志查看

```bash
# PM2 日志
pm2 logs mugverse

# Docker 日志
docker logs container-name

# Vercel 日志
vercel logs
```

## 安全考虑

### 1. 环境变量安全

- 不要在代码中硬编码敏感信息
- 使用环境变量管理密钥
- 定期轮换 API 密钥

### 2. HTTPS 配置

- 强制使用 HTTPS
- 配置安全头
- 使用 HSTS

### 3. 依赖安全

```bash
# 检查安全漏洞
npm audit

# 修复漏洞
npm audit fix
```

---

遵循本指南，您应该能够成功部署 MugVerse 项目到任何平台。如有问题，请查看相关文档或联系技术支持。
