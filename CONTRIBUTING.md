# 贡献指南

感谢您对 MugVerse 项目的关注！我们欢迎各种形式的贡献。

## 如何贡献

### 报告问题

如果您发现了 bug 或有功能建议，请：

1. 检查 [Issues](https://github.com/your-username/mugverse/issues) 是否已经存在相同问题
2. 创建新的 Issue，详细描述问题或建议
3. 使用合适的标签（bug、enhancement、question 等）

### 提交代码

1. **Fork 仓库**
   - 点击 GitHub 页面右上角的 "Fork" 按钮

2. **克隆您的 Fork**
   ```bash
   git clone https://github.com/your-username/mugverse.git
   cd mugverse
   ```

3. **创建功能分支**
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **安装依赖**
   ```bash
   npm install
   ```

5. **进行开发**
   - 编写代码
   - 添加测试（如果需要）
   - 确保代码通过 ESLint 检查

6. **提交更改**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

7. **推送分支**
   ```bash
   git push origin feature/your-feature-name
   ```

8. **创建 Pull Request**
   - 在 GitHub 上创建 Pull Request
   - 详细描述您的更改
   - 关联相关的 Issue

## 代码规范

### 提交信息规范

使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

- `feat:` 新功能
- `fix:` 修复 bug
- `docs:` 文档更新
- `style:` 代码格式调整
- `refactor:` 代码重构
- `test:` 测试相关
- `chore:` 构建过程或辅助工具的变动

示例：
```
feat: add product filtering by material
fix: resolve cart item quantity update issue
docs: update README with deployment instructions
```

### 代码风格

- 使用 TypeScript 进行类型检查
- 遵循 ESLint 规则
- 使用 Prettier 格式化代码
- 组件使用 PascalCase 命名
- 文件使用 kebab-case 命名
- 使用有意义的变量和函数名

### 组件开发规范

```typescript
// 组件示例
interface ComponentProps {
  title: string;
  description?: string;
  onAction?: () => void;
}

export default function Component({ 
  title, 
  description, 
  onAction 
}: ComponentProps) {
  return (
    <div className="component">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {onAction && (
        <button onClick={onAction}>
          Action
        </button>
      )}
    </div>
  );
}
```

### 国际化开发

添加新的翻译时：

1. 在 `messages/en.json` 中添加英文翻译
2. 在 `messages/ja.json` 中添加日文翻译
3. 在 `messages/ko.json` 中添加韩文翻译
4. 使用 `useTranslations` hook 获取翻译

```typescript
import { useTranslations } from 'next-intl';

export default function Component() {
  const t = useTranslations('namespace');
  
  return <h1>{t('title')}</h1>;
}
```

## 开发环境设置

### 必需工具

- Node.js 18.0+
- npm 或 yarn
- Git

### 可选工具

- VS Code（推荐）
- ESLint 扩展
- Prettier 扩展
- TypeScript 扩展

### 环境变量

创建 `.env.local` 文件：

```env
# 网站 URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Stripe 配置（可选）
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key

# Google Sheets 配置（可选）
GOOGLE_SHEETS_JSON_URL=your_google_sheets_json_url
```

## 测试

### 运行测试

```bash
# 运行所有测试
npm test

# 运行特定测试
npm test -- --testNamePattern="ComponentName"

# 运行测试并生成覆盖率报告
npm run test:coverage
```

### 编写测试

```typescript
import { render, screen } from '@testing-library/react';
import Component from './Component';

describe('Component', () => {
  it('renders title correctly', () => {
    render(<Component title="Test Title" />);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });
});
```

## 文档

### 更新文档

- README.md：项目概述和快速开始
- CONTRIBUTING.md：贡献指南（本文件）
- API 文档：在代码中添加 JSDoc 注释

### 文档规范

- 使用清晰的中文描述
- 提供代码示例
- 保持文档与代码同步

## 发布流程

### 版本号规范

使用 [Semantic Versioning](https://semver.org/)：

- `MAJOR`：不兼容的 API 更改
- `MINOR`：向后兼容的功能添加
- `PATCH`：向后兼容的 bug 修复

### 发布步骤

1. 更新 `package.json` 中的版本号
2. 更新 CHANGELOG.md
3. 创建 Git tag
4. 推送到 GitHub
5. 创建 Release

## 社区

### 获取帮助

- 查看 [Issues](https://github.com/your-username/mugverse/issues)
- 创建新的 Issue
- 参与讨论

### 行为准则

请遵循以下行为准则：

- 尊重他人
- 建设性的反馈
- 包容性语言
- 专业行为

## 许可证

通过贡献代码，您同意您的贡献将在 MIT 许可证下发布。

---

再次感谢您的贡献！🎉
