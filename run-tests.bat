@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion

echo ========================================
echo 博客系统接口测试脚本
echo ========================================
echo.

set BASE_URL=http://localhost:8080
set TEST_LOG=test_results_%date:~0,4%%date:~5,2%%date:~8,2%.log

echo 测试开始时间：%date% %time% > %TEST_LOG%
echo ======================================== >> %TEST_LOG%
echo.

:: 测试认证模块
echo [测试] 认证模块...
echo.

echo 1. 测试用户注册...
powershell -Command "$body = @{email='test@test.com';nickname='测试用户';password='123456'} | ConvertTo-Json; $response = Invoke-WebRequest -Uri '%BASE_URL%/api/auth/register' -Method POST -Body $body -ContentType 'application/json' -UseBasicParsing; echo $response.Content" >> %TEST_LOG% 2>&1
if %errorlevel% equ 0 (
    echo [通过] 用户注册测试
    echo [通过] 用户注册测试 >> %TEST_LOG%
) else (
    echo [失败] 用户注册测试
    echo [失败] 用户注册测试 >> %TEST_LOG%
)
echo.

echo 2. 测试用户登录...
powershell -Command "$body = @{email='test@test.com';password='123456'} | ConvertTo-Json; $response = Invoke-WebRequest -Uri '%BASE_URL%/api/auth/login' -Method POST -Body $body -ContentType 'application/json' -UseBasicParsing; echo $response.Content" >> %TEST_LOG% 2>&1
if %errorlevel% equ 0 (
    echo [通过] 用户登录测试
    echo [通过] 用户登录测试 >> %TEST_LOG%
) else (
    echo [失败] 用户登录测试
    echo [失败] 用户登录测试 >> %TEST_LOG%
)
echo.

:: 测试首页模块
echo [测试] 首页模块...
echo.

echo 3. 测试获取文章列表...
powershell -Command "$response = Invoke-WebRequest -Uri '%BASE_URL%/api/home/articles?page=1^&size=10' -Method GET -UseBasicParsing; echo $response.Content" >> %TEST_LOG% 2>&1
if %errorlevel% equ 0 (
    echo [通过] 文章列表测试
    echo [通过] 文章列表测试 >> %TEST_LOG%
) else (
    echo [失败] 文章列表测试
    echo [失败] 文章列表测试 >> %TEST_LOG%
)
echo.

echo 4. 测试获取热门标签...
powershell -Command "$response = Invoke-WebRequest -Uri '%BASE_URL%/api/home/tags/hot' -Method GET -UseBasicParsing; echo $response.Content" >> %TEST_LOG% 2>&1
if %errorlevel% equ 0 (
    echo [通过] 热门标签测试
    echo [通过] 热门标签测试 >> %TEST_LOG%
) else (
    echo [失败] 热门标签测试
    echo [失败] 热门标签测试 >> %TEST_LOG%
)
echo.

:: 测试搜索模块
echo [测试] 搜索模块...
echo.

echo 5. 测试搜索功能...
powershell -Command "$response = Invoke-WebRequest -Uri '%BASE_URL%/api/search?q=测试^&type=article^&page=1^&size=10' -Method GET -UseBasicParsing; echo $response.Content" >> %TEST_LOG% 2>&1
if %errorlevel% equ 0 (
    echo [通过] 搜索功能测试
    echo [通过] 搜索功能测试 >> %TEST_LOG%
) else (
    echo [失败] 搜索功能测试
    echo [失败] 搜索功能测试 >> %TEST_LOG%
)
echo.

echo 6. 测试热门搜索...
powershell -Command "$response = Invoke-WebRequest -Uri '%BASE_URL%/api/search/hot' -Method GET -UseBasicParsing; echo $response.Content" >> %TEST_LOG% 2>&1
if %errorlevel% equ 0 (
    echo [通过] 热门搜索测试
    echo [通过] 热门搜索测试 >> %TEST_LOG%
) else (
    echo [失败] 热门搜索测试
    echo [失败] 热门搜索测试 >> %TEST_LOG%
)
echo.

echo ========================================
echo 测试完成！
echo 测试结果已保存到：%TEST_LOG%
echo ========================================
echo.

type %TEST_LOG%

pause
