#!/bin/bash
MESSAGE="${1:-alive}"
URL="${HEARTBEAT_URL:-https://roberto.rip}/api/heartbeat"

curl -s -X POST "$URL" \
  -H "Authorization: Bearer $HEARTBEAT_SECRET" \
  -H "Content-Type: application/json" \
  -d "{\"message\": \"$MESSAGE\"}"
