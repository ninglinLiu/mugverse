# MugVerse - 日本职人陶瓷咖啡杯电商网站

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/your-username/mugverse)
[![Next.js](https://img.shields.io/badge/Next.js-14.2.3-black.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4.5-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.4-38B2AC.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/your-username/mugverse.svg)](https://github.com/your-username/mugverse/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/your-username/mugverse.svg)](https://github.com/your-username/mugverse/network)

![MugVerse Logo](https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=800&q=80)

## 🚀 快速开始

### 一键部署

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/mugverse)

### 本地开发

```bash
# 克隆仓库
git clone https://github.com/your-username/mugverse.git
cd mugverse

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问网站
open http://localhost:3000
```

### 在线演示

- 🌐 **生产环境**: [mugverse.vercel.app](https://mugverse.vercel.app)
- 🇯🇵 **日语版本**: [mugverse.vercel.app/ja](https://mugverse.vercel.app/ja)
- 🇰🇷 **韩语版本**: [mugverse.vercel.app/ko](https://mugverse.vercel.app/ko)

## 📚 文档

- 📖 [完整文档](README.md) - 详细的项目说明
- 🚀 [快速上手指南](QUICKSTART.md) - 5分钟快速开始
- 🚀 [GitHub 设置指南](GITHUB_SETUP.md) - 上传到 GitHub 的完整步骤
- 🚀 [部署指南](DEPLOYMENT.md) - 各种平台的部署方法
- 🤝 [贡献指南](CONTRIBUTING.md) - 如何参与项目开发
- 📝 [更新日志](CHANGELOG.md) - 版本更新记录

## 项目简介

MugVerse 是一个专注于日本职人手工制作的陶瓷咖啡杯的电商网站。我们致力于将日本传统工艺与现代设计相结合，为咖啡爱好者提供高品质、美观实用的咖啡器具。

### 🌟 核心特色

- **传统工艺**：与日本、韩国、新加坡、马来西亚、阿联酋、沙特阿拉伯的熟练工匠合作
- **现代设计**：融合侘寂美学、斯堪的纳维亚极简主义和中东设计的温暖色彩
- **多语言支持**：支持英语、日语、韩语三种语言
- **响应式设计**：完美适配桌面端和移动端
- **智能推荐**：基于材质、颜色、产地的 AI 推荐系统

## 技术栈

### 前端技术
- **Next.js 14.2.3** - React 全栈框架
- **TypeScript** - 类型安全的 JavaScript
- **Tailwind CSS** - 实用优先的 CSS 框架
- **Framer Motion** - 动画库
- **next-intl** - 国际化解决方案

### 后端技术
- **Next.js API Routes** - 服务端 API
- **Google Sheets** - 产品数据管理（可选）
- **本地 JSON 数据** - 备用数据源

### 支付集成
- **Stripe** - 信用卡支付
- **PayPay** - 日本移动支付
- **PingPong** - 跨境电商支付

### 开发工具
- **ESLint** - 代码质量检查
- **PostCSS** - CSS 处理
- **MDX** - Markdown 扩展

## 功能特性

### 🛍️ 电商功能
- **产品展示**：精美的产品图片和详细信息
- **智能筛选**：按材质、颜色、产地、容量筛选
- **购物车**：完整的购物车功能
- **多支付方式**：支持多种支付方式
- **订单管理**：完整的订单流程

### 🌐 国际化
- **多语言界面**：英语、日语、韩语
- **本地化内容**：产品名称、描述、规格
- **货币显示**：根据地区显示相应货币

### 📱 用户体验
- **响应式设计**：完美适配各种设备
- **流畅动画**：Framer Motion 驱动的交互动画
- **加载优化**：图片懒加载和缓存策略
- **SEO 优化**：搜索引擎友好的结构

### 🎨 设计系统
- **一致的设计语言**：统一的色彩和字体系统
- **组件化开发**：可复用的 UI 组件
- **无障碍设计**：符合 WCAG 标准

## 项目结构

```
mugverse/
├── app/                          # Next.js App Router
│   ├── [locale]/                 # 国际化路由
│   │   ├── about/               # 关于页面
│   │   ├── blog/                # 博客页面
│   │   ├── cart/                # 购物车页面
│   │   ├── contact/             # 联系页面
│   │   ├── product/[id]/        # 产品详情页
│   │   ├── shop/                # 商店页面
│   │   └── legal/               # 法律页面
│   ├── admin/                   # 管理后台
│   └── api/                     # API 路由
├── components/                   # 可复用组件
│   ├── cart/                    # 购物车相关组件
│   ├── Button.tsx               # 按钮组件
│   ├── Header.tsx               # 头部组件
│   ├── Footer.tsx               # 底部组件
│   └── ProductCard.tsx          # 产品卡片组件
├── data/                        # 静态数据
│   └── products.json            # 产品数据
├── lib/                         # 工具函数
│   ├── classify.ts              # 产品分类逻辑
│   ├── seo.ts                   # SEO 工具
│   ├── stripe.ts                # Stripe 集成
│   └── utils.ts                 # 通用工具
├── messages/                    # 国际化文件
│   ├── en.json                  # 英语翻译
│   ├── ja.json                  # 日语翻译
│   └── ko.json                  # 韩语翻译
├── types/                       # TypeScript 类型定义
└── content/                     # MDX 内容文件
```

## 快速开始

### 环境要求

- Node.js 18.0 或更高版本
- npm 或 yarn 包管理器

### 安装步骤

1. **克隆仓库**
```bash
   git clone https://github.com/your-username/mugverse.git
cd mugverse
```

2. **安装依赖**
```bash
npm install
   # 或
yarn install
   ```

3. **环境配置**
   
   创建 `.env.local` 文件并配置以下环境变量：
   ```env
   # 网站 URL
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   
   # Stripe 配置（可选）
   STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
   
   # Google Sheets 配置（可选）
   GOOGLE_SHEETS_JSON_URL=your_google_sheets_json_url
   
   # Supabase 配置（可选）
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **启动开发服务器**
```bash
npm run dev
   # 或
yarn dev
   ```

5. **访问网站**
   
   打开浏览器访问 [http://localhost:3000](http://localhost:3000)

### 构建生产版本

```bash
npm run build
npm run start
```

## 配置说明

### 支付配置

#### Stripe 配置
1. 在 [Stripe Dashboard](https://dashboard.stripe.com/) 创建账户
2. 获取 API 密钥
3. 配置 Webhook 端点：`/api/stripe-webhook`

#### PayPay 配置
1. 在 [PayPay Developer](https://developer.paypay.ne.jp/) 注册
2. 配置重定向 URL：`/api/paypay/redirect`
3. 配置 Webhook URL：`/api/paypay/webhook`

#### PingPong 配置
1. 在 [PingPong](https://www.pingpongx.com/) 注册
2. 配置重定向 URL：`/api/pingpong/redirect`
3. 配置 Webhook URL：`/api/pingpong/webhook`

### 数据源配置

#### Google Sheets（推荐）
1. 创建 Google Sheets 文档
2. 发布为 JSON 格式
3. 设置 `GOOGLE_SHEETS_JSON_URL` 环境变量

#### 本地数据（默认）
- 使用 `data/products.json` 作为产品数据源
- 无需额外配置

## 部署指南

### Vercel 部署（推荐）

1. **连接 GitHub**
   - 在 [Vercel](https://vercel.com/) 创建账户
   - 连接 GitHub 仓库

2. **环境变量配置**
   - 在 Vercel 项目设置中添加环境变量
   - 配置生产环境的 API 密钥

3. **自动部署**
   - 推送到 main 分支自动触发部署
   - 支持预览部署

### 其他平台部署

#### Netlify
```bash
npm run build
# 上传 dist 文件夹到 Netlify
```

#### 自托管
```bash
npm run build
npm run start
```

## 开发指南

### 代码规范

- 使用 TypeScript 进行类型检查
- 遵循 ESLint 规则
- 使用 Prettier 格式化代码
- 组件使用 PascalCase 命名
- 文件使用 kebab-case 命名

### 组件开发

```typescript
// 组件示例
interface ComponentProps {
  title: string;
  description?: string;
}

export default function Component({ title, description }: ComponentProps) {
  return (
    <div className="component">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
```

### 国际化开发

```typescript
// 使用翻译
import { useTranslations } from 'next-intl';

export default function Component() {
  const t = useTranslations('namespace');
  
  return <h1>{t('title')}</h1>;
}
```

### API 开发

```typescript
// API 路由示例
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const data = await fetchData();
    return NextResponse.json({ data });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}
```

## 贡献指南

### 如何贡献

1. **Fork 仓库**
2. **创建功能分支**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **提交更改**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
4. **推送分支**
```bash
   git push origin feature/amazing-feature
   ```
5. **创建 Pull Request**

### 贡献规范

- 提交信息使用英文
- 代码必须通过 ESLint 检查
- 新功能需要添加测试
- 更新相关文档

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 联系方式

- **项目维护者**：[您的姓名]
- **邮箱**：[your-email@example.com]
- **GitHub**：[@your-username](https://github.com/your-username)

## 致谢

感谢以下开源项目和服务：

- [Next.js](https://nextjs.org/) - React 框架
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
- [Framer Motion](https://www.framer.com/motion/) - 动画库
- [Stripe](https://stripe.com/) - 支付处理
- [Unsplash](https://unsplash.com/) - 图片资源

## 更新日志

### v1.0.0 (2024-01-01)
- 🎉 初始版本发布
- ✨ 多语言支持（英语、日语、韩语）
- 🛍️ 完整的电商功能
- 💳 多种支付方式集成
- 📱 响应式设计
- 🎨 现代化 UI 设计

---

**MugVerse** - 让每一杯咖啡都成为艺术品 🎨☕