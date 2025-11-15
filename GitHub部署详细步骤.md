# GitHub部署详细步骤 - 接续操作

## ✅ 第1步：创建GitHub账号 （已完成）

## 📁 第2步：创建新仓库

### 2.1 点击"New repository"
- 在GitHub主页，点击右上角的绿色 **"+"** 按钮
- 选择 **"New repository"**

### 2.2 填写仓库信息
- **Repository name**: 输入 `shijie-game`（或您喜欢的名字）
- **Description**: 可以填写 `世界上最近的地方 - Galgame`
- **Public** 或 **Private**: 选择 **"Public"**（这样可以免费使用Pages）
- ⚠️ **不要勾选** "Add a README file"
- ⚠️ **不要勾选** "Add .gitignore"
- ⚠️ **不要选择** "Choose a license"

### 2.3 点击创建
- 点击绿色的 **"Create repository"** 按钮

## 📤 第3步：上传您的文件

### 3.1 进入文件上传页面
- 创建仓库后，您会看到仓库主页
- 点击 **"uploading an existing file"** 链接
- 或者直接点击 **"uploading an existing file"** 文字

### 3.2 上传文件
1. **拖拽上传**：
   - 打开您的 `f:\shijie` 文件夹
   - **全选所有文件**（Ctrl+A）
   - **拖拽到GitHub上传区域**

2. **选择文件上传**：
   - 如果拖拽不行，点击 **"choose your files"**
   - 选择 `f:\shijie` 文件夹中的**所有文件**

### 3.3 确保上传的文件包括：
- ✅ index.html
- ✅ 回忆.html（重要！）
- ✅ catalog.html
- ✅ 所有 story*.html 文件
- ✅ 所有 room*.html 文件
- ✅ galgame_script.js
- ✅ galgame_style.css
- ✅ css/style.css
- ✅ assets/README.txt
- ✅ 其他所有文件

### 3.4 提交上传
- 滚动到页面底部
- **Commit message**: 填写 "Initial commit - 上传所有游戏文件"
- 点击 **"Commit changes"**

## 🚀 第4步：启用GitHub Pages

### 4.1 进入Settings
- 在仓库页面，点击顶部的 **"Settings"** 标签
- 在左侧菜单中，滚动找到 **"Pages"**

### 4.2 配置Pages
- 在 **"Source"** 部分，选择 **"Deploy from a branch"**
- 在 **"Branch"** 部分，选择 **"main"**
- **Folder** 保持默认的 **"/ (root)"**
- 点击蓝色的 **"Save"** 按钮

### 4.3 等待部署
- 页面会显示一条消息："Your site is ready to be published"
- 等待 **2-3分钟**，页面会刷新并显示您的网址

## 🎉 第5步：获得您的网址！

### 部署成功标志
- 返回仓库主页
- 如果设置成功，文件列表上方会显示：
  "Your site is ready to be published at https://您的用户名.github.io/shijie-game/"

### 您的游戏网址
- **主页**: `https://您的用户名.github.io/shijie-game/index.html`
- **游戏**: `https://您的用户名.github.io/shijie-game/回忆.html`
- **目录**: `https://您的用户名.github.io/shijie-game/catalog.html`

## 🔄 如果遇到问题

### 问题1：上传文件失败
- 检查文件大小，GitHub单个文件限制100MB
- 分批上传大文件

### 问题2：文件名包含中文
- GitHub支持中文文件名，但建议重新上传确认

### 问题3：Pages没有部署成功
- 等待5-10分钟
- 刷新Pages设置页面
- 检查是否有错误信息

## 📱 分享给朋友的方法

部署成功后，您可以将以下网址分享给朋友：

**分享游戏**: `https://您的用户名.github.io/shijie-game/回忆.html`

**分享主页**: `https://您的用户名.github.io/shijie-game/index.html`

---

**准备好了吗？按照这个步骤，几分钟就能完成部署！** 🚀