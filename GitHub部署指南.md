# 📦 GitHub 仓库部署指南

您的 GitHub 仓库地址：**https://github.com/15333053337-png/mai.git**

## 🚀 方法一：使用 GitHub 网页上传（最简单，无需安装 Git）

### 步骤：

1. **打开您的仓库**
   - 访问：https://github.com/15333053337-png/mai
   - 登录您的 GitHub 账号

2. **上传文件**
   - 点击 "uploading an existing file" 或 "Add file" → "Upload files"
   - 将项目文件夹中的所有文件拖拽到上传区域：
     - ✅ index.html
     - ✅ exhibition.html
     - ✅ knowledge.html
     - ✅ zone1.html, zone2.html, zone3.html
     - ✅ detail-*.html（所有详情页）
     - ✅ styles.css
     - ✅ script.js
     - ✅ README.md
     - ✅ 部署指南.md
     - ✅ **整个 images 文件夹**（重要！）

3. **提交文件**
   - 在页面底部填写提交信息：`Initial commit: 上传网站文件`
   - 点击 "Commit changes"

4. **设置 GitHub Pages**
   - 进入仓库 Settings（设置）
   - 左侧菜单找到 "Pages"
   - Source 选择 "Deploy from a branch"
   - Branch 选择 "main" 或 "master"
   - Folder 选择 "/ (root)"
   - 点击 "Save"

5. **获取网站地址**
   - 等待 1-2 分钟
   - 刷新 Pages 设置页面
   - 您会看到网站地址：**https://15333053337-png.github.io/mai/**
   - 这个地址就是您可以分享的网址！

---

## 🛠️ 方法二：使用 GitHub Desktop（图形界面，推荐）

### 安装 GitHub Desktop：
1. 下载：https://desktop.github.com/
2. 安装并登录您的 GitHub 账号

### 使用步骤：
1. **克隆仓库**
   - 打开 GitHub Desktop
   - File → Clone repository
   - 选择 "URL" 标签
   - 输入：`https://github.com/15333053337-png/mai.git`
   - 选择本地保存位置
   - 点击 Clone

2. **复制文件**
   - 将项目文件夹中的所有文件复制到克隆的仓库文件夹中

3. **提交并推送**
   - 在 GitHub Desktop 中会看到所有新文件
   - 左下角填写提交信息：`Initial commit: 上传网站文件`
   - 点击 "Commit to main"
   - 点击 "Push origin" 推送到 GitHub

4. **设置 GitHub Pages**（同方法一的步骤 4-5）

---

## 💻 方法三：使用 Git 命令行（需要先安装 Git）

### 安装 Git：
- Windows: https://git-scm.com/download/win
- 安装后重启命令行工具

### 使用步骤：

```bash
# 1. 进入项目文件夹
cd "d:\HuaweiMoveData\Users\15333\Desktop\cursor"

# 2. 初始化 Git 仓库
git init

# 3. 添加远程仓库
git remote add origin https://github.com/15333053337-png/mai.git

# 4. 添加所有文件
git add .

# 5. 提交
git commit -m "Initial commit: 上传网站文件"

# 6. 推送到 GitHub（首次推送）
git branch -M main
git push -u origin main
```

### 如果遇到认证问题：
- 使用 Personal Access Token 代替密码
- 生成 Token：GitHub Settings → Developer settings → Personal access tokens → Generate new token
- 权限选择：repo（全部）

---

## ✅ 部署后检查清单

上传完成后，请检查：

- [ ] 所有 HTML 文件都已上传
- [ ] styles.css 和 script.js 已上传
- [ ] images 文件夹及其所有子文件夹和图片都已上传
- [ ] GitHub Pages 已启用
- [ ] 网站可以正常访问：https://15333053337-png.github.io/mai/

---

## 🔗 您的网站地址

部署成功后，您的网站地址将是：

**https://15333053337-png.github.io/mai/**

将这个地址分享给其他人即可访问您的网站！

---

## 📝 更新网站内容

如果需要更新网站：

1. **使用网页上传**：直接编辑文件后重新上传
2. **使用 GitHub Desktop**：修改文件后提交并推送
3. **使用命令行**：
   ```bash
   git add .
   git commit -m "更新内容"
   git push
   ```

更新后，GitHub Pages 会自动重新部署（通常需要 1-2 分钟）。

---

## 🎉 完成！

按照上述任一方法操作，您的网站就可以在线访问了！

**推荐使用方法一（网页上传）**，最简单快捷，无需安装任何软件。


