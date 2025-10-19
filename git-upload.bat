@echo off
chcp 65001 >nul
echo ========================================
echo MugVerse Git 上传脚本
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
echo 正在移除现有远程仓库...
git remote remove origin 2>nul

echo.
echo 正在添加新的远程仓库...
git remote add origin https://github.com/ninglinliu/mugverse.git
if %errorlevel% neq 0 (
    echo 错误：添加远程仓库失败
    pause
    exit /b 1
)

echo.
echo 正在设置主分支...
git branch -M main
if %errorlevel% neq 0 (
    echo 错误：设置主分支失败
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
git commit -m "MugVerse initial commit"
if %errorlevel% neq 0 (
    echo 错误：提交失败
    pause
    exit /b 1
)

echo.
echo 正在推送到 GitHub...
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
echo 仓库地址: https://github.com/ninglinliu/mugverse
echo.
echo 接下来您可以：
echo 1. 在 GitHub 上查看您的仓库
echo 2. 配置 Vercel 自动部署
echo 3. 邀请协作者参与开发
echo 4. 创建 Issues 和 Pull Requests
echo.
echo 一键部署到 Vercel：
echo https://vercel.com/new/clone?repository-url=https://github.com/ninglinliu/mugverse
echo.
pause



