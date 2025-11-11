@echo off
echo 正在执行数据库初始化...

REM 设置MySQL路径
set MYSQL_PATH=D:\mysql\mysql-9.5.0-winx64\mysql-9.5.0-winx64\bin

REM 执行SQL脚本
"%MYSQL_PATH%\mysql" -u root -p123456 < database\init.sql

echo 数据库初始化完成！
pause
