#!/bin/bash
function try_login {
    PASS=$1
    echo "Trying password: $PASS"
    LOGIN_RESPONSE=$(curl -s -X POST -H "Content-Type: application/json" -d "{\"username\":\"admin\",\"password\":\"$PASS\"}" http://localhost:8800/admin/system/index/login)
    echo "Login Response: $LOGIN_RESPONSE"
    if [[ $LOGIN_RESPONSE == *"token"* ]]; then
        TOKEN=$(echo $LOGIN_RESPONSE | sed 's/.*"token":"\([^"]*\)".*/\1/')
        echo "Success! Token: $TOKEN"
        RESPONSE=$(curl -s -H "token: $TOKEN" http://localhost:8800/admin/system/sysUser/1/10)
        echo "User List Response: $RESPONSE"
        exit 0
    fi
}

try_login "123456"
try_login "admin"
try_login "111111"
try_login "atguigu"
