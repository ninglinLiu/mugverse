# GitHub 仓库设置指南

本指南将帮助您将 MugVerse 项目完整上传到 GitHub 并正确配置。

## 📋 准备工作

### 1. 确保项目完整性

检查以下文件是否存在：
- ✅ `README.md` - 项目说明文档
- ✅ `LICENSE` - MIT 许可证
- ✅ `CONTRIBUTING.md` - 贡献指南
- ✅ `CHANGELOG.md` - 更新日志
- ✅ `DEPLOYMENT.md` - 部署指南
- ✅ `QUICKSTART.md` - 快速上手指南
- ✅ `.gitignore` - Git 忽略文件
- ✅ `.github/workflows/deploy.yml` - 自动部署工作流

### 2. 检查代码质量

```bash
# 运行代码检查
npm run lint

# 检查类型错误
npm run type-check

# 构建项目
npm run build
```

## 🚀 创建 GitHub 仓库

### 方法一：使用 GitHub 网站

1. **登录 GitHub**
   - 访问 [github.com](https://github.com)
   - 使用您的账户登录

2. **创建新仓库**
   - 点击右上角的 "+" 按钮
   - 选择 "New repository"

3. **配置仓库信息**
   ```
   Repository name: mugverse
   Description: 日本职人陶瓷咖啡杯电商网站 - Next.js 全栈应用
   Visibility: Public (或 Private)
   Initialize with: 不要勾选任何选项
   ```

4. **创建仓库**
   - 点击 "Create repository"

### 方法二：使用 GitHub CLI

```bash
# 安装 GitHub CLI
# Windows: winget install GitHub.cli
# macOS: brew install gh
# Linux: 查看官方文档

# 登录
gh auth login

# 创建仓库
gh repo create mugverse --public --description "日本职人陶瓷咖啡杯电商网站 - Next.js 全栈应用"
```

## 📤 上传项目到 GitHub

### 使用 Git 命令行

1. **初始化 Git 仓库**
   ```bash
   git init
   ```

2. **添加所有文件**
   ```bash
   git add .
   ```

3. **提交初始版本**
   ```bash
   git commit -m "feat: initial commit - MugVerse e-commerce website

   - Complete Next.js e-commerce application
   - Multi-language support (EN, JA, KO)
   - Payment integration (Stripe, PayPay, PingPong)
   - Responsive design with Tailwind CSS
   - Product management and cart functionality
   - Admin dashboard
   - SEO optimization
   - TypeScript support"
   ```

4. **设置远程仓库**
   ```bash
   git remote add origin https://github.com/your-username/mugverse.git
   ```

5. **推送到 GitHub**
   ```bash
   git branch -M main
   git push -u origin main
   ```

### 使用批处理脚本（Windows）

运行项目根目录下的 `setup-github.bat` 脚本：

```bash
setup-github.bat
```

脚本会自动执行上述所有步骤。

## ⚙️ 配置 GitHub 仓库

### 1. 仓库设置

1. **进入仓库设置**
   - 点击仓库页面的 "Settings" 标签

2. **配置仓库信息**
   - **Description**: 日本职人陶瓷咖啡杯电商网站 - Next.js 全栈应用
   - **Website**: 您的部署 URL（如果有）
   - **Topics**: 添加标签
     ```
     nextjs
     typescript
     ecommerce
     tailwindcss
     internationalization
     japanese-ceramics
     ```

### 2. 分支保护规则

1. **进入分支保护设置**
   - Settings → Branches → Add rule

2. **配置保护规则**
   ```
   Branch name pattern: main
   ✅ Require a pull request before merging
   ✅ Require status checks to pass before merging
   ✅ Require branches to be up to date before merging
   ✅ Include administrators
   ```

### 3. 设置 Secrets（用于自动部署）

1. **进入 Secrets 设置**
   - Settings → Secrets and variables → Actions

2. **添加必要的 Secrets**
   ```
   VERCEL_TOKEN: 您的 Vercel API Token
   ORG_ID: Vercel 组织 ID
   PROJECT_ID: Vercel 项目 ID
   ```

## 🏷️ 创建 Release

### 1. 创建标签

```bash
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0
```

### 2. 在 GitHub 上创建 Release

1. **进入 Releases 页面**
   - 点击仓库页面的 "Releases" 链接

2. **创建新 Release**
   - 点击 "Create a new release"
   - **Tag version**: v1.0.0
   - **Release title**: MugVerse v1.0.0 - 初始版本发布
   - **Description**: 复制 CHANGELOG.md 中的 v1.0.0 内容

## 🔧 配置自动部署

### 1. Vercel 部署

1. **连接 Vercel**
   - 访问 [vercel.com](https://vercel.com)
   - 使用 GitHub 账户登录
   - 导入 MugVerse 仓库

2. **配置环境变量**
   ```env
   NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
   STRIPE_PUBLISHABLE_KEY=your_stripe_key
   STRIPE_SECRET_KEY=your_stripe_secret
   ```

3. **启用自动部署**
   - 每次推送到 main 分支自动部署
   - Pull Request 创建预览部署

### 2. GitHub Pages（可选）

1. **启用 GitHub Pages**
   - Settings → Pages
   - Source: GitHub Actions

2. **配置工作流**
   - 使用 `.github/workflows/deploy.yml` 文件

## 📊 配置项目统计

### 1. 添加徽章

在 README.md 顶部添加徽章：

```markdown
![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14.2.3-black.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4.5-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
```

### 2. 添加统计信息

```markdown
![GitHub stars](https://img.shields.io/github/stars/your-username/mugverse.svg)
![GitHub forks](https://img.shields.io/github/forks/your-username/mugverse.svg)
![GitHub issues](https://img.shields.io/github/issues/your-username/mugverse.svg)
```

## 🔍 优化仓库

### 1. 添加 Issue 模板

创建 `.github/ISSUE_TEMPLATE/bug_report.md`：

```markdown
---
name: Bug report
about: Create a report to help us improve
title: ''
labels: bug
assignees: ''
---

**Describe the bug**
A clear and concise description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected behavior**
A clear and concise description of what you expected to happen.

**Screenshots**
If applicable, add screenshots to help explain your problem.

**Environment:**
 - OS: [e.g. iOS]
 - Browser [e.g. chrome, safari]
 - Version [e.g. 22]

**Additional context**
Add any other context about the problem here.
```

### 2. 添加 Pull Request 模板

创建 `.github/pull_request_template.md`：

```markdown
## 描述
简要描述此 PR 的更改内容。

## 类型
- [ ] Bug 修复
- [ ] 新功能
- [ ] 文档更新
- [ ] 样式调整
- [ ] 重构
- [ ] 性能优化

## 测试
- [ ] 本地测试通过
- [ ] 单元测试通过
- [ ] 集成测试通过

## 检查清单
- [ ] 代码遵循项目规范
- [ ] 自测完成
- [ ] 文档已更新
- [ ] 无控制台错误
```

## 📈 推广项目

### 1. 社交媒体分享

- Twitter: 分享项目链接和截图
- LinkedIn: 发布技术文章
- 技术论坛: 在相关社区分享

### 2. 开源社区

- 在 Awesome 列表中添加项目
- 参与相关技术讨论
- 回答 Stack Overflow 相关问题

## ✅ 最终检查清单

- [ ] 所有文件已上传到 GitHub
- [ ] README.md 信息完整
- [ ] LICENSE 文件存在
- [ ] 分支保护规则已设置
- [ ] 自动部署已配置
- [ ] Release 已创建
- [ ] Issue 和 PR 模板已添加
- [ ] 徽章和统计信息已添加
- [ ] 项目描述和标签已设置

## 🎉 完成！

恭喜！您的 MugVerse 项目已成功上传到 GitHub 并完成配置。

### 下一步建议：

1. **邀请协作者** - 邀请团队成员参与开发
2. **创建 Issues** - 规划未来的功能开发
3. **编写文档** - 完善 API 文档和用户指南
4. **持续集成** - 设置更多的自动化流程
5. **社区建设** - 建立用户社区和反馈渠道

---

**您的项目现在已经在 GitHub 上公开，可以开始接受贡献和反馈了！** 🚀
