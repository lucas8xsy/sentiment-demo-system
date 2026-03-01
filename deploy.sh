#!/bin/bash

# 部署脚本
echo "🚀 开始部署舆情演示系统..."

# 检查是否安装了Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装，请先安装 Node.js"
    exit 1
fi

# 检查是否安装了npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm 未安装，请先安装 npm"
    exit 1
fi

# 安装项目依赖
echo "📦 安装项目依赖..."
cd "$(dirname "$0")"
npm install

# 构建前端
echo "🏗️ 构建前端应用..."
cd frontend
npm install
npm run build
cd ..

# 检查是否安装了vercel
if ! command -v vercel &> /dev/null; then
    echo "📦 安装 Vercel CLI..."
    npm install -g vercel
fi

# 部署到Vercel
echo "🚀 部署到 Vercel..."
vercel --prod --confirm

echo "✅ 部署完成！"
echo "🎉 您的舆情演示系统已成功部署到 Vercel"
echo "📱 访问链接将在部署完成后显示"