#!/bin/bash

# ========================================
# 金融AI平台 - API连接测试脚本
# ========================================

echo "============================================"
echo "  智能金融对话平台 - API连接测试"
echo "============================================"
echo ""

# API配置
API_KEY="sk-api-7657vQBKrvG4rz88t9wum-uskLp7M175Pl9Uko71gyOm7YtycYzJ0J0uteM_ER_uQNll3ZjT24edsHPBiGDS-V4Mw_mqy0sU1ULg57k2FMKVkrhqw3FsQBY"
GROUP_ID="2046414028250551120"
API_URL="https://api.minimax.chat/v1/text/chatcompletion_pro?GroupId=${GROUP_ID}"

echo "📋 API配置信息："
echo "   Group ID: ${GROUP_ID}"
echo "   API端点: ${API_URL}"
echo ""

# 测试请求
echo "🔄 正在测试API连接..."
echo ""

RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "${API_URL}" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "abab6.5s-chat",
    "messages": [
      {
        "role": "system",
        "content": "你是一位专业的金融分析师，请简洁地介绍自己。"
      },
      {
        "role": "user",
        "content": "你好"
      }
    ],
    "temperature": 0.7,
    "max_tokens": 300
  }' \
  --max-time 30)

# 分离响应体和HTTP状态码
HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | head -n -1)

echo "📊 HTTP状态码: ${HTTP_CODE}"
echo ""

if [ "$HTTP_CODE" = "200" ]; then
    echo "✅ API连接成功！"
    echo ""
    echo "📨 AI响应内容："
    echo "$BODY" | grep -o '"content":"[^"]*"' | sed 's/"content":"//g' | sed 's/"$//' | sed 's/\\n/\n/g'
    echo ""
    echo "============================================"
    echo "  测试通过！您的API配置正确。"
    echo "============================================"
else
    echo "❌ API连接失败"
    echo ""
    echo "📨 响应内容："
    echo "$BODY"
    echo ""
    echo "============================================"
    echo "  请检查您的API密钥和Group ID"
    echo "============================================"
fi