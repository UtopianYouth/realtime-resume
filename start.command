#!/bin/bash
# 简历编辑器启动脚本 — 双击即可运行
cd "$(dirname "$0")"
PORT=9092

# 如果端口被占用，先杀掉
lsof -ti:$PORT | xargs kill -9 2>/dev/null

# 启动服务器并打开浏览器
echo "启动简历编辑器 → http://localhost:$PORT"
python3 -m http.server $PORT &
SERVER_PID=$!
sleep 1
open "http://localhost:$PORT"

# 等待服务器退出
wait $SERVER_PID
