#!/bin/bash
echo "========================================================"
echo "🚀 KHỞI ĐỘNG HỆ THỐNG AIVA MARKETING (AUSTDOOR WEB) 🚀"
echo "========================================================"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" &> /dev/null && pwd)"

# Kill python cũ (Windows)
taskkill //F //IM python.exe 2>/dev/null
sleep 1

echo "✨ Khởi động Động cơ Google Vertex AI (Localhost:8000)..."
export GOOGLE_PROJECT_ID=austdoorbot
export GOOGLE_APPLICATION_CREDENTIALS="$SCRIPT_DIR/gcp_authen/json_authen/austdoorbot-47cc746a2e8c.json"

cd "$SCRIPT_DIR/gcp_authen" || exit 1
nohup python -m uvicorn main:app --port 8000 > backend.log 2>&1 &

cd "$SCRIPT_DIR/austdoor_web" || exit 1

echo "🌐 Máy chủ đang chạy tại địa chỉ: http://localhost:8080/index.html"
echo "👉 Bấm Ctrl+C để tắt máy chủ khi không dùng nữa."
echo "--------------------------------------------------------"

python -m http.server 8080