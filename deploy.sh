#!/bin/bash
# =============================================
# LAPS 一键部署脚本 - 腾讯云静态网站托管
# 用法: bash deploy.sh
# =============================================
set -e

TCB_ENV="todo-d8g0fwfbcd6bd0d8b"

echo "[1/2] 构建项目..."
npm run build

echo "[2/2] 部署到腾讯云静态托管..."
cd dist && tcb hosting deploy . -e "$TCB_ENV"

echo ""
echo "部署完成: https://${TCB_ENV}-1435762902.tcloudbaseapp.com/"
