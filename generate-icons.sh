#!/bin/bash

# PromptForge PWA 图标生成脚本
# 需要安装 ImageMagick: https://imagemagick.org/

# 检查是否安装了 ImageMagick
if ! command -v convert &> /dev/null; then
    echo "错误: 未检测到 ImageMagick"
    echo "请安装 ImageMagick:"
    echo "  macOS: brew install imagemagick"
    echo "  Ubuntu: sudo apt-get install imagemagick"
    echo "  Windows: 从 https://imagemagick.org/script/download.php 下载"
    exit 1
fi

# 检查 favicon.svg 是否存在
if [ ! -f "favicon.svg" ]; then
    echo "错误: favicon.svg 不存在"
    exit 1
fi
echo "正在生成 PWA 图标..."

# 生成各种尺寸的图标
generate_icon() {
    local size=$1
    local filename=$2
    convert favicon.svg -resize ${size}x${size} -background none $filename
    echo "✓ 生成 $filename (${size}x${size}px)"
}

# 生成必要图标
generate_icon 16 "favicon-16x16.png"
generate_icon 32 "favicon-32x32.png"
generate_icon 180 "apple-touch-icon.png"
generate_icon 192 "icon-192.png"
generate_icon 512 "icon-512.png"

# 生成可选图标（用于其他场景）
echo ""
echo "生成可选图标..."
generate_icon 48 "icon-48.png"
generate_icon 72 "icon-72.png"
generate_icon 96 "icon-96.png"
generate_icon 128 "icon-128.png"
generate_icon 144 "icon-144.png"
generate_icon 152 "icon-152.png"
generate_icon 384 "icon-384.png"

echo ""
echo "✅ 所有图标生成完成!"
echo ""
echo "生成的文件:"
ls -la *.png

echo ""
echo "下一步:"
echo "1. 测试 PWA: npm run dev"
echo "2. 在浏览器中检查 manifest.json"
echo "3. 测试 Service Worker 功能"
