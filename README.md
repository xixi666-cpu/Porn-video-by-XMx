# UniShow — 大学生校园电影票务 & 观影平台

纯静态前端项目，使用 **HTML + Tailwind CSS + 原生 JavaScript** 构建，可直接部署到 **GitHub Pages** 获得公开访问链接。

## 页面说明

| 文件 | 说明 |
|------|------|
| `index.html` | 首页：电影推荐、分类筛选、轮播 Banner |
| `movie-detail.html` | 电影详情 & 选座订票 |
| `checkout.html` | 订单确认 & 支付 |
| `player.html` | 在线播放 & 校园讨论区评论 |
| `login.html` | 登录 / 快捷注册 |

## 本地预览

无需安装依赖，任选一种方式：

1. **直接打开**：双击 `index.html`（部分浏览器可能限制本地脚本，推荐方式 2）
2. **本地服务器**（推荐）：

```bash
# Python 3
cd XMX
python -m http.server 8080
```

浏览器访问：<http://localhost:8080>

或使用 VS Code 插件 **Live Server** 右键 `index.html` → Open with Live Server。

## 项目结构

```
XMX/
├── index.html
├── movie-detail.html
├── checkout.html
├── player.html
├── login.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## 交互说明

- **首页**：分类 Pill 切换、加载更多、Hero 指示器
- **详情页**：日期/场次切换、座位点选、确认订票跳转支付页
- **支付页**：支付方式切换、优惠券 `UNI2024` 减 ¥10、立即支付模拟成功
- **播放页**：播放/续播 Toast、详情/章节/评论 Tab、回车发送评论
- **登录页**：登录/注册 Tab 切换，提交后跳转首页

## 部署到 GitHub Pages

### 第一步：创建 GitHub 仓库

1. 登录 [GitHub](https://github.com)
2. 点击 **New repository**
3. 仓库名例如：`unishow`（可自定义）
4. 选择 **Public**，创建仓库（不要勾选添加 README，避免冲突）

### 第二步：上传代码

在项目文件夹 `XMX` 中执行：

```bash
git init
git add .
git commit -m "feat: UniShow campus movie platform static site"
git branch -M main
git remote add origin https://github.com/你的用户名/unishow.git
git push -u origin main
```

将 `你的用户名/unishow` 替换为你的实际仓库地址。

### 第三步：开启 GitHub Pages

1. 打开仓库 → **Settings** → 左侧 **Pages**
2. **Build and deployment** → Source 选择 **Deploy from a branch**
3. Branch 选择 `main`，文件夹选择 **`/ (root)`**
4. 点击 **Save**

约 1–3 分钟后，页面会显示站点地址，格式为：

```
https://你的用户名.github.io/unishow/
```

> 若仓库名不是 `用户名.github.io`，访问路径需包含仓库名，例如上例中的 `/unishow/`。

### 第四步：验证

在浏览器打开 Pages 地址，依次检查五个页面链接与图片是否正常加载。

## 技术栈

- [Tailwind CSS](https://tailwindcss.com)（CDN）
- [Google Fonts — Inter](https://fonts.google.com/specimen/Inter)
- 图片：[Unsplash](https://unsplash.com) CDN

主色：`#1677ff`

## 许可证

本项目仅供学习与课程演示使用。电影海报等图片版权归原权利人所有，图片来自 Unsplash 开放许可。
