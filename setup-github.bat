@echo off
echo ========================================
echo MugVerse GitHub 仓库初始化脚本
echo ========================================
echo.

echo 正在检查 Git 状态...
git status
echo.

echo 正在添加所有文件到 Git...
git add .
echo.

echo 正在提交更改...
git commit -m "feat: initial commit - MugVerse e-commerce website

- Complete Next.js e-commerce application
- Multi-language support (EN, JA, KO)
- Payment integration (Stripe, PayPay, PingPong)
- Responsive design with Tailwind CSS
- Product management and cart functionality
- Admin dashboard
- SEO optimization
- TypeScript support"
echo.

echo 正在设置远程仓库...
echo 请确保您已经在 GitHub 上创建了仓库
echo 仓库 URL 格式: https://github.com/your-username/mugverse.git
set /p REPO_URL="请输入您的 GitHub 仓库 URL: "

git remote add origin %REPO_URL%
echo.

echo 正在推送到 GitHub...
git branch -M main
git push -u origin main
echo.

echo ========================================
echo 初始化完成！
echo ========================================
echo.
echo 您的项目已成功上传到 GitHub
echo 仓库地址: %REPO_URL%
echo.
echo 接下来您可以：
echo 1. 在 GitHub 上查看您的仓库
echo 2. 配置 GitHub Pages 或 Vercel 部署
echo 3. 邀请协作者参与开发
echo 4. 创建 Issues 和 Pull Requests
echo.
pause
