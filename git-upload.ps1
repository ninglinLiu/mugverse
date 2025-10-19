# MugVerse Git 上传脚本
Write-Host "========================================" -ForegroundColor Green
Write-Host "MugVerse Git 上传脚本" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

Write-Host "正在初始化 Git 仓库..." -ForegroundColor Yellow
git init
if ($LASTEXITCODE -ne 0) {
    Write-Host "错误：Git 初始化失败" -ForegroundColor Red
    Read-Host "按回车键退出"
    exit 1
}

Write-Host ""
Write-Host "正在移除现有远程仓库..." -ForegroundColor Yellow
git remote remove origin 2>$null

Write-Host ""
Write-Host "正在添加新的远程仓库..." -ForegroundColor Yellow
git remote add origin https://github.com/ninglinliu/mugverse.git
if ($LASTEXITCODE -ne 0) {
    Write-Host "错误：添加远程仓库失败" -ForegroundColor Red
    Read-Host "按回车键退出"
    exit 1
}

Write-Host ""
Write-Host "正在设置主分支..." -ForegroundColor Yellow
git branch -M main
if ($LASTEXITCODE -ne 0) {
    Write-Host "错误：设置主分支失败" -ForegroundColor Red
    Read-Host "按回车键退出"
    exit 1
}

Write-Host ""
Write-Host "正在添加所有文件..." -ForegroundColor Yellow
git add .
if ($LASTEXITCODE -ne 0) {
    Write-Host "错误：添加文件失败" -ForegroundColor Red
    Read-Host "按回车键退出"
    exit 1
}

Write-Host ""
Write-Host "正在提交更改..." -ForegroundColor Yellow
git commit -m "MugVerse initial commit"
if ($LASTEXITCODE -ne 0) {
    Write-Host "错误：提交失败" -ForegroundColor Red
    Read-Host "按回车键退出"
    exit 1
}

Write-Host ""
Write-Host "正在推送到 GitHub..." -ForegroundColor Yellow
git push -u origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "错误：推送失败" -ForegroundColor Red
    Write-Host "请检查：" -ForegroundColor Yellow
    Write-Host "1. 仓库 URL 是否正确" -ForegroundColor Yellow
    Write-Host "2. 是否已创建 GitHub 仓库" -ForegroundColor Yellow
    Write-Host "3. 是否有推送权限" -ForegroundColor Yellow
    Read-Host "按回车键退出"
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "上传成功！" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "您的项目已成功上传到 GitHub" -ForegroundColor Green
Write-Host "仓库地址: https://github.com/ninglinliu/mugverse" -ForegroundColor Cyan
Write-Host ""
Write-Host "接下来您可以：" -ForegroundColor Yellow
Write-Host "1. 在 GitHub 上查看您的仓库" -ForegroundColor White
Write-Host "2. 配置 Vercel 自动部署" -ForegroundColor White
Write-Host "3. 邀请协作者参与开发" -ForegroundColor White
Write-Host "4. 创建 Issues 和 Pull Requests" -ForegroundColor White
Write-Host ""
Write-Host "一键部署到 Vercel：" -ForegroundColor Cyan
Write-Host "https://vercel.com/new/clone?repository-url=https://github.com/ninglinliu/mugverse" -ForegroundColor Blue
Write-Host ""
Read-Host "按回车键退出"



