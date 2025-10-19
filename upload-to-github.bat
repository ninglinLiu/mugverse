@echo off
chcp 65001 >nul
echo ========================================
echo MugVerse GitHub 上传脚本
echo ========================================
echo.

echo 正在初始化 Git 仓库...
git init
if %errorlevel% neq 0 (
    echo 错误：Git 初始化失败
    pause
    exit /b 1
)

echo.
echo 正在添加所有文件...
git add .
if %errorlevel% neq 0 (
    echo 错误：添加文件失败
    pause
    exit /b 1
)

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
if %errorlevel% neq 0 (
    echo 错误：提交失败
    pause
    exit /b 1
)

echo.
echo 请先在 GitHub 上创建仓库，然后输入仓库 URL
echo 仓库 URL 格式: https://github.com/your-username/mugverse.git
set /p REPO_URL="请输入您的 GitHub 仓库 URL: "

echo.
echo 正在设置远程仓库...
git remote add origin %REPO_URL%
if %errorlevel% neq 0 (
    echo 错误：设置远程仓库失败
    pause
    exit /b 1
)

echo.
echo 正在推送到 GitHub...
git branch -M main
git push -u origin main
if %errorlevel% neq 0 (
    echo 错误：推送失败
    echo 请检查：
    echo 1. 仓库 URL 是否正确
    echo 2. 是否已创建 GitHub 仓库
    echo 3. 是否有推送权限
    pause
    exit /b 1
)

echo.
echo ========================================
echo 上传成功！
echo ========================================
echo.
echo 您的项目已成功上传到 GitHub
echo 仓库地址: %REPO_URL%
echo.
echo 接下来您可以：
echo 1. 在 GitHub 上查看您的仓库
echo 2. 配置 Vercel 自动部署
echo 3. 邀请协作者参与开发
echo 4. 创建 Issues 和 Pull Requests
echo.
echo 一键部署到 Vercel：
echo https://vercel.com/new/clone?repository-url=%REPO_URL%
echo.
pause
