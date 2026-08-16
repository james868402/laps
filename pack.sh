#!/bin/bash
# =============================================
# LAPS ZIP 打包脚本 - 生成兼容 Linux 的部署包
# 在 Git Bash 中运行: bash pack.sh
# =============================================
set -e

echo "[1/2] 构建项目..."
npm run build

echo "[2/2] 打包为 laps-deploy.zip..."
rm -f laps-deploy.zip
cd dist
7z a -tzip ../laps-deploy.zip ./*
cd ..

echo "完成: laps-deploy.zip"
