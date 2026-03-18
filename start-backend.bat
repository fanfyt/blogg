@echo off
chcp 65001 >nul
echo ========================================
echo 博客系统后端服务启动脚本
echo ========================================
echo.

cd /d %~dp0blog-back

echo [1/3] 检查 Maven 环境...
mvn --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [错误] Maven 未安装或不在 PATH 中
    pause
    exit /b 1
)
echo [成功] Maven 检查通过

echo.
echo [2/3] 编译项目...
mvn clean compile -DskipTests
if %errorlevel% neq 0 (
    echo [错误] 编译失败
    pause
    exit /b 1
)
echo [成功] 编译完成

echo.
echo [3/3] 启动 Spring Boot 应用...
echo 后端服务将在 http://localhost:8080 启动
echo 按 Ctrl+C 停止服务
echo.
mvn spring-boot:run

pause
