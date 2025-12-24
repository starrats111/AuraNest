@echo off
chcp 65001 >nul
echo 开始推送到 GitHub...
echo.

REM 设置 Git 路径（自动检测）
set "GIT_PATH="
if exist "C:\Program Files\Git\cmd\git.exe" (
    set "GIT_PATH=C:\Program Files\Git\cmd\git.exe"
) else if exist "C:\Program Files (x86)\Git\cmd\git.exe" (
    set "GIT_PATH=C:\Program Files (x86)\Git\cmd\git.exe"
) else if exist "%LOCALAPPDATA%\Programs\Git\cmd\git.exe" (
    set "GIT_PATH=%LOCALAPPDATA%\Programs\Git\cmd\git.exe"
)

if "%GIT_PATH%"=="" (
    echo 错误: 未找到 Git 安装路径！
    echo 请确保已安装 Git，或手动在脚本中指定 Git 路径。
    pause
    exit /b 1
)

echo 找到 Git: %GIT_PATH%
echo.

REM 检查是否已初始化 Git 仓库
if not exist .git (
    echo 初始化 Git 仓库...
    "%GIT_PATH%" init
)

REM 检查远程仓库配置
"%GIT_PATH%" remote get-url origin >nul 2>&1
if errorlevel 1 (
    echo 添加远程仓库...
    "%GIT_PATH%" remote add origin https://github.com/starrats111/AuraNest.git
) else (
    echo 更新远程仓库地址...
    "%GIT_PATH%" remote set-url origin https://github.com/starrats111/AuraNest.git
)

REM 添加所有文件
echo 添加文件到暂存区...
"%GIT_PATH%" add .

REM 提交更改
echo 提交更改...
set /p commitMessage="请输入提交信息（直接回车使用默认信息）: "
if "%commitMessage%"=="" set commitMessage=Initial commit: AuraNest lifestyle blog website
"%GIT_PATH%" commit -m "%commitMessage%"

REM 检查并设置分支
"%GIT_PATH%" branch --show-current >nul 2>&1
if errorlevel 1 (
    "%GIT_PATH%" branch -M main
)

REM 推送到 GitHub
echo 推送到 GitHub...
echo 如果这是第一次推送，可能需要输入 GitHub 用户名和密码（或 Personal Access Token）
"%GIT_PATH%" push -u origin main

if errorlevel 1 (
    echo.
    echo 推送失败。请检查:
    echo 1. 是否已安装 Git
    echo 2. 是否已配置 Git 用户信息
    echo 3. 是否有 GitHub 仓库的访问权限
    echo 4. 如果使用 HTTPS，可能需要使用 Personal Access Token 代替密码
) else (
    echo.
    echo 成功推送到 GitHub!
    echo 仓库地址: https://github.com/starrats111/AuraNest.git
)

pause

