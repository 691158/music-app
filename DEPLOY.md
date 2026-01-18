# GitHub Pages 部署指南

本指南将帮助你将这个音乐播放器部署到 GitHub Pages。

## 📋 前置要求

- 已安装 Git
- 拥有 GitHub 账号
- 已配置 Git 用户信息

## 🚀 部署步骤

### 1. 在 GitHub 上创建新仓库

1. 登录 GitHub
2. 点击右上角的 **+** 号，选择 **New repository**
3. 填写仓库信息：
   - **Repository name**: `music-player` (或你喜欢的名称)
   - **Description**: `纯前端音乐播放器
   - **Visibility**: 选择 **Public** (GitHub Pages 免费版需要公开仓库)
   - **不要**勾选 "Initialize this repository with a README"
4. 点击 **Create repository**

### 2. 初始化本地 Git 仓库

打开终端/命令行，进入项目目录：

```bash
cd "f:\code\small love\teleprompter-app"
```

初始化 Git 仓库：

```bash
git init
```

### 3. 添加所有文件

```bash
git add .
```

### 4. 提交代码

```bash
git commit -m "Initial commit: 音乐播放器项目"
```

### 5. 连接到 GitHub 仓库

将本地仓库连接到 GitHub（替换 `YOUR_USERNAME` 为你的 GitHub 用户名）：

```bash
git remote add origin https://github.com/YOUR_USERNAME/music-player.git
```

### 6. 推送代码到 GitHub

```bash
git branch -M main
git push -u origin main
```

### 7. 启用 GitHub Pages

1. 在 GitHub 仓库页面，点击 **Settings** (设置)
2. 在左侧菜单中找到 **Pages** (页面)
3. 在 **Source** (源) 部分：
   - 选择 **Deploy from a branch**
   - **Branch** 选择 `main`
   - **Folder** 选择 `/ (root)`
4. 点击 **Save** (保存)

### 8. 访问你的网站

等待几分钟后，你的网站将在以下地址可用：

```
https://YOUR_USERNAME.github.io/music-player/
```

## 🔄 更新网站

每次修改代码后，使用以下命令更新网站：

```bash
git add .
git commit -m "更新描述"
git push
```

推送后，GitHub Pages 会自动重新部署（通常需要 1-2 分钟）。

## 📝 完整命令示例

```bash
# 1. 进入项目目录
cd "f:\code\small love\teleprompter-app"

# 2. 初始化 Git
git init

# 3. 添加文件
git add .

# 4. 提交
git commit -m "Initial commit: 音乐播放器项目"

# 5. 添加远程仓库（替换 YOUR_USERNAME）
git remote add origin https://github.com/YOUR_USERNAME/music-player.git

# 6. 推送代码
git branch -M main
git push -u origin main
```

## ⚠️ 注意事项

1. **公开仓库**: GitHub Pages 免费版需要仓库是公开的
2. **文件路径**: 确保所有资源使用相对路径（已正确配置）
3. **CORS 问题**: 如果使用在线音频链接，确保支持 CORS
4. **HTTPS**: GitHub Pages 自动提供 HTTPS 支持

## 🎯 自定义域名（可选）

如果你想使用自定义域名：

1. 在仓库的 **Settings** > **Pages** 中
2. 在 **Custom domain** 输入你的域名
3. 在你的域名 DNS 设置中添加 CNAME 记录指向 `YOUR_USERNAME.github.io`

## 📚 更多资源

- [GitHub Pages 官方文档](https://docs.github.com/en/pages)
- [Git 快速入门](https://docs.github.com/en/get-started/quickstart)

---

**部署完成后，你的音乐播放器就可以通过互联网访问了！** 🎉
