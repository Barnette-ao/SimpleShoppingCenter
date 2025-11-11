@echo off
echo ========================================
echo MySQL 安装配置脚本
echo ========================================

echo 步骤1: 切换到MySQL bin目录
cd /d "D:\mysql\mysql-9.5.0-winx64\mysql-9.5.0-winx64\bin"

echo 步骤2: 停止并删除现有MySQL服务（如果存在）
net stop MySQL 2>nul
mysqld --remove MySQL 2>nul

echo 步骤3: 删除现有data目录
if exist "..\data" (
    echo 删除现有data目录...
    rmdir /s /q "..\data"
)

echo 步骤4: 无密码初始化MySQL数据库
echo 正在初始化数据库，请稍候...
mysqld --initialize-insecure --console

echo 步骤5: 安装MySQL服务
mysqld --install MySQL

echo 步骤6: 启动MySQL服务
net start MySQL

echo ========================================
echo MySQL安装完成！
echo 现在可以使用以下命令连接：
echo mysql -u root
echo 然后设置密码：
echo ALTER USER 'root'@'localhost' IDENTIFIED BY '123456';
echo ========================================
pause