#!/bin/bash
# =============================================
# LAPS 测试站点部署脚本 - 腾讯云 COS
# =============================================
#
# 前置条件：
# 1. 安装 COSCLI: pip install coscmd
# 2. 配置 COS: coscmd config -a <SecretId> -s <SecretKey> -b <BucketName> -r <Region>
#
# 使用方法：
#   chmod +x deploy.sh
#   ./deploy.sh
# =============================================

set -e

echo "📦 构建项目..."
npm run build

echo "🚀 上传到腾讯云 COS..."
coscmd upload -r dist/ / --delete

echo "✅ 部署完成！"
echo "访问地址: https://<your-bucket>.cos.<region>.myqcloud.com/"
echo ""
echo "💡 提示：如需配置 CDN 加速，请在腾讯云控制台开启 CDN 并配置回源。"
