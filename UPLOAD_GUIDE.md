# GitHub 上传指南

由于您的 PowerShell 环境有问题，请按照以下步骤手动上传到 GitHub：

## 方法一：使用批处理脚本（推荐）

1. **双击运行** `upload-to-github.bat` 文件
2. 按提示输入您的 GitHub 仓库 URL
3. 脚本会自动完成所有 Git 操作

## 方法二：使用 PowerShell 脚本

1. **右键点击** `upload-to-github.ps1` 文件
2. 选择 "使用 PowerShell 运行"
3. 按提示输入您的 GitHub 仓库 URL

## 方法三：手动 Git 命令

如果脚本都无法运行，请手动执行以下命令：

### 1. 打开命令提示符（CMD）

按 `Win + R`，输入 `cmd`，按回车

### 2. 导航到项目目录

```cmd
cd "C:\Users\20469\OneDrive\Desktop\独立站前端"
```

### 3. 执行 Git 命令

```cmd
# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 提交更改
git commit -m "feat: initial commit - MugVerse e-commerce website"

# 设置远程仓库（替换为您的仓库 URL）
git remote add origin https://github.com/your-username/mugverse.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

## 方法四：使用 GitHub Desktop

1. **下载安装** [GitHub Desktop](https://desktop.github.com/)
2. **登录** 您的 GitHub 账户
3. **创建新仓库** 或选择现有仓库
4. **添加本地仓库** 选择项目文件夹
5. **提交并推送** 所有文件

## 方法五：使用 VS Code

1. **打开项目** 在 VS Code 中
2. **打开终端** `Ctrl + `` 
3. **执行 Git 命令** 如方法三所示

## 创建 GitHub 仓库

如果还没有创建仓库，请：

1. **访问** [github.com](https://github.com)
2. **登录** 您的账户
3. **点击** 右上角的 "+" 按钮
4. **选择** "New repository"
5. **填写信息**：
   - Repository name: `mugverse`
   - Description: `日本职人陶瓷咖啡杯电商网站 - Next.js 全栈应用`
   - Visibility: Public 或 Private
6. **不要勾选** "Initialize with README"
7. **点击** "Create repository"

## 一键部署到 Vercel

上传成功后，您可以：

1. **访问** [vercel.com](https://vercel.com)
2. **使用 GitHub 登录**
3. **导入项目** 选择您的 mugverse 仓库
4. **配置环境变量**（可选）
5. **点击部署**

或者直接点击这个链接：
```
https://vercel.com/new/clone?repository-url=https://github.com/your-username/mugverse
```

## 故障排除

### 如果遇到权限问题：
1. 检查 GitHub 账户是否已登录
2. 确认仓库 URL 正确
3. 检查是否有推送权限

### 如果遇到网络问题：
1. 检查网络连接
2. 尝试使用 VPN
3. 使用 GitHub Desktop 代替命令行

### 如果遇到 Git 问题：
1. 确认已安装 Git
2. 检查 Git 配置：
   ```cmd
   git config --global user.name "Your Name"
   git config --global user.email "your-email@example.com"
   ```

## 成功后的下一步

1. **查看仓库** 在 GitHub 上确认文件已上传
2. **配置部署** 设置 Vercel 自动部署
3. **邀请协作者** 添加团队成员
4. **创建 Issues** 规划未来开发
5. **分享项目** 在社交媒体上推广

---

**祝您上传成功！** 🚀
