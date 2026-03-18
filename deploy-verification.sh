#!/bin/bash

# 社交功能优化部署验证脚本
# 用于验证开发进度和部署准备

echo "=== 社交功能优化部署验证 ==="
echo "开始时间: $(date)"
echo ""

# 1. 检查项目结构
echo "1. 检查项目结构..."
if [ -d "./blog-back" ]; then
    echo "  ✓ 后端项目目录存在"
else
    echo "  ✗ 后端项目目录缺失"
    exit 1
fi

if [ -d "./blog-front" ]; then
    echo "  ✓ 前端项目目录存在"
else
    echo "  ✗ 前端项目目录缺失"
fi

# 2. 检查数据库迁移脚本
echo ""
echo "2. 检查数据库迁移脚本..."
MIGRATION_FILES=(
    "./blog-back/src/main/resources/db/migration/V1__social_functions_optimization.sql"
    "./blog-back/src/main/resources/db/migration/R1__rollback_social_functions_optimization.sql"
    "./blog-back/src/main/resources/db/migration/verify_migration.sql"
)

for file in "${MIGRATION_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✓ $(basename "$file") 存在"
        # 检查文件大小
        file_size=$(wc -l < "$file")
        echo "    行数: $file_size"
    else
        echo "  ✗ $(basename "$file") 缺失"
    fi
done

# 3. 检查Java源代码
echo ""
echo "3. 检查Java源代码..."
JAVA_FILES_COUNT=$(find ./blog-back -name "*.java" -type f | wc -l)
echo "  Java文件总数: $JAVA_FILES_COUNT"

# 检查关键文件
KEY_FILES=(
    "TransactionConfig.java"
    "BusinessException.java"
    "ApiResponse.java"
    "GlobalExceptionHandler.java"
    "RedisLockService.java"
    "LikeServiceImpl.java"
    "LikeController.java"
)

for file in "${KEY_FILES[@]}"; do
    if find ./blog-back -name "$file" -type f | grep -q .; then
        echo "  ✓ $file 存在"
    else
        echo "  ✗ $file 缺失"
    fi
done

# 4. 检查配置文件
echo ""
echo "4. 检查配置文件..."
CONFIG_FILES=(
    "./blog-back/login/src/main/resources/application.yml"
    "./blog-back/login/src/main/resources/application-dev.yml"
)

for file in "${CONFIG_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✓ $(basename "$file") 存在"
        # 检查Redis配置
        if grep -q "redis" "$file"; then
            echo "    - 包含Redis配置"
        fi
        if grep -q "mysql" "$file"; then
            echo "    - 包含MySQL配置"
        fi
    else
        echo "  ✗ $(basename "$file") 缺失"
    fi
done

# 5. 检查前端文件
echo ""
echo "5. 检查前端文件..."
if [ -d "./blog-front/front-cli/src/api" ]; then
    echo "  ✓ 前端API目录存在"
    API_FILES=("like.js" "favorite.js" "follow.js" "message.js")
    for file in "${API_FILES[@]}"; do
        if [ -f "./blog-front/front-cli/src/api/$file" ]; then
            echo "    ✓ $file 存在"
        else
            echo "    ✗ $file 缺失"
        fi
    done
else
    echo "  ✗ 前端API目录缺失"
fi

# 6. 生成部署检查报告
echo ""
echo "=== 部署检查报告 ==="
echo "生成时间: $(date)"
echo ""

# 统计各类文件数量
echo "文件统计:"
echo "  数据库迁移脚本: $(find ./blog-back/src/main/resources/db -name "*.sql" -type f | wc -l)"
echo "  Java源代码文件: $JAVA_FILES_COUNT"
echo "  配置文件: $(find ./blog-back -name "application*.yml" -o -name "application*.properties" | wc -l)"
echo "  前端Vue组件: $(find ./blog-front -name "*.vue" -type f | wc -l)"

# 检查依赖
echo ""
echo "依赖检查:"
if [ -f "./blog-back/pom.xml" ]; then
    echo "  ✓ Maven配置文件存在"
    # 检查关键依赖
    DEPENDENCIES=("spring-boot-starter-data-redis" "mybatis-plus" "mysql")
    for dep in "${DEPENDENCIES[@]}"; do
        if grep -q "$dep" "./blog-back/pom.xml"; then
            echo "    ✓ 依赖 $dep 存在"
        else
            echo "    ✗ 依赖 $dep 缺失"
        fi
    done
else
    echo "  ✗ Maven配置文件缺失"
fi

# 7. 生成下一步建议
echo ""
echo "=== 下一步建议 ==="
echo "1. 数据库部署:"
echo "   - 备份现有数据库"
echo "   - 执行迁移脚本: V1__social_functions_optimization.sql"
echo "   - 验证迁移结果: verify_migration.sql"
echo ""
echo "2. 应用部署:"
echo "   - 编译项目: mvn clean package"
echo "   - 启动应用: java -jar target/blog-0.0.1-SNAPSHOT.jar"
echo "   - 验证API: http://localhost:7070/api/v1/likes/status/article/1"
echo ""
echo "3. 测试验证:"
echo "   - 单元测试: mvn test"
echo "   - API测试: 使用Postman测试点赞功能"
echo "   - 并发测试: 模拟多用户同时点赞"
echo ""
echo "4. 监控配置:"
echo "   - 配置应用监控"
echo "   - 设置告警规则"
echo "   - 监控关键指标"

echo ""
echo "验证完成时间: $(date)"
echo "=== 验证结束 ==="