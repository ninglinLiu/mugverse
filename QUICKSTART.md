# 快速上手指南

欢迎使用 MugVerse！本指南将帮助您在 5 分钟内快速启动项目。

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/your-username/mugverse.git
cd mugverse
```

### 2. 安装依赖

```bash
npm install
```

### 3. 启动开发服务器

```bash
npm run dev
```

### 4. 访问网站

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

## 📁 项目结构

```
mugverse/
├── app/                 # Next.js 应用
├── components/          # 可复用组件
├── data/               # 静态数据
├── lib/                # 工具函数
├── messages/           # 国际化文件
└── public/             # 静态资源
```

## 🌐 多语言支持

项目支持三种语言：
- **英语** (en) - 默认语言
- **日语** (ja) - `/ja`
- **韩语** (ko) - `/ko`

访问不同语言版本：
- [http://localhost:3000](http://localhost:3000) - 英语
- [http://localhost:3000/ja](http://localhost:3000/ja) - 日语
- [http://localhost:3000/ko](http://localhost:3000/ko) - 韩语

## 🛍️ 主要功能

### 商店页面
- 产品展示和筛选
- 按材质、颜色、产地筛选
- 价格排序

### 产品详情页
- 详细产品信息
- 规格说明
- AI 推荐产品

### 购物车
- 添加/删除商品
- 数量调整
- 多种支付方式

## 🔧 开发命令

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm run start

# 代码检查
npm run lint

# 类型检查
npm run type-check
```

## 📝 添加新功能

### 1. 创建新页面

```typescript
// app/[locale]/new-page/page.tsx
export default function NewPage() {
  return (
    <div>
      <h1>新页面</h1>
    </div>
  );
}
```

### 2. 添加新组件

```typescript
// components/NewComponent.tsx
interface Props {
  title: string;
}

export default function NewComponent({ title }: Props) {
  return <div>{title}</div>;
}
```

### 3. 添加翻译

在 `messages/` 目录下的语言文件中添加翻译：

```json
{
  "newFeature": {
    "title": "新功能",
    "description": "这是新功能的描述"
  }
}
```

## 🎨 自定义样式

项目使用 Tailwind CSS，您可以在组件中直接使用 Tailwind 类：

```typescript
<div className="bg-blue-500 text-white p-4 rounded-lg">
  蓝色背景的白色文字
</div>
```

## 📱 响应式设计

所有组件都支持响应式设计：

```typescript
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* 移动端 1 列，平板 2 列，桌面 3 列 */}
</div>
```

## 🔍 调试技巧

### 1. 使用浏览器开发者工具
- 检查网络请求
- 查看控制台错误
- 调试 React 组件

### 2. 使用 Next.js 调试
```bash
# 启用详细日志
DEBUG=* npm run dev
```

### 3. 检查类型错误
```bash
npm run type-check
```

## 🚀 部署

### Vercel 一键部署

1. 点击下面的按钮部署到 Vercel：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/mugverse)

2. 配置环境变量
3. 点击部署

### 其他部署方式

查看 [部署指南](DEPLOYMENT.md) 了解详细部署步骤。

## ❓ 常见问题

### Q: 如何修改产品数据？
A: 编辑 `data/products.json` 文件，或配置 Google Sheets 数据源。

### Q: 如何添加新的支付方式？
A: 在 `app/api/` 目录下创建新的支付 API 路由。

### Q: 如何自定义主题颜色？
A: 修改 `tailwind.config.ts` 文件中的颜色配置。

### Q: 如何添加新的语言？
A: 在 `messages/` 目录下添加新的语言文件，并更新 `i18n.ts` 配置。

## 📚 更多资源

- [完整文档](README.md)
- [贡献指南](CONTRIBUTING.md)
- [部署指南](DEPLOYMENT.md)
- [更新日志](CHANGELOG.md)

## 🆘 获取帮助

- 查看 [Issues](https://github.com/your-username/mugverse/issues)
- 创建新的 Issue
- 参与讨论

---

**开始您的 MugVerse 开发之旅！** 🎉
