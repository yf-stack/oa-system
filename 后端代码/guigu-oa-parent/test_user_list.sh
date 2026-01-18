#!/bin/bash
# 1. Login to get token
LOGIN_RESPONSE=$(curl -s -X POST -H "Content-Type: application/json" -d '{"username":"admin","password":"123"}' http://localhost:8800/admin/system/index/login)
TOKEN=$(echo $LOGIN_RESPONSE | sed 's/.*"token":"\([^"]*\)".*/\1/')

echo "Token: $TOKEN"

# 2. Get User List
curl -v -H "token: $TOKEN" http://localhost:8800/admin/system/sysUser/1/10
