# 部署指南

## 项目结构
您的项目包含以下文件结构，需要完整保留：

```
f:\shijie\
├── index.html (主页)
├── catalog.html (目录页)
├── 回忆.html (游戏主文件)
├── story.html
├── story2.html
├── story3_*.html (多个故事文件)
├── room*.html (房间文件)
├── classroom.html
├── strange_room.html
├── test*.html (测试文件)
├── pixel_avatars_test.html
├── css/
│   └── style.css
├── assets/
│   └── README.txt
├── galgame_script.js
├── galgame_style.css
├── start_server.py
└── server.bat
```

## 部署方案

### 方案1: GitHub Pages (推荐)
1. 创建GitHub仓库
2. 上传所有文件
3. 启用GitHub Pages
4. 获得形如 `https://用户名.github.io/仓库名/` 的网址

### 方案2: Netlify
1. 注册Netlify账号
2. 拖拽部署整个项目文件夹
3. 获得网址，支持自定义域名

### 方案3: Vercel
1. 注册Vercel账号
2. 连接GitHub仓库或直接上传
3. 获得网址

## 部署文件准备

需要创建一个完整的部署包，包含：
- 所有HTML文件（保持原有命名）
- CSS文件夹
- JS文件
- assets文件夹
- 所有资源文件

## 访问方式

部署后，用户可以通过以下方式访问：
- 主页：https://your-domain.com/index.html
- 游戏：https://your-domain.com/回忆.html
- 目录：https://your-domain.com/catalog.html
- 任何文件：https://your-domain.com/文件名.html

## 注意事项

1. 所有相对路径会保持正常工作
2. 文件名完全保持不变
3. 建议先在本地测试所有链接
4. 部署后需要测试各个页面的访问