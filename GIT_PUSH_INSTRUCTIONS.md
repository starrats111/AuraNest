# 推送到 GitHub 的步骤说明

## 前提条件

1. **安装 Git**
   - 下载地址: https://git-scm.com/download/win
   - 安装后重启命令行工具

2. **配置 Git 用户信息**（首次使用需要）
   ```bash
   git config --global user.name "你的用户名"
   git config --global user.email "你的邮箱"
   ```

3. **GitHub 认证**
   - 如果使用 HTTPS，需要 Personal Access Token（不是密码）
   - 生成 Token: GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
   - 权限需要勾选 `repo`

## 方法一：使用提供的脚本（推荐）

### PowerShell 脚本
1. 右键点击 `push-to-github.ps1`
2. 选择"使用 PowerShell 运行"
3. 按照提示操作

### 批处理脚本
1. 双击 `push-to-github.bat`
2. 按照提示操作

## 方法二：手动执行命令

在项目目录 `D:\AuraNest` 中打开 Git Bash 或 PowerShell，依次执行：

```bash
# 1. 初始化 Git 仓库（如果还没有）
git init

# 2. 添加远程仓库
git remote add origin https://github.com/starrats111/AuraNest.git
# 如果已存在，使用: git remote set-url origin https://github.com/starrats111/AuraNest.git

# 3. 添加所有文件
git add .

# 4. 提交更改
git commit -m "Initial commit: AuraNest lifestyle blog website"

# 5. 设置主分支（如果需要）
git branch -M main

# 6. 推送到 GitHub
git push -u origin main
```

## 常见问题

### 1. 如果推送时要求输入用户名和密码
- **不要使用 GitHub 密码**
- 使用 Personal Access Token 作为密码
- 或者配置 SSH 密钥使用 SSH URL

### 2. 如果提示 "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/starrats111/AuraNest.git
```

### 3. 如果提示 "failed to push some refs"
可能是远程仓库有内容而本地没有，使用强制推送（谨慎使用）：
```bash
git push -u origin main --force
```

### 4. 使用 SSH 方式（推荐，更安全）
```bash
# 1. 生成 SSH 密钥（如果还没有）
ssh-keygen -t ed25519 -C "your_email@example.com"

# 2. 将公钥添加到 GitHub
# 复制 ~/.ssh/id_ed25519.pub 的内容到 GitHub Settings → SSH and GPG keys

# 3. 使用 SSH URL
git remote set-url origin git@github.com:starrats111/AuraNest.git
```

## 验证推送

推送成功后，访问 https://github.com/starrats111/AuraNest 查看你的代码。

