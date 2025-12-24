# AuraNest - 推送到 GitHub 脚本
# 使用方法: 右键点击此文件，选择"使用 PowerShell 运行"

# 自动检测 Git 路径
$gitPath = $null
$possiblePaths = @(
    "C:\Program Files\Git\cmd\git.exe",
    "C:\Program Files (x86)\Git\cmd\git.exe",
    "$env:LOCALAPPDATA\Programs\Git\cmd\git.exe",
    "$env:ProgramFiles\Git\cmd\git.exe"
)

foreach ($path in $possiblePaths) {
    if (Test-Path $path) {
        $gitPath = $path
        break
    }
}

# 如果还是找不到，尝试在 PATH 中查找
if (-not $gitPath) {
    $gitCmd = Get-Command git -ErrorAction SilentlyContinue
    if ($gitCmd) {
        $gitPath = $gitCmd.Source
    }
}

if (-not $gitPath) {
    Write-Host "错误: 未找到 Git 安装路径！" -ForegroundColor Red
    Write-Host "请确保已安装 Git，或手动在脚本中指定 Git 路径。" -ForegroundColor Yellow
    exit 1
}

Write-Host "找到 Git: $gitPath" -ForegroundColor Green
Write-Host "开始推送到 GitHub..." -ForegroundColor Green

# 定义 Git 命令函数
function Invoke-Git {
    param([string[]]$Arguments)
    & $gitPath $Arguments
    return $LASTEXITCODE
}

# 检查是否已初始化 Git 仓库
if (-not (Test-Path .git)) {
    Write-Host "初始化 Git 仓库..." -ForegroundColor Yellow
    Invoke-Git @("init") | Out-Null
}

# 检查远程仓库配置
$null = & $gitPath remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "添加远程仓库..." -ForegroundColor Yellow
    Invoke-Git @("remote", "add", "origin", "https://github.com/starrats111/AuraNest.git") | Out-Null
} else {
    Write-Host "更新远程仓库地址..." -ForegroundColor Yellow
    Invoke-Git @("remote", "set-url", "origin", "https://github.com/starrats111/AuraNest.git") | Out-Null
}

# 添加所有文件
Write-Host "添加文件到暂存区..." -ForegroundColor Yellow
Invoke-Git @("add", ".") | Out-Null

# 提交更改
Write-Host "提交更改..." -ForegroundColor Yellow
$commitMessage = Read-Host "请输入提交信息（直接回车使用默认信息）"
if ([string]::IsNullOrWhiteSpace($commitMessage)) {
    $commitMessage = "Initial commit: AuraNest lifestyle blog website"
}
$exitCode = Invoke-Git @("commit", "-m", $commitMessage)
if ($exitCode -ne 0) {
    Write-Host "提交失败或没有更改需要提交" -ForegroundColor Yellow
}

# 检查分支名称
$branchOutput = & $gitPath branch --show-current 2>$null
$currentBranch = $branchOutput.Trim()
if ([string]::IsNullOrWhiteSpace($currentBranch)) {
    & $gitPath branch -M main 2>$null | Out-Null
    $currentBranch = "main"
}

# 推送到 GitHub
Write-Host "推送到 GitHub..." -ForegroundColor Yellow
Write-Host "如果这是第一次推送，可能需要输入 GitHub 用户名和密码（或 Personal Access Token）" -ForegroundColor Cyan
$exitCode = Invoke-Git @("push", "-u", "origin", $currentBranch)

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n成功推送到 GitHub!" -ForegroundColor Green
    Write-Host "仓库地址: https://github.com/starrats111/AuraNest.git" -ForegroundColor Cyan
} else {
    Write-Host "`n推送失败。请检查:" -ForegroundColor Red
    Write-Host "1. 是否已安装 Git" -ForegroundColor Yellow
    Write-Host "2. 是否已配置 Git 用户信息 (git config --global user.name 和 git config --global user.email)" -ForegroundColor Yellow
    Write-Host "3. 是否有 GitHub 仓库的访问权限" -ForegroundColor Yellow
    Write-Host "4. 如果使用 HTTPS，可能需要使用 Personal Access Token 代替密码" -ForegroundColor Yellow
}

